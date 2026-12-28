// Catalogue facts for written copy (category text and guides): prices and counts are read from the
// catalogue when the site is built, so the copy follows price and product changes.

import { byType, catalog, inCollection, stoneVariantsOf, type CatalogItem } from "@/data/catalog";
import { productPriceRange } from "./productSeo";

const listed = (items: CatalogItem[]) => items.filter((i) => !i.hideInShop);
const isBand = (i: CatalogItem) => /\bBand$/.test(i.name);

export const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

const lowest = (items: CatalogItem[]) => Math.min(...items.map((i) => productPriceRange(i)?.low ?? Infinity));

/** Lowest price among these pieces, e.g. "$799". Fails the build when none has a price, so copy never reads "$∞". */
export function fromPrice(items: CatalogItem[]): string {
  const low = lowest(items);
  if (!Number.isFinite(low)) throw new Error("catalogFacts: no priced piece to quote a price from");
  return usd(low);
}

// The same lists the category pages show.
export const diamondRings = listed(byType("Rings").filter((i) => i.stoneGroup === "Diamond" && !i.stack));
export const engagementRings = listed(inCollection("engagement-bridal").filter((i) => i.type === "Rings" && !i.stack && !isBand(i)));
export const bands = listed(byType("Rings").filter((i) => isBand(i) && i.stoneGroup !== "Moissanite"));
export const necklaces = listed(catalog.filter((i) => i.type === "Necklaces" && i.stoneGroup === "Diamond"));
export const earringPairs = listed(catalog.filter((i) => i.type === "Earrings" && !i.slug.includes("angel-wing")));
export const angelWings = listed(catalog.filter((i) => i.slug.includes("angel-wing")));
export const moissanite = listed(catalog.flatMap((i) => stoneVariantsOf(i)).filter((i) => i.stoneGroup === "Moissanite"));

/** How many of these pieces start under a price, in words: the category pages group shape variants into
 *  one card, so an exact count here would not match the number shown at the top of the page. */
export function shareUnder(items: CatalogItem[], limit: number): "all" | "most" | "some" {
  const share = items.filter((i) => lowest([i]) < limit).length / items.length;
  if (share === 0) throw new Error(`catalogFacts: nothing starts under ${usd(limit)}`);
  return share === 1 ? "all" : share > 0.5 ? "most" : "some";
}

export const piece = (slug: string): CatalogItem => {
  const item = catalog.find((i) => i.slug === slug);
  if (!item) throw new Error(`catalogFacts: no piece "${slug}"`);
  return item;
};
