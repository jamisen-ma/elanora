// Search-engine details for a catalogue product page: meta description, share image and
// schema.org Product data (price range, availability, brand) for Google rich results.

import type { CatalogItem } from "@/data/catalog";
import { productHref, productionWeeks } from "@/data/catalog";
import { percentOffFor, salePrice } from "@/data/promo";
import { SHIP_COUNTRIES, SITE_NAME, STANDARD_SHIPPING_USD, absoluteUrl } from "./site";

const TYPE_NOUN: Record<CatalogItem["type"], string> = {
  Rings: "ring",
  Necklaces: "necklace",
  Earrings: "earrings",
  Bracelets: "bracelet",
};

const clip = (s: string, max: number) => (s.length <= max ? s : `${s.slice(0, max - 1).replace(/[\s,;:.—-]+\S*$/, "")}…`);

/** Meta description: the stone line, the metals, and "made to order". About 155 characters. */
export function productDescription(item: CatalogItem): string {
  const metals = item.metals.length ? ` In ${joinList(item.metals)}.` : "";
  const MAX = 158;
  // Whole sentences of the stone line, as many as fit, so the description doesn't stop mid-sentence.
  const sentences = item.stone.trim().replace(/\.?$/, ".").split(/(?<=[.!?])\s+/);
  let stone = "";
  for (const s of sentences) {
    const next = stone ? `${stone} ${s}` : s;
    if (next.length > MAX) break;
    stone = next;
  }
  stone ||= clip(sentences[0], MAX);
  // Longest ending that still fits. The stone is named from the stone group ("Lab-grown diamond ring",
  // "Lab-grown moissanite ring", "Pearl ring").
  const stoneNoun = item.stoneGroup === "Diamond" || item.stoneGroup === "Moissanite" ? `Lab-grown ${item.stoneGroup.toLowerCase()}` : item.stoneGroup;
  const endings = [`${metals} ${stoneNoun} ${TYPE_NOUN[item.type]}, made to order by ${SITE_NAME}.`, `${metals} Made to order.`, " Made to order.", ""];
  return stone + (endings.find((e) => (stone + e).length <= MAX) ?? "");
}

function joinList(xs: string[]) {
  return xs.length < 3 ? xs.join(" or ") : `${xs.slice(0, -1).join(", ")} or ${xs[xs.length - 1]}`;
}

/** Main still image (the collection SKU shot when there is one), as a site path. */
export function productImage(item: CatalogItem): string | undefined {
  const stills = item.images.filter((i) => i.kind !== "video");
  return (stills.find((i) => i.kind === "sku") ?? stills[0])?.src;
}

/** Every still image of the piece across its metal sets, deduplicated, as site paths. */
function allStills(item: CatalogItem): string[] {
  const sets = [item.images, ...Object.values(item.metalImages ?? {})];
  return [...new Set(sets.flat().filter((i) => i.kind !== "video").map((i) => i.src))];
}

/** Lowest and highest price a customer actually pays (launch-sale prices), in whole USD. */
export function productPriceRange(item: CatalogItem): { low: number; high: number } | null {
  if (item.customName || item.price === null) return null;
  const prices: number[] = [];
  const add = (usd: number, carat?: string) => prices.push(salePrice(usd, percentOffFor(item, carat)));
  const maxSurcharge = Math.max(
    0,
    ...Object.values(item.sizeSurcharges ?? {}),
    ...Object.values(item.caratSizeSurcharges ?? {}).flatMap((m) => Object.values(m)),
  );
  if (item.metalCaratPrices) {
    for (const byCarat of Object.values(item.metalCaratPrices))
      for (const [carat, p] of Object.entries(byCarat)) add(p, carat);
  } else if (item.caratPrices) {
    for (const [carat, p] of Object.entries(item.caratPrices)) add(p, carat);
  } else if (item.metalPrices) {
    Object.values(item.metalPrices).forEach((p) => add(p));
  } else if (item.sizePrices) {
    Object.values(item.sizePrices).forEach((p) => add(p));
  } else {
    add(item.price);
  }
  if (!prices.length) return null;
  const low = Math.min(...prices);
  const highBase = Math.max(...prices);
  // Size surcharges are discounted with the rest of the price (a fixed-dollar discount was already
  // taken off the base price, so the surcharge is added as is).
  const discount = percentOffFor(item);
  const high = maxSurcharge ? highBase + (typeof discount === "number" ? salePrice(maxSurcharge, discount) : maxSurcharge) : highBase;
  return { low, high };
}

/** schema.org Product + BreadcrumbList for the product page. */
export function productJsonLd(item: CatalogItem, categoryPath: string) {
  const url = absoluteUrl(productHref(item));
  const range = productPriceRange(item);
  const product: Record<string, unknown> = {
    "@type": "Product",
    "@id": `${url}#product`,
    name: item.name,
    description: productDescription(item),
    url,
    sku: item.slug,
    image: allStills(item).slice(0, 8).map(absoluteUrl),
    brand: { "@type": "Brand", name: SITE_NAME },
    category: `Jewelry > ${item.type}`,
    material: item.materials.join(", "),
  };
  if (range) {
    product.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: range.low.toFixed(2),
      highPrice: range.high.toFixed(2),
      offerCount: 1,
      availability: "https://schema.org/MadeToOrder",
      itemCondition: "https://schema.org/NewCondition",
      url,
      seller: { "@type": "OnlineStore", "@id": absoluteUrl("/#store"), name: SITE_NAME },
      // Flat standard rate to every country checkout ships to; production (2–8 weeks; moissanite 1–2) is the handling time.
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: STANDARD_SHIPPING_USD.toFixed(2), currency: "USD" },
        shippingDestination: SHIP_COUNTRIES.map((c) => ({ "@type": "DefinedRegion", addressCountry: c })),
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: productionWeeks(item)[0] * 7, maxValue: productionWeeks(item)[1] * 7, unitCode: "DAY" },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: SHIP_COUNTRIES,
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
      },
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      product,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: item.type, item: absoluteUrl(categoryPath) },
          { "@type": "ListItem", position: 3, name: item.name, item: url },
        ],
      },
    ],
  };
}
