"use client";

import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

/** The discount lines in the bag and checkout totals: "Set discount −$X" (a ring stack's set prices,
 *  data/setPricing.ts) and "Multi-buy 10% off −$Y" (two or more pieces, data/multiBuy.ts). */
export default function SaleDiscountLine({ className = "" }: { className?: string }) {
  const { setDiscount, multiBuyDiscount, multiBuyPercent } = useCart();
  const row = (label: string, cents: number) => (
    <div className={`flex items-baseline justify-between gap-4 text-sm ${className}`}>
      <span className="text-warm-gray">{label}</span>
      <span className="whitespace-nowrap">&minus;{formatPrice(cents)}</span>
    </div>
  );
  return (
    <>
      {setDiscount > 0 && row("Set discount", setDiscount)}
      {multiBuyDiscount > 0 && row(`Multi-buy ${multiBuyPercent}% off`, multiBuyDiscount)}
    </>
  );
}
