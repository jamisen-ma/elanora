"use client";

import { optionPrice, withStone, type CatalogItem } from "@/data/catalog";
import { FromSalePrice, PriceUnit, SalePrice } from "@/components/SalePrice";
import { percentOffFor } from "@/data/promo";
import { useMetal } from "./MetalContext";

// Price at the top of the product page: "From $…" until a size is chosen; for pieces whose
// sizes are priced differently (sizePrices), the chosen size's price after that. Pieces priced
// by centre-diamond carat (caratPrices, or metal + carat via metalCaratPrices) show the selected
// option's price (the first carat by default). During the launch sale the original price is
// struck through beside the sale price. Pieces sold with a choice of stone show the piece's own
// "From" price until a stone is chosen, then the chosen stone's prices.
export default function ProductPrice({ item: base }: { item: CatalogItem }) {
  const { metal, size, carat, stone } = useMetal();
  const item = withStone(base, stone);
  if (base.stoneOptions?.length && !stone) return <FromSalePrice item={base} />;
  const chosen =
    item.caratPrices || item.metalCaratPrices || item.metalPrices
      ? optionPrice(item, metal, carat || item.carats?.[0] || "", size)
      : size
        ? item.sizePrices?.[size]
        : undefined;
  return chosen !== undefined && chosen !== null ? (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      <SalePrice usd={chosen} percentOff={percentOffFor(item, carat || item.carats?.[0])} />
      <PriceUnit unit={item.priceUnit} />
    </span>
  ) : (
    <FromSalePrice item={item} />
  );
}
