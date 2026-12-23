"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { setPriceCentsForLine } from "@/data/setPricing";
import { countPieces, multiBuyPercent, multiBuyUnitCents } from "@/data/multiBuy";
import { careEligible, careLineId, careLineName, careTierCents, isCareLine, protectedLineId } from "@/data/wellsCare";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  /** false until the saved bag has been read from the browser: a change made before then is overwritten by it */
  ready: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  /** Wells Care+ (data/wellsCare.ts) on one jewelry line: its own "care+|<line id>" line, one unit per unit of
   *  the piece, gone when the piece goes. addCare does nothing for a line that isn't in the bag or already has it. */
  addCare: (productId: string) => void;
  removeCare: (productId: string) => void;
  hasCare: (productId: string) => boolean;
  totalItems: number;
  /** in cents: list-price subtotal, what the set prices take off, what the multi-buy takes off, both together, and the total after them */
  subtotal: number;
  setDiscount: number;
  multiBuyDiscount: number;
  discount: number;
  total: number;
  /** the multi-buy percentage the bag earns (0 for a single piece; data/multiBuy.ts) */
  multiBuyPercent: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "elanora-cart";

function loadCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// Add-on chains (bag line id "<slug>|chain|…") are sold only with their pendant: never more
// chains than pendants of the same piece, and none once the pendant leaves the bag.
// Wells Care+ lines ("care+|<line id>") follow the one jewelry line they protect: as many units as that
// line, and none once it leaves the bag.
function limitAddOns(items: CartItem[]): CartItem[] {
  const isAddOn = (i: CartItem) => i.product.id.includes("|chain|");
  const pendants = new Map<string, number>();
  for (const i of items) if (!isAddOn(i)) pendants.set(i.product.slug, (pendants.get(i.product.slug) ?? 0) + i.quantity);
  let left = new Map(pendants);
  const out: CartItem[] = [];
  const lineQty = new Map(items.filter((i) => !isCareLine(i.product.id)).map((i) => [i.product.id, i.quantity]));
  for (const i of items) {
    const protectedId = protectedLineId(i.product.id);
    if (protectedId !== null) {
      const quantity = lineQty.get(protectedId);
      if (quantity) out.push(quantity === i.quantity ? i : { ...i, quantity });
      continue;
    }
    if (!isAddOn(i)) {
      out.push(i);
      continue;
    }
    const allowed = left.get(i.product.slug) ?? 0;
    if (allowed <= 0) continue;
    const quantity = Math.min(i.quantity, allowed);
    left = left.set(i.product.slug, allowed - quantity);
    out.push(quantity === i.quantity ? i : { ...i, quantity });
  }
  return out;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(limitAddOns(loadCart()));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveCart(items);
  }, [items, mounted]);


  const addItem = useCallback((product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return limitAddOns(
          prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        );
      }
      return [...prev, { product, quantity }];
    });
    setIsOpen(true);
  }, []);

  const addCare = useCallback((productId: string) => {
    setItems((prev) => {
      const piece = prev.find((item) => item.product.id === productId);
      const careId = careLineId(productId);
      if (!piece || !careEligible(productId) || prev.some((item) => item.product.id === careId)) return prev;
      const price = careTierCents(piece.product.price);
      if (price === null) return prev;
      const care: CartItem = {
        product: { ...piece.product, id: careId, name: careLineName(piece.product.name), price, category: "Wells Care+" },
        quantity: piece.quantity,
      };
      // right after the piece it protects, so the bag reads in order
      const at = prev.indexOf(piece) + 1;
      return [...prev.slice(0, at), care, ...prev.slice(at)];
    });
  }, []);

  const removeCare = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== careLineId(productId)));
  }, []);

  const hasCare = useCallback((productId: string) => items.some((item) => item.product.id === careLineId(productId)), [items]);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => limitAddOns(prev.filter((item) => item.product.id !== productId)));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) =>
      limitAddOns(
        prev.map((item) =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  // The bag count is pieces of jewelry: a Care+ line is part of the piece it protects.
  const totalItems = items.reduce((sum, item) => sum + (isCareLine(item.product.id) ? 0 : item.quantity), 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  // Every line at its list price, or at its set price when its stack's main ring and a band are both in the
  // bag (data/setPricing.ts); then the multi-buy percentage (data/multiBuy.ts) on every piece that isn't
  // already at a set price. The Stripe route does the same sums per unit, so the totals match.
  const lineIds = items.map((item) => item.product.id);
  const percent = multiBuyPercent(countPieces(items.map((item) => ({ id: item.product.id, quantity: item.quantity }))));
  let afterSets = 0;
  let total = 0;
  for (const item of items) {
    const setCents = setPriceCentsForLine(item.product.id, lineIds);
    const unit = setCents ?? item.product.price;
    afterSets += unit * item.quantity;
    total += multiBuyUnitCents(item.product.id, unit, setCents !== null, percent) * item.quantity;
  }
  const setDiscount = subtotal - afterSets;
  const multiBuyDiscount = afterSets - total;
  const discount = subtotal - total;

  return (
    <CartContext.Provider
      value={{
        items,
        ready: mounted,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        addCare,
        removeCare,
        hasCare,
        totalItems,
        subtotal,
        setDiscount,
        multiBuyDiscount,
        discount,
        total,
        multiBuyPercent: percent,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
