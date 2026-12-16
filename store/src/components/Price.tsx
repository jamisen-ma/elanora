"use client";

import { formatUSD, hasSinglePrice, priceOnRequest, type CatalogItem } from "@/data/catalog";

// A price, in the site sans (Optima). Every catalog price is final (the limited-time sale ended on
// 2026-12-16 and its prices became the prices), so there is no strike-through and no discount tag.
export function Price({ usd }: { usd: number }) {
  return <span className="font-sans tracking-normal">{formatUSD(usd)}</span>;
}

// What one price buys, when it isn't the whole piece (e.g. "single earring"), after the price.
export function PriceUnit({ unit }: { unit?: string }) {
  return unit ? <span className="text-[0.8em] text-[#86868b]">({unit})</span> : null;
}

// The "From $…" price on cards and at the top of product pages.
export function FromPrice({ item }: { item: CatalogItem }) {
  if (priceOnRequest(item)) return <>Price on request</>;
  if (item.price === null) return <>From $[PRICE]</>;
  const single = hasSinglePrice(item);
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-2">
      {!single && <span>From</span>}
      <Price usd={item.price} />
      <PriceUnit unit={item.priceUnit} />
    </span>
  );
}
