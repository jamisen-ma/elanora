"use client";

import { gradeSurcharge, optionPrice, priceOnRequest, withStone, type CatalogItem } from "@/data/catalog";
import { FromPrice, Price, PriceUnit } from "@/components/Price";
import { useMetal } from "./MetalContext";

// Price at the top of the product page: "From $…" until a size is chosen; for pieces whose
// sizes are priced differently (sizePrices), the chosen size's price after that. Pieces priced
// by centre-diamond carat (caratPrices, or metal + carat via metalCaratPrices) show the selected
// option's price (the first carat by default). Pieces sold with a choice of stone show the piece's own
// "From" price until a stone is chosen, then the chosen stone's prices.
// The price the top of the product page shows for the current choices: `from` when no option is
// chosen yet (the "From $…" price). Null when the piece has no price shown.
export function useShownPrice(base: CatalogItem): { usd: number; from: boolean } | null {
  const { metal, size, carat, stone, grade } = useMetal();
  const item = withStone(base, stone);
  const from = (i: CatalogItem) =>
    priceOnRequest(i) || i.price === null ? null : { usd: i.price, from: true };
  if (base.stoneOptions?.length && !stone) return from(base);
  const chosenCarat = carat || item.carats?.[0] || "";
  // The chosen Choose Your Diamond grade adds its surcharge on top (0 for the included grade).
  const upgrade = grade ? gradeSurcharge(item, chosenCarat, grade) : 0;
  const priced =
    item.caratPrices || item.metalCaratPrices || item.metalPrices
      ? optionPrice(item, metal, chosenCarat, size)
      : size
        ? item.sizePrices?.[size]
        : upgrade && item.price !== null && !item.sizePrices
          ? item.price
          : undefined;
  return priced !== undefined && priced !== null
    ? { usd: priced + upgrade, from: false }
    : from(item);
}

export default function ProductPrice({ item: base }: { item: CatalogItem }) {
  const { stone } = useMetal();
  const item = withStone(base, stone);
  const shown = useShownPrice(base);
  if (base.stoneOptions?.length && !stone) return <FromPrice item={base} />;
  return shown && !shown.from ? (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      <Price usd={shown.usd} />
      <PriceUnit unit={item.priceUnit} />
    </span>
  ) : (
    <FromPrice item={item} />
  );
}
