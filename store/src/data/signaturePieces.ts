// THE CLASSICS — the product cards on the homepage's second screen, right under the hero
// (was "Most Loved"; the user made it the classics on 2026-12-15).
//
// The list order is the order on the page: the first slug is shown first. Reorder, add or remove
// lines to change what shows: timeless staples — solitaires, tennis pieces, studs, a pavé band.
//
//   - A slug is the last part of the product's /shop/… address (see src/data/catalog.ts).
//   - Any number works: the row scrolls sideways (about 4½ cards show on desktop, 1½ on phones).
//   - Each card shows the product's grid photo, its on-hand / on-body photo on hover, its name
//     and its sale price, all straight from the catalog.
//   - A slug that no longer exists is skipped, so a removed product never breaks the homepage.

export const SIGNATURE_PIECES: string[] = [
  "oval-solitaire-diamond-ring", // oval solitaire, yellow gold
  "round-diamond-tennis-bracelet", // Classic Tennis Bracelet (lab-grown diamond or moissanite)
  "round-solitaire-diamond-stud-earrings", // round solitaire studs
  "round-solitaire-diamond-necklace", // round solitaire pendant
  "round-solitaire-diamond-ring", // round solitaire
  "classic-pave-diamond-band",
  "classic-moissanite-tennis-necklace",
];
