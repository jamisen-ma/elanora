"use client";

import { useEffect } from "react";
import { pixelEvent, pixelProducts } from "@/lib/metaPixel";

/** Meta Pixel "ViewContent" when a product page opens. `price` is the "from" price in dollars. */
export function PixelViewContent({ slug, name, price }: { slug: string; name: string; price: number | null }) {
  useEffect(() => {
    pixelEvent("ViewContent", { ...pixelProducts([slug], price ?? undefined), content_name: name });
  }, [slug, name, price]);
  return null;
}

export interface PixelOrder {
  id: string;
  value: number; // dollars
  slugs: string[];
}

/** Meta Pixel "Purchase" for a paid order, once per order even if the thank-you page is reloaded. */
export function PixelPurchase({ order }: { order: PixelOrder }) {
  useEffect(() => {
    const key = `meta_purchase_${order.id}`;
    try {
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, "1");
    } catch {
      // Storage blocked: Meta still drops repeats by the event id.
    }
    pixelEvent("Purchase", pixelProducts(order.slugs, order.value), order.id);
  }, [order]);
  return null;
}
