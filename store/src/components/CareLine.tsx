"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import { WELLS_CARE, careEligible, careTierCents } from "@/data/wellsCare";

// Wells Care+ under a jewelry line in the bag and on the checkout page: a checkbox that adds or removes the
// piece's Care+ line (CartContext.addCare / removeCare), the plan price for this piece (tiered by its price,
// data/wellsCare.ts) and a link to the terms. Nothing for pieces the plan doesn't cover (not lab-grown diamond).
export default function CareLine({
  productId,
  priceCents,
  quantity,
  compact = false,
}: {
  productId: string;
  priceCents: number; // the jewelry line's unit price, which sets the plan tier
  quantity: number;
  compact?: boolean;
}) {
  const { hasCare, addCare, removeCare } = useCart();
  const on = hasCare(productId);
  const care = careEligible(productId) ? careTierCents(priceCents) : null;
  if (care === null) return null;
  return (
    <div className={`mt-2.5 border border-cream-dark bg-cream/50 px-3 py-2 ${compact ? "" : "sm:px-3.5 sm:py-2.5"}`}>
      <label className="flex cursor-pointer items-start gap-2.5">
        <input
          type="checkbox"
          checked={on}
          onChange={(e) => (e.target.checked ? addCare(productId) : removeCare(productId))}
          className="mt-[3px] h-3.5 w-3.5 accent-gold-dark"
          aria-label={`Add ${WELLS_CARE.name} to this piece`}
        />
        <span className="flex-1 min-w-0">
          <span className="flex items-baseline justify-between gap-3 text-[13px] leading-tight">
            <span className={on ? "font-medium text-foreground" : "text-foreground"}>{WELLS_CARE.name}</span>
            <span className="whitespace-nowrap text-warm-gray">
              {on && quantity > 1 ? `${quantity} × ` : "+"}
              {formatPrice(care)}
              {on && quantity > 1 ? ` = ${formatPrice(care * quantity)}` : ""}
            </span>
          </span>
          <span className="mt-1 block text-[12px] leading-snug text-warm-gray">
            {WELLS_CARE.term} · minor repairs included, other repairs quoted, one recycle &amp; replace.{" "}
            <Link href={WELLS_CARE.href} className="underline underline-offset-2 hover:text-foreground">
              Terms
            </Link>
          </span>
        </span>
      </label>
    </div>
  );
}
