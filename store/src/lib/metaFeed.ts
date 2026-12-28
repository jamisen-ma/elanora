// Product feed for the Meta (Facebook) catalog, used by Advantage+ catalog ads. Served as CSV at
// /feeds/meta.csv. Item ids are product slugs: the pixel sends the same slugs as content_ids
// (lib/metaPixel.ts), and the two must match exactly for the ads to know what somebody viewed.

import type { CatalogItem } from "@/data/catalog";
import { catalog, priceOnRequest, productHref, productionRange } from "@/data/catalog";
import { productImage, productPriceRange } from "./productSeo";
import { SITE_NAME, SITE_URL, absoluteUrl } from "./site";

const GOOGLE_CATEGORY: Record<CatalogItem["type"], string> = {
  Rings: "Apparel & Accessories > Jewelry > Rings",
  Bracelets: "Apparel & Accessories > Jewelry > Bracelets",
  Necklaces: "Apparel & Accessories > Jewelry > Necklaces",
  Earrings: "Apparel & Accessories > Jewelry > Earrings",
};

// A [BRACKETED] note is information still to be filled in; customers see it on the product page.
const unfinished = (item: CatalogItem) => /\[[A-Z]/.test([item.name, item.stone, ...item.details, ...item.materials].join("\n"));

/** Pieces ready to advertise. Left out: sold by quote, hidden from the shop, details still to be
 *  provided, and ring stacks (their set prices don't take the multi-buy discount the ads mention). */
export const advertisable = (item: CatalogItem) =>
  !priceOnRequest(item) && item.price !== null && !item.hideInShop && !item.stack && !unfinished(item) && !!productImage(item);

/** Every "diamond" in an ad must say "lab-grown" (FTC). Adds it where the few words before don't already. */
export function sayLabGrown(text: string): string {
  // "diamond-like" (moissanite) and "diamond silhouette" (the shape) aren't about the stone.
  return text.replace(/\bdiamonds?\b(?!-like| silhouette)/gi, (word, at: number) => {
    const before = text.slice(0, at).split(/[.,;:]/).pop() ?? "";
    if (/lab-grown(\s+[\w-]+){0,3}\s*$/i.test(before)) return word;
    if (word[0] !== "D") return `lab-grown ${word}`;
    return before.trim() ? `Lab-Grown ${word}` : `Lab-grown ${word.toLowerCase()}`; // a product name, or a sentence start
  });
}

// Meta asks for JPEG or PNG; the site's photos are WebP. The image optimizer returns a JPEG to
// anything that doesn't ask for WebP or AVIF by name.
const jpeg = (src: string) => `${SITE_URL}/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`;

function priceBand(usd: number): string {
  if (usd < 400) return "Under $400";
  if (usd < 800) return "$400-$799";
  if (usd < 1100) return "$800-$1,099";
  return "$1,100 and up";
}

function row(item: CatalogItem): Record<string, string> {
  const low = productPriceRange(item)!.low; // same figure as the page's "From" price
  const image = productImage(item)!;
  // Side profiles are left out: a few are so small that the optimizer sends the WebP back unchanged.
  const more = item.images.filter((i) => i.kind !== "video" && i.src !== image && !i.src.includes("/03-profile")).map((i) => i.src);
  return {
    id: item.slug,
    title: item.priceUnit ? `${item.name} (${item.priceUnit})` : item.name,
    description: `${sayLabGrown(item.stone)} Made to order in ${productionRange(item)}.`,
    availability: "in stock", // made to order: Meta has no value for it, so the description gives the production time
    condition: "new",
    price: `${low.toFixed(2)} USD`,
    link: absoluteUrl(productHref(item)),
    image_link: jpeg(image),
    additional_image_link: [...new Set(more)].slice(0, 9).map(jpeg).join(","),
    brand: SITE_NAME,
    google_product_category: GOOGLE_CATEGORY[item.type],
    product_type: `Jewelry > ${item.type}`,
    material: item.materials.join(" / ").slice(0, 200),
    custom_label_0: item.stoneGroup,
    custom_label_1: priceBand(low),
  };
}

const cell = (value: string) => `"${value.replace(/\s+/g, " ").replace(/"/g, '""')}"`;

export function metaFeedCsv(): string {
  const rows = catalog.filter(advertisable).map(row);
  const columns = Object.keys(rows[0]);
  return [columns.join(","), ...rows.map((r) => columns.map((c) => cell(r[c])).join(","))].join("\n") + "\n";
}
