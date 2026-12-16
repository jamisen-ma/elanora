// Multi-buy discount (user, 2026-12-16): 10% off when two pieces are bought together, 15% off from three.
// Shared by the announcement bar, the bag, the checkout page and the Stripe checkout route, so the maths
// lives in one place. Pieces are counted across the whole bag (quantities included); pendant chain add-ons
// ("<slug>|chain|…") and Wells Care+ lines ("care+|…", data/wellsCare.ts) are accessories, so they neither count
// nor get the discount. A ring already at its
// stack set price (data/setPricing.ts) counts as a piece but is not discounted again.

export const MULTI_BUY = {
  banner: "Buy 2 pieces, save 10% · Buy 3 or more, save 15%",
  tiers: [
    { minPieces: 3, percentOff: 15 },
    { minPieces: 2, percentOff: 10 },
  ],
} as const;

const isAddOn = (lineId: string) => lineId.includes("|chain|") || lineId.startsWith("care+|");

/** The discount percentage for this many pieces in one order (0 for a single piece). */
export function multiBuyPercent(pieces: number): number {
  return MULTI_BUY.tiers.find((t) => pieces >= t.minPieces)?.percentOff ?? 0;
}

/** How many pieces these bag lines hold (accessory chains left out). */
export function countPieces(lines: { id: string; quantity: number }[]): number {
  return lines.filter((l) => !isAddOn(l.id)).reduce((n, l) => n + l.quantity, 0);
}

/** A unit price in cents after the multi-buy discount; set-priced and accessory lines are unchanged. */
export function multiBuyUnitCents(lineId: string, unitCents: number, atSetPrice: boolean, percent: number): number {
  if (!percent || atSetPrice || isAddOn(lineId)) return unitCents;
  return Math.round((unitCents * (100 - percent)) / 100);
}
