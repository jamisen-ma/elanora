// MOST LOVED — the product cards on the homepage's second screen, right under the hero.
//
// The list order is the order on the page: the first slug is shown first. Reorder, add or remove
// lines to change what shows (the user picks them from TikTok results, 2026-12-10).
//
//   - A slug is the last part of the product's /shop/… address (see src/data/catalog.ts).
//   - Any number works: the row scrolls sideways (about 4½ cards show on desktop, 1½ on phones).
//   - Each card shows the product's grid photo, its on-hand / on-body photo on hover, its name
//     and its sale price, all straight from the catalog.
//   - A slug that no longer exists is skipped, so a removed product never breaks the homepage.

export const SIGNATURE_PIECES: string[] = [
  "oval-solitaire-diamond-ring", // 4 ct yellow gold oval solitaire
  "round-diamond-tennis-bracelet", // Classic Tennis Bracelet (lab-grown diamond or moissanite)
  "oval-diamond-drop-huggie-earrings",
  "classic-moissanite-tennis-necklace",
  "pear-solitaire-diamond-stud-earrings",
];
