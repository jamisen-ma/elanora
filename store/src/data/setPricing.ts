import { getCatalogItem, setOptionPrice } from "./catalog";
import { RING_STACKS } from "./stacks";

// Set pricing (user, 2026-12-16): a ring with `setPrices` sells at its set price when the stack's main ring
// (the first ring of the stack) and at least one of its bands are bought together — in one order, whatever
// their metals and sizes. On its own it sells at its list price. The bag, the checkout page, the Stripe route
// and the stack configurator all decide this here, so the maths lives in one place.

/** The catalog slug a bag line id starts with ("<slug>|…"). */
const slugOf = (lineId: string) => lineId.split("|")[0];

/** Whether a ring's set price applies, given the slugs of every ring being bought (its own included). */
export function setPriceApplies(slug: string, slugs: string[]): boolean {
  const bought = new Set(slugs);
  if (!bought.has(slug)) return false;
  return RING_STACKS.some((stack) => {
    if (!stack.rings.includes(slug)) return false;
    const [main, ...bands] = stack.rings;
    return bought.has(main) && bands.some((b) => bought.has(b));
  });
}

/** A bag line's set price in cents, when its set price applies among these bag lines; else null. */
export function setPriceCentsForLine(lineId: string, lineIds: string[]): number | null {
  const parts = lineId.split("|");
  const item = getCatalogItem(parts[0]);
  if (!item?.setPrices || parts.length < 5) return null; // "<slug>|<initial>|<metal>|<carat>|<size>[|<grade>]"
  if (!setPriceApplies(item.slug, lineIds.map(slugOf))) return null;
  const usd = setOptionPrice(item, parts[2], parts[3]);
  return usd === null ? null : usd * 100;
}

/** What a bag line sells for, in cents: its set price when that applies, else its list price. */
export function linePriceCents(lineId: string, listCents: number, lineIds: string[]): number {
  return setPriceCentsForLine(lineId, lineIds) ?? listCents;
}
