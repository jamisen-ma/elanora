// Limited-time launch sale: 10% off every piece, no code needed. Some pieces carry a deeper
// discount of their own: `salePercentOff` on the catalogue item (e.g. 15% on the halo rings), or
// `caratSalePercentOff` for particular carat weights (e.g. 15% on tennis bracelets from 5 ctw).
// Shared by the announcement bar, every price on the site, the bag, the checkout page and the
// Stripe checkout route, so the maths lives in one place. Catalogue prices stay the original
// prices; the sale is applied on top. Sale prices are rounded down to whole dollars.

import { getCatalogItem, variantForOptions } from "./catalog";

export const LAUNCH_SALE = {
  percentOff: 10,
  banner: "Christmas Sale — up to 30% off sitewide",
} as const;

type SaleTerms = { salePercentOff?: number; caratSalePercentOff?: Record<string, number>; saleUsdOff?: number; saleExempt?: boolean };

/** A piece's discount: a percentage off, or a fixed number of dollars off every one of its prices
 *  (used where the sale price must land on an exact figure, e.g. $1,279 → $899). */
export type Discount = number | { usdOff: number };

/** The discount on a piece (for the chosen carat, when it has one): its fixed dollars off, else
 *  the carat's own percentage, the piece's own percentage, or the sitewide 10%. */
export function percentOffFor(item?: SaleTerms | null, carat?: string): Discount {
  if (item?.saleExempt) return 0; // sold at its listed price, no discount shown (e.g. the moissanite tennis bracelet)
  if (item?.saleUsdOff) return { usdOff: item.saleUsdOff };
  return (carat && item?.caratSalePercentOff?.[carat]) || item?.salePercentOff || LAUNCH_SALE.percentOff;
}

/** The discount on a bag line, from its line id ("<slug>|<initial>|<metal>|<carat>|<size>[|<grade>]",
 *  "<slug>|chain|…", "<slug>|<piece>", or an older product id). */
export function percentOffForLine(lineId: string): Discount {
  const parts = lineId.split("|");
  const item = getCatalogItem(parts[0]);
  // A piece sold with a choice of stone: the line's metal / carat / size say which stone it is.
  if (item && (parts.length === 5 || parts.length === 6)) return percentOffFor(variantForOptions(item, parts[2], parts[3], parts[4]), parts[3]);
  return percentOffFor(item);
}

/** Sale price in whole dollars for an original price in dollars. */
export function salePrice(usd: number, discount: Discount = LAUNCH_SALE.percentOff): number {
  if (typeof discount !== "number") return Math.max(usd - discount.usdOff, 0);
  return Math.floor((usd * (100 - discount)) / 100);
}

/** Sale price in cents for an original price in cents (bag lines and Stripe). Whole-dollar
 *  prices stay whole dollars; older cent-priced pieces get exactly the discount, rounded. */
export function salePriceCents(cents: number, discount: Discount = LAUNCH_SALE.percentOff): number {
  if (typeof discount !== "number") return Math.max(cents - discount.usdOff * 100, 0);
  return cents % 100 === 0
    ? salePrice(cents / 100, discount) * 100
    : Math.round((cents * (100 - discount)) / 100);
}
