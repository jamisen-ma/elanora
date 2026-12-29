// The Wells Diamonds catalogue: every piece shown in the collection grids (Rings, Bracelets,
// Necklaces, Earrings, Shop All, The Wells Diamonds Edit) and on its product page.
//
// Products are added here by hand once their images and information are approved.
// Anything in [BRACKETS] is a placeholder that still needs real information.
//
// Images live in public/images/catalog/<slug>/, in this order:
//   01 main SKU (collection grid only) · 02 three-quarter · 03 side · 05 on-hand
// There is no 04: the setting (front-through) view was dropped from every product.
// The product page gallery shows 02, 03 and 05.
// List only the images that exist. Missing images are left out, never filled in.

// Internal product numbers live in ./productCodes.ts (kept out of the site bundle).

export type JewelryType = "Rings" | "Bracelets" | "Necklaces" | "Earrings";

// Collections are curated shopping groups that sit ON TOP of the primary category —
// they never replace it. A product has exactly one `type` (its jewelry category) and
// any number of collections, and appears on every page that lists either. Pages filter
// the same `catalog` records, so a product is never duplicated.
//   e.g. an engagement ring: type "Rings", collections ["engagement-bridal"]
//        → shown on /rings AND /engagement
export type CollectionId = "engagement-bridal";

export const COLLECTIONS: Record<CollectionId, { name: string; href: string }> = {
  "engagement-bridal": { name: "Engagement Rings", href: "/engagement" }, // page renamed 2026-12-14; the tag id stays
};

// Ring band styles (Rings page tiles + Band filter), in display order.
export const RING_BANDS = ["Plain Band", "Pavé Band", "Split Shank"] as const;
export type RingBand = (typeof RING_BANDS)[number];
// Ring styles (the tiles at the top of the Rings page + the Ring Style filter), in display order:
// a quick way for customers to see the kinds of rings we make.
export const RING_STYLES = ["Solitaire", "Halo", "Pavé", "Three-Stone & Side Stones", "Statement"] as const;
export type RingStyle = (typeof RING_STYLES)[number];
// Tile image for each style: the most typical ring of that style (round solitaire, heart halo,
// round pavé, oval three-stone, snowflake), cut from its SKU shot and re-framed so every ring
// is the same size on a white 4:3 tile (public/images/ring-styles/).
export const RING_STYLE_IMAGES: Record<RingStyle, string> = {
  Solitaire: "/images/ring-styles/solitaire.webp",
  Halo: "/images/ring-styles/halo.webp",
  "Pavé": "/images/ring-styles/pave.webp",
  "Three-Stone & Side Stones": "/images/ring-styles/three-stone.webp",
  Statement: "/images/ring-styles/statement.webp",
};

export interface GalleryImage {
  src: string;
  kind: "sku" | "detail" | "on-body" | "video"; // "video": a muted looping clip (mp4) in the product gallery
  poster?: string; // still shown before a video plays
  focus?: { x: number; y: number }; // videos: where the diamond is (0–1); the gallery crops so it sits a little above centre
}

export interface CatalogItem {
  slug: string;
  name: string; // "[PRODUCT NAME]" until confirmed
  price: number | null; // USD "from" price; null shows "From $[PRICE]"
  sizePrices?: Record<string, number>; // USD price per size when sizes cost different amounts; `price` is then the lowest
  type: JewelryType; // primary jewelry category (Rings / Bracelets / Necklaces / Earrings)
  collections?: CollectionId[]; // curated collections the piece also belongs to
  shapeGroup?: string; // pieces that are the same design in different stone shapes (Shape selector on the product page)
  // A shape group shows as a single card in the grids (user, 2026-12-10): every ring group (the piece
  // marked shapeLead, otherwise the group's lowest `rank`) and any other group with a piece marked
  // shapeLead (e.g. the halo studs: marquise only). The other shapes stay reachable via the Shape
  // selector and appear in the grid only when their shape is chosen in the Diamond Shape filter.
  shapeLead?: boolean;
  stone: string; // stone information line
  shape?: string; // diamond shape tag for the Diamond Shape filter, e.g. "Oval"
  stoneGroup: string; // filter group, e.g. "Diamond"
  metal?: string; // metal filter group, once confirmed: "Yellow Gold" | "White Gold" | "Rose Gold" | "Platinum"
  metals: string[]; // metal selector options on the product page
  defaultMetal?: string; // metal shown in the main SKU image; the product page opens on it
  sizes?: string[]; // size selector options, when the piece has sizes
  sizeLabel?: string; // label for the size selector when it chooses something other than a size (e.g. "Necklace")
  // Size options that put separate pieces in the bag (e.g. a set sold singly or together):
  // option -> the pieces added, each its own bag line at its own price.
  sizePieces?: Record<string, { name: string; price: number }[]>;
  // Personalised pieces sold by quote: the product page asks for the name to make and sends
  // a quote request instead of adding to the bag. Prices show as "Price on request".
  customName?: { maxLength: number };
  // Pieces sold by quote because the price depends on the customer's choices (e.g. band width and
  // ring size): `price` is null, prices show as "Price on request", and the product page sends a
  // quote request with these questions, the metal and the size instead of adding to the bag.
  quote?: { note?: string; fields: QuoteField[] };
  initials?: string[]; // letter options for initial pendants (Initial selector on the product page)
  ringStyle?: RingStyle; // rings only: style group for the Rings page tiles and the Ring Style filter
  band?: RingBand; // rings only: band style, for the Band filter and the band tiles on the Rings page
  caratPrices?: Record<string, number>; // USD price per centre-diamond carat option (Carat selector); `price` is then the lowest
  // USD price per metal and centre-diamond carat, when both change the price; `price` is then the lowest.
  metalCaratPrices?: Record<string, Record<string, number>>;
  metalPrices?: Record<string, number>; // USD price per metal, when only the metal changes the price; `price` is then the lowest
  // USD added on top of the metal / carat price for each size (e.g. longer bracelets cost more).
  sizeSurcharges?: Record<string, number>;
  caratLabel?: string; // heading for the carat selector when it isn't a centre stone (e.g. "Average Carat Weight")
  // Length surcharge that depends on the chosen carat option: carat -> size -> USD added (replaces sizeSurcharges).
  caratSizeSurcharges?: Record<string, Record<string, number>>;
  hideCaratTotal?: boolean; // don't show an estimated total carat weight in the selection summary
  optionsNote?: string; // short note shown under the carat / size selectors
  // Estimated total carat weight per carat option and size, from supplier data only. Without an
  // entry the page shows the carat option itself and notes that the total varies with size.
  caratWeights?: Record<string, Record<string, string>>;
  // Optional chain sold only together with the pendant (its own bag line, at its own price).
  // `metalFor` maps a pendant metal to the chain metal when they differ (e.g. silver pendant -> white gold chain).
  chainAddOn?: { price: number; lengths: string[]; metalFor?: Record<string, string> };
  carats?: string[]; // centre-stone carat options (lab-grown), when the piece is made to a chosen size
  // Fixed centre-stone weight in carats for a diamond piece sold without carat options (e.g. a 1.5 ct
  // three-stone pendant); turns on the Choose Your Diamond colour/clarity options (see DIAMOND_GRADES).
  centerCarat?: number;
  // Choose Your Diamond upgrades as a flat amount on the list price per grade step (Premium +1×,
  // Flawless +2×) instead of the per-carat amounts in DIAMOND_GRADES (user, 2026-12-14: "+$100 per upgrade"; every
  // upgrade fee was halved on 2026-12-16).
  gradeStepUsd?: number;
  images: GalleryImage[]; // default (white-metal) images
  metalImages?: Record<string, GalleryImage[]>; // per-metal image sets; metals without one use `images`
  details: string[];
  materials: string[];
  rank: number; // default order
  addedRank: number; // "Newest" order
  // The reduction baked into the piece's final prices (see finalPrices at the end of this file). Until 2026-12-16
  // these were the limited-time sale's discounts off the list prices in the tables; the user then ended the sale and
  // kept every price at its sale level, so the tables still read "list price + reduction" and the exported catalog
  // carries the reduced figures. A piece with none of these fields sells at exactly the prices it lists.
  /** percentage off every price of the piece (rounded down to whole dollars) */
  salePercentOff?: number;
  /** percentage off for particular carat weights, e.g. { "5 ctw": 15 }, over salePercentOff */
  caratSalePercentOff?: Record<string, number>;
  /** fixed dollars off every price of the piece instead of a percentage, so it lands on an exact figure */
  saleUsdOff?: number;
  /** no reduction at all (set-priced rings: list price alone, set price in the stack) */
  saleExempt?: boolean;
  // Set pricing (the Aurelia stack, user 2026-12-16): the price of this ring when it is bought as part of its
  // stack — the stack's main ring together with at least one of its bands, in one order. Same shape as
  // metalPrices / metalCaratPrices. The list price (`price`, metalPrices…) is SET_MARKUP_PERCENT above it,
  // and the ring is sold at that list price on its own (saleExempt). See data/setPricing.ts.
  setPrices?: Record<string, number> | Record<string, Record<string, number>>;
  /** what one unit of the price buys, shown beside the price and in the bag, e.g. "single earring" */
  priceUnit?: string;
  hideInShop?: boolean; // left off the shop / category listings; the product page stays reachable via its Shape selector
  // The same design sold with a choice of centre stone (user, 2026-12-11: the oval solitaire in lab-grown
  // diamond or moissanite). The piece itself is the first option; every other option overrides the fields
  // that differ (stone, metals, sizes, carats, prices, images, details). The product page starts with no
  // stone chosen and shows every image; `withStone` gives the piece as sold with a chosen stone.
  stoneOptions?: StoneOption[];
  /** a ring stack sold as one product: the slug of its entry in data/stacks.ts. Its product page shows the
   *  stack configurator (every ring ticked, one metal and size, add them all) instead of the usual options. */
  stack?: string;
}
export interface StoneOption {
  name: string; // "Lab-Grown Diamond" | "Moissanite"
  overrides: Partial<CatalogItem>;
}

export type QuoteField = { key: string; label: string; placeholder?: string; options?: string[]; optional?: boolean };
/** Sold by quote: no price shown, no Add to Bag, no pay-over-time line. */
export const priceOnRequest = (item: { customName?: unknown; quote?: unknown }) => !!item.customName || !!item.quote;

// Centre-stone carat weights offered on the diamond rings; every one is made to order.
export const CARATS = ["1ct", "1.5ct", "2ct", "2.5ct", "3ct", "3.5ct", "4ct", "4.5ct"];
export const CARAT_LEAD_TIME = "Made to order (2-4 wks)";

// Production time in weeks: moissanite pieces are made in 1–2 weeks (user, 2026-12-16); everything else 2–4.
export const productionWeeks = (item: { stoneGroup: string }): readonly [number, number] =>
  item.stoneGroup === "Moissanite" ? [1, 2] : [2, 4];
export const productionRange = (item: { stoneGroup: string }) => productionWeeks(item).join("–") + " weeks";

// Metal options offered on the rings.
export const RING_METALS = ["14k Yellow Gold", "14k White Gold", "14k Rose Gold", "Platinum"];

// Recoloured gallery set for one metal: three-quarter, side, on-hand.
// White Gold and Platinum use the piece's default (white metal) images.
// `v` is an optional file-version suffix (e.g. "-v2") used when a product's images are
// replaced, so browsers don't keep showing the cached old files.
const metalSet = (slug: string, tone: "yellow-gold" | "rose-gold", v = ""): GalleryImage[] => [
  { src: `/images/catalog/${slug}/02-three-quarter-${tone}${v}.webp`, kind: "detail" },
  // side profiles were re-normalized to one scale and renamed (03-profile) — no version suffix
  { src: `/images/catalog/${slug}/03-profile-${tone}.webp`, kind: "detail" },
  { src: `/images/catalog/${slug}/05-on-hand-${tone}${v}.webp`, kind: "on-body" },
];
const ringMetalImages = (slug: string, v = ""): Record<string, GalleryImage[]> => ({
  "14k Yellow Gold": metalSet(slug, "yellow-gold", v),
  "14k Rose Gold": metalSet(slug, "rose-gold", v),
});

// Standard US ring sizes, 3 to 10 in half sizes — used by every ring.
const RING_SIZES = ["3", "3.5", "4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10"].map((s) => `US ${s}`);
const BRACELET_LENGTHS = ["6 in", "6.5 in", "7 in", "7.5 in"]; // [Lengths offered — to be confirmed]
// Classic Moissanite Tennis Bracelet (user, 2026-12-11): stone sizes 2 / 3 / 4 / 5 / 6.5 mm list-priced
// $120 / $139 / $179 / $219 / $269 at 6 in; lengths 6 in to 9 in, each step up the length list adds $10.
// Sale (user, 2026-12-11): a fixed $20 off every option (saleUsdOff), so 2 mm sells at $100, 6.5 mm at $249.
const MOISSANITE_BRACELET_LENGTHS = ["6 in", "6.5 in", "7 in", "7.5 in", "8 in", "9 in"];
const MOISSANITE_BRACELET_LENGTH_SURCHARGES = Object.fromEntries(MOISSANITE_BRACELET_LENGTHS.map((l, n) => [l, n * 10]));
const MOISSANITE_BRACELET_STONE_PRICES: Record<string, number> = { "2 mm": 120, "3 mm": 139, "4 mm": 179, "5 mm": 219, "6.5 mm": 269 };

// The Classic Tennis Bracelet sold with moissanite instead of lab-grown diamonds (user, 2026-12-11: the
// moissanite bracelet, product 102, was merged into the diamond one as a Stone option; one name for both).
// Everything that differs from the diamond bracelet is overridden here: silver instead of gold, stone
// sizes in mm instead of carat weights, its own lengths, prices, sale, photos and details.
const CLASSIC_TENNIS_MOISSANITE_OPTION: StoneOption = {
  name: "Moissanite",
  overrides: {
    price: MOISSANITE_BRACELET_STONE_PRICES["2 mm"], // lowest option — list $120, sold at $100 during the sale
    saleUsdOff: 20, // $20 off every stone size and length (user, 2026-12-11)
    salePercentOff: undefined, // the diamond bracelet's 30% does not apply
    stone: "A continuous line of round brilliant-cut lab-grown moissanite, D colour and VVS1 clarity, each stone in a four-prong setting, with a box clasp and safety catch, in 925 sterling silver. Choose the stone size, from 2 mm to 6.5 mm, and the length.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["925 Sterling Silver"],
    defaultMetal: "925 Sterling Silver",
    carats: Object.keys(MOISSANITE_BRACELET_STONE_PRICES),
    caratPrices: MOISSANITE_BRACELET_STONE_PRICES,
    metalCaratPrices: undefined, // the diamond bracelet's metal + carat prices do not apply
    caratSizeSurcharges: undefined,
    caratLabel: "Stone Size",
    hideCaratTotal: true,
    sizes: MOISSANITE_BRACELET_LENGTHS,
    sizeSurcharges: MOISSANITE_BRACELET_LENGTH_SURCHARGES,
    optionsNote: "Prices are for the 6 in length; each longer length adds $10.",
    images: [
      // 01-main-v2 (user, 2026-12-10): generated with Sunburst, the diamond bracelet's main shot as the
      // camera-angle reference and the user's reference photo for the design; normalized to width 0.68.
      { src: "/images/catalog/classic-moissanite-tennis-bracelet/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/classic-moissanite-tennis-bracelet/01-main-v2.webp", kind: "detail" }, // opens the product-page gallery
      // Three of the user's own on-body photos (2026-12-11), cropped to 4:5: at a laptop with a coffee, a pink knit
      // sleeve close-up, and a sunlit forearm.
      { src: "/images/catalog/classic-moissanite-tennis-bracelet/05-on-body-01.webp", kind: "on-body" },
      { src: "/images/catalog/classic-moissanite-tennis-bracelet/05-on-body-02.webp", kind: "on-body" },
      { src: "/images/catalog/classic-moissanite-tennis-bracelet/05-on-body-03.webp", kind: "on-body" },
      // Stone-size comparison (2–5 mm strands) shared with the Classic Moissanite Tennis Necklace (user, 2026-12-11).
      { src: "/images/catalog/classic-moissanite-tennis-necklace/03-width-chart.webp", kind: "detail" },
    ],
    metalImages: undefined,
    details: [
      "Round brilliant-cut lab-grown moissanite",
      "D colour, VVS1 clarity",
      "Diamond-like brilliance and sparkle",
      "925 sterling silver",
      "Waterproof, hypoallergenic and tarnish resistant",
      "GRA-certified moissanite; certificate provided with purchase",
      "Box clasp with safety catch",
      "Stone size: 2 mm, 3 mm, 4 mm, 5 mm or 6.5 mm",
      "Available in 6 in, 6.5 in, 7 in, 7.5 in, 8 in or 9 in",
    ],
    materials: ["925 sterling silver", "Lab-grown moissanite"],
  },
};

// Round Diamond Tennis Bracelet (user, 2026-11-07): 14K or 18K gold, approx. 0.05 ct round
// diamonds. Lengths run from 5.5 in through 7.5 in, in 0.25 in steps.
const TENNIS_LENGTHS = Array.from({ length: 9 }, (_, i) => `${5.5 + 0.25 * i} in`);
// Diamond tennis bracelets: priced by Average Carat Weight (ctw). Prices below are 14K for the
// 5.5 / 5.75 in bracelet; longer lengths add $50 per half inch (tennisLengthSurcharge). 18K adds $200.
// During the limited-time sale every tennis bracelet is 30% off at every carat weight (user, 2026-11-27). Repriced 2026-11-13 (then all lowered $100
// the same day; every weight raised $300 on 2026-11-27): 5 ct = 4 ct + $200, 7 = 5 + $300, 9 = 7 + $400, 10 = 9 + $200, 12 = 10 + $500, 15 = 12 + $300.
// Supplier reference weights (not shown on the site, not guaranteed): 2.08, 3.06, 4.36, 5.59, 7.33,
// 8.99, 9.69, 12.09 and 15.36 ctw.
const ROUND_TENNIS_SIZES: [string, number][] = [
  // [average carat weight, 14K price at 5.5 / 5.75 in]
  ["2 ctw", 1699],
  ["3 ctw", 1799],
  ["4 ctw", 1899],
  ["5 ctw", 2099],
  ["7 ctw", 2399],
  ["9 ctw", 2799],
  ["10 ctw", 2999],
  ["12 ctw", 3499],
  ["15 ctw", 3799],
];
const ROUND_TENNIS_CARATS = ROUND_TENNIS_SIZES.map(([c]) => c);
const ROUND_TENNIS_PRICES: Record<string, Record<string, number>> = Object.fromEntries(
  ["14k White Gold", "14k Yellow Gold", "14k Rose Gold", "18k White Gold", "18k Yellow Gold", "18k Rose Gold"].map((m) => [m, Object.fromEntries(ROUND_TENNIS_SIZES.map(([c, p]) => [c, p + (m.startsWith("18k") ? 200 : 0)]))]),
);
// Length surcharge in half-inch pairs (the options keep their 0.25 in steps): 5.5 and 5.75 in are the
// base price, 6 and 6.25 in add $50, 6.5 and 6.75 in add $100, and so on (2026-11-13).
const tennisLengthSurcharge = (length: string) => Math.floor((parseFloat(length) - 5.5) / 0.5 + 1e-9) * 50;
const ROUND_TENNIS_LENGTH_SURCHARGES = Object.fromEntries(
  ROUND_TENNIS_CARATS.map((c) => [c, Object.fromEntries(TENNIS_LENGTHS.map((l) => [l, tennisLengthSurcharge(l)]))]),
);

// Every diamond tennis bracelet (round, pear, heart, round and emerald-cut) uses the Round Diamond
// Tennis Bracelet's metals, diamond sizes, lengths and prices (user, 2026-11-08).
const TENNIS_OPTIONS = {
  price: ROUND_TENNIS_PRICES["14k White Gold"]["2 ctw"], // shown as "From $1,699"
  metals: ["14k White Gold", "14k Yellow Gold", "14k Rose Gold", "18k White Gold", "18k Yellow Gold", "18k Rose Gold"],
  defaultMetal: "14k White Gold",
  sizes: TENNIS_LENGTHS,
  carats: ROUND_TENNIS_CARATS,
  caratLabel: "Average Carat Weight (ctw)",
  hideCaratTotal: true,
  optionsNote: "Carat weight is approximate and may vary slightly by bracelet length.",
  metalCaratPrices: ROUND_TENNIS_PRICES,
  caratSizeSurcharges: ROUND_TENNIS_LENGTH_SURCHARGES,
  // 30% off every carat weight during the limited-time sale (user, 2026-11-27)
  salePercentOff: 30,
};
// On-body photos of the round tennis bracelet in white gold, from slim to bold (studio, no face). Shown
// for every metal; the size of each bracelet isn't labelled.
// The first one was re-done on a pure white background (05-on-body-00-v2, 2026-11-11).
const TENNIS_ROUND_ON_BODY: GalleryImage[] = ["00-v2", "01", "06", "03"].map((n) => ({
  src: `/images/catalog/round-diamond-tennis-bracelet/05-on-body-${n}.webp`,
  kind: "on-body",
}));
const tennisDetails = (stones: string[]) => [
  "Sold as a complete bracelet",
  ...stones,
  "Made in your choice of 14K or 18K gold",
  "Average carat weight from approx. 2 ctw to 15 ctw",
  "Bracelet length from 5.5 in to 7.5 in, in 0.25 in steps",
  "Carat weight is approximate and may vary slightly by bracelet length",
];
const tennisStone = (diamonds: string) =>
  `Crafted in your choice of 14K or 18K gold, this tennis bracelet features ${diamonds}. Choose its average carat weight (ctw) and length; carat weight is approximate and may vary slightly by bracelet length.`;
const INITIALS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const NECKLACE_LENGTHS = ["16 in", "18 in", "20 in"]; // [Chain lengths offered — to be confirmed]

// Solitaire diamond rings (oval, round, emerald-cut, pear): 14K or 18K gold, lab-grown centre
// diamond from 1 ct. 1 ct is $999 in 14K and $1,199 in 18K (18K raised $100 on 2026-11-07; both
// raised $200 on 2026-11-27); every further 0.5 ct adds $100. On sale at a fixed $200 off (was 25%
// until 2026-12-06), see SOLITAIRE_RING_SALE_USD_OFF.
const SOLITAIRE_RING_METALS = [
  "14k White Gold", "14k Yellow Gold", "14k Rose Gold",
  "18k White Gold", "18k Yellow Gold", "18k Rose Gold",
];
const solitaireRingCaratPrices = (base: number) => Object.fromEntries(CARATS.map((c, i) => [c, base + 100 * i]));
// Ring metal rule (user, 2026-12-16, revised the same day): unless a ring says otherwise, 14K is $150 over 9K and
// 18K is $80 over 14K. Every ring price table below derives from these two numbers.
export const RING_14K_OVER_9K = 150;
export const RING_18K_OVER_14K = 80;
// 14K / 18K carat tables (rings without a 9K option): the 14K base, 18K at the rule's step above it.
const ringCaratPricesByKarat = (base14k: number): Record<string, Record<string, number>> =>
  Object.fromEntries(SOLITAIRE_RING_METALS.map((m) => [m, solitaireRingCaratPrices(m.startsWith("18k") ? base14k + RING_18K_OVER_14K : base14k)]));
// One price per metal for a 9K ring (bands): 9K base, then the rule's steps.
const nineKaratMetalPrices = (base9k: number): Record<string, number> => ({
  "9k Yellow Gold": base9k,
  "14k Yellow Gold": base9k + RING_14K_OVER_9K,
  "18k Yellow Gold": base9k + RING_14K_OVER_9K + RING_18K_OVER_14K,
});
// Set pricing: a ring bought as part of its stack sells at its set price; alone it sells at the list price,
// SET_MARKUP_PERCENT above the set price (user, 2026-12-16: "原价多15%"), rounded up to whole dollars.
export const SET_MARKUP_PERCENT = 15;
const listAboveSet = (set: number) => Math.ceil((set * (100 + SET_MARKUP_PERCENT)) / 100);
const listMetalPrices = (set: Record<string, number>): Record<string, number> =>
  Object.fromEntries(Object.entries(set).map(([m, usd]) => [m, listAboveSet(usd)]));
const listCaratPrices = (set: Record<string, Record<string, number>>): Record<string, Record<string, number>> =>
  Object.fromEntries(Object.entries(set).map(([m, byCarat]) => [m, Object.fromEntries(Object.entries(byCarat).map(([c, usd]) => [c, listAboveSet(usd)]))]));
// Two or three bands' prices added up, per metal (the ring stacks).
const sumMetalPrices = (...tables: Record<string, number>[]): Record<string, number> =>
  Object.fromEntries(Object.keys(tables[0]).map((m) => [m, tables.reduce((sum, t) => sum + t[m], 0)]));
// A ring's carat table plus bands' single prices, per metal and carat (a stack's set product).
const stackCaratPrices = (ring: Record<string, Record<string, number>>, bands: Record<string, number>): Record<string, Record<string, number>> =>
  Object.fromEntries(Object.keys(bands).map((m) => [m, Object.fromEntries(CARATS.map((c) => [c, ring[m][c] + bands[m]]))]));
const SOLITAIRE_RING_PRICES = ringCaratPricesByKarat(999);
// Solitaire rings sell at a fixed $200 off instead of a percentage, so 14K 1 ct is exactly $799 (user, 2026-12-06).
const SOLITAIRE_RING_SALE_USD_OFF = 200;
// Same recoloured images for 14K and 18K of each gold colour; white gold uses the default images.
const solitaireRingMetalImages = (slug: string): Record<string, GalleryImage[]> => {
  const set = ringMetalImages(slug);
  return { ...set, "18k Yellow Gold": set["14k Yellow Gold"], "18k Rose Gold": set["14k Rose Gold"] };
};
const solitaireRingDetails = (shape: string) => [
  "Material: 14K or 18K gold",
  "Center stone: lab-grown diamond",
  `Center stone shape: ${shape}`,
  "Number of center stones: 1",
  "Center stone size: selectable, from 1 ct",
  "Center stone color: D",
  "Certificate: IGI",
  "Prices may vary with the current gold price and ring size.",
];

// Pavé diamond rings (oval, round, emerald split, pear split): same metals as the solitaires, one
// lab-grown centre diamond from 1 ct plus approx. 0.40 ct of pavé side diamonds (not part of the
// carat choice). 1 ct is $1,099 in 14K and $1,299 in 18K; every further 0.5 ct of centre stone adds
// $100 (every price raised $200 on 2026-11-27). 25% off during the limited-time sale (PAVE_RING_SALE).
const PAVE_RING_PRICES = ringCaratPricesByKarat(1099);
const PAVE_RING_SALE = 25; // user, 2026-11-27
const paveRingDetails = (shape: string) => [
  "Made in your choice of 14K or 18K gold",
  `One IGI-certified lab-grown center diamond, ${shape.toLowerCase()} shape, from 1 ct`,
  "Center stone color D, clarity VVS2",
  "Approx. 0.40 ct total weight of pavé-set lab-grown side diamonds",
  "Prices may vary with the current gold price and ring size.",
];

// Halo diamond rings (all ten shapes): the pavé-ring prices + $100 (2026-11-13), then +$200 on
// 2026-11-27 — 1 ct is $1,199 in 14K and $1,399 in 18K, +$100 per further 0.5 ct of centre stone;
// approx. 0.40 ct of side diamonds in the halo and band. 25% off during the limited-time sale
// (HALO_RING_SALE, user 2026-11-27; was 15%) instead of the sitewide 10%.
const HALO_RING_PRICES = ringCaratPricesByKarat(1199);
const HALO_RING_SALE = 25;
const haloRingDetails = (shape: string, color = "D") => [
  "Made in your choice of 14K or 18K gold",
  `One IGI-certified lab-grown center diamond, ${shape.toLowerCase()} shape, from 1 ct`,
  `Center stone color ${color}, clarity VVS2`,
  "Approx. 0.40 ct total weight of lab-grown side diamonds in the halo and band",
  "Prices may vary with the current gold price and ring size.",
];
// 18K gold shows the same recoloured images as 14K of the same colour.
const with18k = (set: Record<string, GalleryImage[]>): Record<string, GalleryImage[]> => ({
  ...set,
  "18k Yellow Gold": set["14k Yellow Gold"],
  "18k Rose Gold": set["14k Rose Gold"],
});

// Three-stone / side-stone diamond rings: 14K or 18K gold, lab-grown centre diamond from 1 ct. 1 ct is
// $1,279 in 14K and $1,479 in 18K (was 1,299 / 1,499 from 2026-11-27, lowered $20 on 2026-12-06); every
// further 0.5 ct of centre stone adds $100. On sale at a fixed $380 off instead of a percentage, so
// 14K 1 ct sells at exactly $899 (user, 2026-12-06); see THREE_STONE_RING_SALE_USD_OFF.
const THREE_STONE_RING_PRICES = ringCaratPricesByKarat(1279);
const THREE_STONE_RING_SALE_USD_OFF = 380; // $1,279 → $899 (user, 2026-12-06)
// $100 above the three-stone table (user, 2026-12-14): 1 ct $1,379 in 14K, $1,579 in 18K, +$100 per 0.5 ct, the same
// fixed $380 off, so 14K 1 ct sells at $999. The Marquise Twist Pavé, Round Ivy Vine, Marquise Vine and Oval
// Hand-Engraved and Marquise Hand-Engraved rings (and the Aurelia and Isabelle stacks, which hold the last two).
// 9K yellow gold on the new yellow-gold engagement rings (user, 2026-12-14): the old 14K price is the 9K price,
// 14K is +$200 and 18K +$400 on every carat (the +$100 per 0.5 ct steps stay).
const nineKaratCaratPrices = (base9k: number): Record<string, Record<string, number>> => ({
  "9k Yellow Gold": solitaireRingCaratPrices(base9k),
  "14k Yellow Gold": solitaireRingCaratPrices(base9k + RING_14K_OVER_9K),
  "18k Yellow Gold": solitaireRingCaratPrices(base9k + RING_14K_OVER_9K + RING_18K_OVER_14K),
});
const THREE_STONE_RING_PRICES_9K = nineKaratCaratPrices(1279); // Marquise Bloom / Graduated / Cluster, Oval Bloom, Emerald bezel three-stone
const THREE_STONE_RING_PRICES_PLUS_100_9K = nineKaratCaratPrices(1379); // Twist Pavé
// Marquise Vine 9K 1 ct sells at $849 and Round Ivy Vine at $799 after the fixed $380 off (user, 2026-12-16).
const MARQUISE_VINE_RING_PRICES_9K = nineKaratCaratPrices(849 + THREE_STONE_RING_SALE_USD_OFF);
const ROUND_IVY_VINE_RING_PRICES_9K = nineKaratCaratPrices(799 + THREE_STONE_RING_SALE_USD_OFF);
// The Aurelia rings (user, 2026-12-16): set prices 9K 1 ct $799 (oval ring), $519 (chevron band), $699 (crown band);
// list prices 15% above; no sale of their own (sold at list alone, at the set price with the main ring + a band).
const OVAL_HAND_ENGRAVED_SET_PRICES_9K = nineKaratCaratPrices(799);
const OVAL_HAND_ENGRAVED_RING_PRICES_9K = listCaratPrices(OVAL_HAND_ENGRAVED_SET_PRICES_9K); // 9K 1 ct $919
// The Isabelle ring: 9K 1 ct sells at exactly $849 after the fixed $380 off (user, 2026-12-16: $150 down from $999).
const MARQUISE_HAND_ENGRAVED_RING_PRICES_9K = nineKaratCaratPrices(849 + THREE_STONE_RING_SALE_USD_OFF);
// PRODUCT 148, the Marquise Pavé (user, 2026-12-24): final prices, nothing taken off. 1 ct is $769 in 9K, $859 in 14K and
// $979 in 18K (its own metal steps, not the ring rule's), +$150 per extra carat, so $75 per 0.5 ct step.
// White gold (user, 2026-12-24) at the same prices as yellow; its main shot is the yellow one recoloured.
const MARQUISE_PAVE_RING_PRICES_9K: Record<string, Record<string, number>> = Object.fromEntries(
  Object.entries({ "9k": 769, "14k": 859, "18k": 979 }).flatMap(([k, base]) =>
    ["Yellow", "White"].map((tone) => [`${k} ${tone} Gold`, Object.fromEntries(CARATS.map((c, i) => [c, base + 75 * i]))]),
  ),
);
const YELLOW_GOLD_9K_METALS = ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"];

// PRODUCT 103, the Rosalind (user, 2026-12-14): sale prices from $1,299 (9K, 1 ct) at 30% off; 14K is $200
// more and 18K $300 more; the centre stone adds $200 per extra carat ($100 per 0.5 ct step). The table holds
// the original prices that land on those sale prices after the 30% (rounded down to whole dollars).
export const ROSALIND_SALE_PERCENT_OFF = 30;
const originalForSale = (sale: number, percentOff: number) => Math.ceil((sale * 100) / (100 - percentOff));
export const ROSALIND_RING_PRICES: Record<string, Record<string, number>> = Object.fromEntries(
  Object.entries({ "9k Yellow Gold": 1299, "14k Yellow Gold": 1499, "18k Yellow Gold": 1599 }).map(([metal, base]) => [
    metal,
    Object.fromEntries(CARATS.map((c) => [c, originalForSale(base + (parseFloat(c) - 1) * 200, ROSALIND_SALE_PERCENT_OFF)])),
  ]),
);
// Aurelia Ring Stack (user, 2026-12-14): the oval hand-engraved ring (three-stone pricing, by metal and carat)
// plus the chevron pavé band ($699 / 18K $899) and the marquise leaf crown band ($999 / 18K $1,199, +$100 on
// 2026-12-14); the sale
// takes the three rings' fixed discounts off together ($380 + $150 + $200). The oval ring went up $100 on
// 2026-12-14 (THREE_STONE_RING_PRICES_PLUS_100) and the crown band too, so 9K 1 ct is $3,077 → $2,347. The
// Rosalie and Juliette sets (a raised ring + the chevron band + an $899 band) share the band sum and the discount.
// The Petite Chevron band was a duplicate of the chevron pavé band and was dropped from Rosalie (user, 2026-12-14).
// Wedding bands got a 9K option on 2026-12-14 (the old price is now 9K; 14K +$200), so the 14K / 18K sums moved up.
// Every ring in the sets now comes in 9K, so the sets do too: the 9K sum is the old one, 14K is +$600 (three rings
// × the 14K step) and 18K three × both steps (RING_14K_OVER_9K / RING_18K_OVER_14K).
// The bands, by 9K price. The Aurelia bands have set prices (above); the others sell at a fixed amount off.
const CHEVRON_BAND_SET_PRICES = nineKaratMetalPrices(519);
const CHEVRON_BAND_PRICES = listMetalPrices(CHEVRON_BAND_SET_PRICES); // 9K $597
const CROWN_BAND_SET_PRICES = nineKaratMetalPrices(699);
const CROWN_BAND_PRICES = listMetalPrices(CROWN_BAND_SET_PRICES); // 9K $804
const BLOSSOM_BAND_PRICES = nineKaratMetalPrices(899); // sapphire blossom, fairy blossom and rainbow sapphire bands
const CLASSIC_PAVE_BAND_PRICES = nineKaratMetalPrices(649);
const BEADED_LACE_BAND_PRICES = nineKaratMetalPrices(749);
const AURELIA_BANDS = sumMetalPrices(CHEVRON_BAND_PRICES, CROWN_BAND_PRICES);
const AURELIA_SET_BANDS = sumMetalPrices(CHEVRON_BAND_SET_PRICES, CROWN_BAND_SET_PRICES);
// The set product: list sums and set sums (9K 1 ct: $2,320 list, $2,017 as a set).
const AURELIA_STACK_PRICES = stackCaratPrices(OVAL_HAND_ENGRAVED_RING_PRICES_9K, AURELIA_BANDS);
const AURELIA_STACK_SET_PRICES = stackCaratPrices(OVAL_HAND_ENGRAVED_SET_PRICES_9K, AURELIA_SET_BANDS);
const OTHER_BANDS = sumMetalPrices(CHEVRON_BAND_PRICES, BLOSSOM_BAND_PRICES); // chevron + a $899-in-9K band
const stackWithChevronPrices = (ring: Record<string, Record<string, number>>): Record<string, Record<string, number>> =>
  Object.fromEntries(Object.keys(OTHER_BANDS).map((m) => [m, Object.fromEntries(CARATS.map((c) => [c, ring[m][c] + OTHER_BANDS[m]]))]));
const ROSALIE_STACK_PRICES = stackWithChevronPrices(MARQUISE_VINE_RING_PRICES_9K);
const JULIETTE_STACK_PRICES = stackWithChevronPrices(ROUND_IVY_VINE_RING_PRICES_9K);
// The set product's header only ever shows the 9K 1 ct "From" price, so its fixed discount is that option's list − set.
const AURELIA_STACK_SALE_USD_OFF = AURELIA_STACK_PRICES["9k Yellow Gold"]["1ct"] - AURELIA_STACK_SET_PRICES["9k Yellow Gold"]["1ct"];
// Rosalie / Juliette: their ring's fixed $380 off, the chevron band at its set price (it is bought with the stack's
// main ring), and the $899 band's $200 off — again for the 9K "From" price the header shows.
const STACK_WITH_CHEVRON_SALE_USD_OFF =
  THREE_STONE_RING_SALE_USD_OFF + (CHEVRON_BAND_PRICES["9k Yellow Gold"] - CHEVRON_BAND_SET_PRICES["9k Yellow Gold"]) + 200;
// Isabelle Ring Stack (user, 2026-12-14, after a PBD "Georgia Marquise Pave Lace Set" reference): the marquise
// hand-engraved ring (three-stone pricing, by metal and carat, like the Aurelia ring) plus the classic pavé band
// ($649 / 18K $849) and the beaded lace band ($749 / 18K $949); the sale takes the three fixed discounts off
// together ($380 + $150 + $150), so 14K 1 ct is $2,677 → $1,997.
const ISABELLE_BANDS = sumMetalPrices(CLASSIC_PAVE_BAND_PRICES, BEADED_LACE_BAND_PRICES);
const ISABELLE_STACK_PRICES: Record<string, Record<string, number>> = Object.fromEntries(
  // the marquise hand-engraved ring went up $100 on 2026-12-14, so 14K 1 ct is $2,777 → $2,097
  Object.keys(ISABELLE_BANDS).map((m) => [m, Object.fromEntries(CARATS.map((c) => [c, MARQUISE_HAND_ENGRAVED_RING_PRICES_9K[m][c] + ISABELLE_BANDS[m]]))]),
);
const ISABELLE_STACK_SALE_USD_OFF = THREE_STONE_RING_SALE_USD_OFF + 150 + 150;
// Princess Kite Couple Ring Set (user, 2026-12-15, from their photos): the women's brushed princess kite ring
// (solitaire-style pricing with the 9K rule: 1 ct $999 in 9K, $1,199 in 14K, $1,399 in 18K, +$100 per 0.5 ct) and
// the men's brushed baguette band ($699 / $899 / $1,099). Both prices are assumptions — to be confirmed. The set
// takes the two fixed discounts off together ($250 + $150).
// The women's ring starts at 0.3 ct (user, 2026-12-16): 9K sells at $699 (0.3 ct), $719 (0.5 ct), $749 (1 ct), then the
// usual +$100 per 0.5 ct; list prices are those plus the fixed $250 off. 14K / 18K at the ring rule's steps.
const COUPLE_RING_CARATS = ["0.3ct", "0.5ct", ...CARATS];
const coupleRingCaratPrices = (base9k: number) => ({ "0.3ct": base9k - 50, "0.5ct": base9k - 30, ...solitaireRingCaratPrices(base9k) });
const COUPLE_RING_PRICES_9K: Record<string, Record<string, number>> = {
  "9k Yellow Gold": coupleRingCaratPrices(999),
  "14k Yellow Gold": coupleRingCaratPrices(999 + RING_14K_OVER_9K),
  "18k Yellow Gold": coupleRingCaratPrices(999 + RING_14K_OVER_9K + RING_18K_OVER_14K),
};
const COUPLE_BAND_PRICES = nineKaratMetalPrices(699);
const COUPLE_SET_PRICES: Record<string, Record<string, number>> = Object.fromEntries(
  Object.keys(COUPLE_BAND_PRICES).map((m) => [m, Object.fromEntries(COUPLE_RING_CARATS.map((c) => [c, COUPLE_RING_PRICES_9K[m][c] + COUPLE_BAND_PRICES[m]]))]),
);
const COUPLE_RING_SALE_USD_OFF = 250;
const COUPLE_SET_SALE_USD_OFF = COUPLE_RING_SALE_USD_OFF + 150;
const threeStoneRingDetails = (shape: string, sides: string) => [
  "Made in your choice of 14K or 18K gold",
  `One lab-grown center diamond, ${shape.toLowerCase()} shape, from 1 ct`,
  `Two ${sides}`,
  "Prices may vary with the current gold price and ring size.",
];

// Bezel diamond rings: 1 ct is $899 in 14K (lowered $100 on 2026-11-13), 18K at the ring rule's step above;
// every further 0.5 ct adds $100. Same stone details as the solitaires.
const BEZEL_RING_PRICES = ringCaratPricesByKarat(899);
// The Oval Bezel ring (PRODUCT 123) is $100 above the other bezels: 1 ct $999 in 14K, $1,199 in 18K, +$100 per
// 0.5 ct, and sells at 15% off instead of the sitewide 10% (user, 2026-12-14) — "From $849".
const OVAL_BEZEL_RING_SALE = 15;
const OVAL_BEZEL_RING_PRICES_9K = nineKaratCaratPrices(999); // 9K $999, 14K / 18K at the ring rule's steps

// Real ring videos (customer clips, 2026-11-07): a gallery item for the metal the video shows.
const ringVideo = (slug: string, tone: string, focus: { x: number; y: number }): GalleryImage => ({
  src: `/images/catalog/${slug}/06-video${tone}.mp4`,
  poster: `/images/catalog/${slug}/06-video-poster${tone}.webp`,
  kind: "video",
  focus, // where the diamond is in the clip; the gallery crops so it sits a little above centre
});
// Adds a video to the given metals' image sets (yellow-gold clips go on the yellow gold metals).
const withMetalVideo = (sets: Record<string, GalleryImage[]>, metals: string[], video: GalleryImage) => ({
  ...sets,
  ...Object.fromEntries(metals.map((m) => [m, [...(sets[m] ?? []), video]])),
});
const withoutVideos = (imgs: GalleryImage[]) => imgs.filter((i) => i.kind !== "video");

// Oval solitaire ring (PRODUCT 03): its image sets live here because the piece is also sold with a
// moissanite centre stone (stoneOptions), which shows the same photos without the diamond video.
const OVAL_SOLITAIRE_IMAGES: GalleryImage[] = [
  { src: "/images/catalog/oval-solitaire-diamond-ring/01-sku-yellow-4ct.webp", kind: "sku" },
  { src: "/images/catalog/oval-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
  { src: "/images/catalog/oval-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
  { src: "/images/catalog/oval-solitaire-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
];
// Yellow gold opens on the 4 ct SKU shot and the 4 ct on-hand photo (also the grid hover image).
const OVAL_SOLITAIRE_METAL_IMAGES = Object.fromEntries(
  Object.entries(
    withMetalVideo(solitaireRingMetalImages("oval-solitaire-diamond-ring"), ["14k Yellow Gold", "18k Yellow Gold"], ringVideo("oval-solitaire-diamond-ring", "-yellow-gold", { x: 0.57, y: 0.52 })),
  ).map(([metal, set]) => [
    metal,
    metal.includes("Yellow Gold")
      ? [
          { src: "/images/catalog/oval-solitaire-diamond-ring/01-sku-yellow-4ct.webp", kind: "detail" },
          { src: "/images/catalog/oval-solitaire-diamond-ring/05-on-hand-yellow-4ct.webp", kind: "on-body" },
          ...set,
        ]
      : set,
  ]),
) as Record<string, GalleryImage[]>;

// Moissanite option on the oval solitaire (user, 2026-12-11): centre stone 1 / 2 / 3 / 4.5 / 5 ct, ring sizes
// US 5–9 (the size does not change the price). Sale prices $49 / $59 / $69 / $84 / $89 (1 ct, then $10 per
// extra carat; the user raised every price by $10 on 2026-12-15); the list prices are $20 more, taken off again as
// a fixed $20 (saleUsdOff). Metal: 925 sterling
// silver plated in 18K yellow or white gold [assumed from the other moissanite rings — to be confirmed]; the
// photos are the diamond ring's (same design), minus its video until a moissanite video is added.
const MOISSANITE_SOLITAIRE_CARATS = ["1ct", "2ct", "3ct", "4.5ct", "5ct"];
const MOISSANITE_SOLITAIRE_PRICES: Record<string, number> = Object.fromEntries(
  MOISSANITE_SOLITAIRE_CARATS.map((c) => [c, 49 + 20 + Math.round((parseFloat(c) - 1) * 10)]),
);
const MOISSANITE_SOLITAIRE_SIZES = ["US 5", "US 6", "US 7", "US 8", "US 9"];
const OVAL_MOISSANITE_OPTION: StoneOption = {
  name: "Moissanite",
  overrides: {
    name: "Oval Solitaire Moissanite Ring",
    price: MOISSANITE_SOLITAIRE_PRICES["1ct"], // lowest option — shown as "From $49" during the sale
    stone: "Oval moissanite solitaire in four claws, in 925 sterling silver plated in 18K yellow or white gold. Lab-grown moissanite, from 1 ct to 5 ct.",
    stoneGroup: "Moissanite",
    metals: ["18k Yellow Gold over Sterling Silver", "18k White Gold over Sterling Silver"],
    defaultMetal: "18k Yellow Gold over Sterling Silver",
    sizes: MOISSANITE_SOLITAIRE_SIZES,
    carats: MOISSANITE_SOLITAIRE_CARATS,
    caratPrices: MOISSANITE_SOLITAIRE_PRICES,
    metalCaratPrices: undefined, // the diamond ring's metal + carat prices do not apply
    saleUsdOff: 20,
    images: withoutVideos(OVAL_SOLITAIRE_IMAGES),
    metalImages: {
      "18k Yellow Gold over Sterling Silver": withoutVideos(OVAL_SOLITAIRE_METAL_IMAGES["14k Yellow Gold"]),
      "18k White Gold over Sterling Silver": withoutVideos(OVAL_SOLITAIRE_IMAGES),
    },
    details: [
      "Material: 925 sterling silver, plated in 18K yellow gold or 18K white gold",
      "Center stone: lab-grown moissanite",
      "Center stone shape: Oval",
      "Number of center stones: 1",
      "Center stone size: selectable, 1 ct to 5 ct",
      "[Center stone colour and clarity — to be confirmed]",
      "Ring sizes: US 5 to 9",
    ],
    materials: ["925 sterling silver, 18K yellow or white gold plated", "Lab-grown moissanite"],
  },
};

const MARQUISE_PAVE_IMAGES = (suffix: "-v2" | "-white-gold"): GalleryImage[] => [
  { src: `/images/catalog/marquise-pave-diamond-ring/01-sku${suffix}.webp`, kind: "detail" },
  // the user's own on-hand photo (2026-12-24), cleaned up and cropped to 4:5; shown for both stones and every metal (skuOnBody)
  { src: "/images/catalog/marquise-pave-diamond-ring/05-on-hand.webp", kind: "on-body" },
];
// Moissanite option on the Marquise Pavé ring, PRODUCT 148 (user, 2026-12-24): final prices $79 / $89 / $99 / $109 for 1 / 2 / 3 / 5 ct. Metal and ring sizes
// follow the oval solitaire's moissanite option, in yellow or white; moissanite side stones (all confirmed by the user, 2026-12-24).
const MARQUISE_PAVE_MOISSANITE_PRICES: Record<string, number> = { "1ct": 79, "2ct": 89, "3ct": 99, "5ct": 109 };
const MARQUISE_PAVE_MOISSANITE_OPTION: StoneOption = {
  name: "Moissanite",
  overrides: {
    name: "Marquise Pavé Moissanite Ring",
    price: MARQUISE_PAVE_MOISSANITE_PRICES["1ct"], // lowest option
    stone: "A marquise-cut moissanite set north-south in six fine claws, a claw at each point and two along each side, on a very slim band pavé-set with tiny round moissanite, in 925 sterling silver plated in 18K yellow or white gold. Lab-grown moissanite, from 1 ct to 5 ct.",
    stoneGroup: "Moissanite",
    metals: ["18k Yellow Gold over Sterling Silver", "18k White Gold over Sterling Silver"],
    defaultMetal: "18k Yellow Gold over Sterling Silver",
    sizes: MOISSANITE_SOLITAIRE_SIZES,
    carats: Object.keys(MARQUISE_PAVE_MOISSANITE_PRICES),
    caratPrices: MARQUISE_PAVE_MOISSANITE_PRICES,
    metalCaratPrices: undefined, // the diamond ring's metal + carat prices do not apply
    gradeStepUsd: undefined,
    metalImages: {
      "18k Yellow Gold over Sterling Silver": MARQUISE_PAVE_IMAGES("-v2"),
      "18k White Gold over Sterling Silver": MARQUISE_PAVE_IMAGES("-white-gold"),
    },
    details: [
      "Material: 925 sterling silver, plated in 18K yellow gold or 18K white gold",
      "Marquise-cut lab-grown moissanite, set north-south in six fine claws",
      "Slim band pavé-set with tiny round lab-grown moissanite",
      "Center stone size: 1 ct, 2 ct, 3 ct or 5 ct",
      "Open basket, no halo",
      "Ring sizes: US 5 to 9",
    ],
    materials: ["925 sterling silver, 18K yellow or white gold plated", "Lab-grown moissanite"],
  },
};

// The Marquise Pavé ring's other shapes (user, 2026-12-28): the same slim pavé band, prices, metals and moissanite
// option as PRODUCT 148, switched with the Shape selector (shapeGroup). Main shot only until each has an on-hand photo.
// The oval is "Slim Pavé" because the Oval Pavé ring (PRODUCT 04) is another design.
const PAVE_SHAPES: { shape: string; slug: string; title: string; cut: string; claws: string }[] = [
  { shape: "Princess", slug: "princess-pave-diamond-ring", title: "Princess Pavé", cut: "princess-cut", claws: "four fine claws, one at each corner" },
  { shape: "Oval", slug: "oval-slim-pave-diamond-ring", title: "Oval Slim Pavé", cut: "oval-cut", claws: "four fine claws" },
  { shape: "Radiant", slug: "radiant-pave-diamond-ring", title: "Radiant Pavé", cut: "radiant-cut", claws: "four fine claws, one at each corner" },
  { shape: "Emerald", slug: "emerald-pave-diamond-ring", title: "Emerald Pavé", cut: "emerald-cut", claws: "four fine claws, one at each corner" },
  { shape: "Pear", slug: "pear-pave-diamond-ring", title: "Pear Pavé", cut: "pear-shaped", claws: "five fine claws, one at the point" },
];
const article = (word: string) => (/^[aeiou]/i.test(word) ? "An" : "A");
const paveShapeRing = ({ shape, slug, title, cut, claws }: (typeof PAVE_SHAPES)[number], i: number): CatalogItem => {
  const shot = (tone: "" | "-white-gold"): GalleryImage[] => [{ src: `/images/catalog/${slug}/01-sku${tone}.webp`, kind: "detail" }];
  const cutCap = cut[0].toUpperCase() + cut.slice(1);
  return {
    slug,
    name: `${title} Diamond Ring`,
    price: MARQUISE_PAVE_RING_PRICES_9K["9k Yellow Gold"]["1ct"],
    type: "Rings",
    ringStyle: "Pavé",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "slim-pave-diamond-ring",
    shape,
    stone: `${article(cut)} ${cut} lab-grown diamond in ${claws}, on a very slim band pavé-set with tiny round lab-grown diamonds. Lab-grown diamond, from 1 ct.`,
    stoneGroup: "Diamond",
    metals: Object.keys(MARQUISE_PAVE_RING_PRICES_9K),
    metalCaratPrices: MARQUISE_PAVE_RING_PRICES_9K,
    stoneOptions: [
      { name: "Lab-Grown Diamond", overrides: {} },
      {
        name: "Moissanite",
        overrides: {
          ...MARQUISE_PAVE_MOISSANITE_OPTION.overrides,
          name: `${title} Moissanite Ring`,
          stone: `${article(cut)} ${cut} moissanite in ${claws}, on a very slim band pavé-set with tiny round moissanite, in 925 sterling silver plated in 18K yellow or white gold. Lab-grown moissanite, from 1 ct to 5 ct.`,
          metalImages: {
            "18k Yellow Gold over Sterling Silver": shot(""),
            "18k White Gold over Sterling Silver": shot("-white-gold"),
          },
          details: [
            "Material: 925 sterling silver, plated in 18K yellow gold or 18K white gold",
            `${cutCap} lab-grown moissanite in ${claws}`,
            "Slim band pavé-set with tiny round lab-grown moissanite",
            "Center stone size: 1 ct, 2 ct, 3 ct or 5 ct",
            "Open basket, no halo",
            "Ring sizes: US 5 to 9",
          ],
        },
      },
    ],
    gradeStepUsd: 50,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [{ src: `/images/catalog/${slug}/01-sku.webp`, kind: "sku" }, ...shot("")],
    metalImages: Object.fromEntries(["9k", "14k", "18k"].map((k) => [`${k} White Gold`, shot("-white-gold")])),
    details: [
      `${cutCap} lab-grown diamond from 1 ct, in ${claws}`,
      "Slim band pavé-set with tiny round lab-grown diamonds",
      "Open basket, no halo",
      "The price includes the lab-grown center diamond from 1 ct and may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow or white gold", "Lab-grown diamonds"],
    rank: 135.1 + i / 10, // right after the marquise, which is the group's card in the grids (shapeLead)
    addedRank: -294.9 + i / 100,
  };
};

// Halo pendants (sold without a chain): the centre diamond is chosen by carat. 0.5 ct is the
// base price and every further 0.5 ct adds $100. The 14K gold chain is an optional add-on.
const HALO_PENDANT_CARATS = ["Approx. 0.5 ct", "Approx. 1.0 ct", "Approx. 1.5 ct", "Approx. 2.0 ct", "Approx. 2.5 ct"];
const HALO_PENDANT_BASE = 799;
const haloPendantCaratPrices = Object.fromEntries(HALO_PENDANT_CARATS.map((c, i) => [c, HALO_PENDANT_BASE + 100 * i]));
// Pink round halo necklace (065): the same carat steps as the white halo pendants, $300 over them,
// sold with its 14K gold chain (16, 18 or 20 in).
const PINK_HALO_PENDANT_CARAT_PRICES = Object.fromEntries(HALO_PENDANT_CARATS.map((c, i) => [c, HALO_PENDANT_BASE + 300 + 100 * i]));
const HALO_PENDANT_METALS = ["14k White Gold", "14k Yellow Gold", "14k Rose Gold"];
const HALO_PENDANT_CHAIN = { price: 239, lengths: ["16 in", "18 in", "20 in"] };
const haloPendantDetails = (cut: string) => [
  "Pendant only, crafted in 14K gold — chain not included",
  `${cut} lab-grown diamond centre stone, approx. 0.5 ct to 2.5 ct`,
  "Optional 14K gold chain (16, 18 or 20 in) for $239, available only with the pendant",
];

// Snowflake layered necklaces: priced by metal (same design in 925 sterling silver or 14K yellow gold).
const SNOWFLAKE_METAL_PRICES: Record<string, number> = { "14k Yellow Gold": 1499, "925 Sterling Silver": 899 };

// Cocktail Collection necklaces: priced by centre-diamond carat (14K gold, chain included).
const COCKTAIL_CARAT_PRICES: Record<string, number> = { "2 ct": 1299, "3 ct": 1399 }; // +$200 on 2026-11-13
const COSMOPOLITAN_CARAT_PRICES: Record<string, number> = { "Approx. 1.5 ct": 1399 }; // +$200 on 2026-11-13

// Perfume bottle pendants: priced by metal and centre-diamond carat.
const PERFUME_METALS = ["14k White Gold", "14k Yellow Gold"]; // silver dropped on 2026-11-13
const PERFUME_CARATS = ["2 ct", "3 ct"];
const PERFUME_PRICES: Record<string, Record<string, number>> = {
  "14k White Gold": { "2 ct": 1099, "3 ct": 1299 }, // +$200 on 2026-11-13
  "14k Yellow Gold": { "2 ct": 1099, "3 ct": 1299 },
};
// Prices are for the pendant only; the optional chain is always 14K gold (white gold with a silver pendant).
// Yellow gold: own main and on-body shots; the detail close-up stays the white gold one.
const perfumeYellowGold = (slug: string): Record<string, GalleryImage[]> => ({
  "14k Yellow Gold": [
    { src: `/images/catalog/${slug}/01-main-page-yellow-gold.webp`, kind: "detail" },
    { src: `/images/catalog/${slug}/05-on-body-yellow-gold.webp`, kind: "on-body" },
    { src: `/images/catalog/${slug}/02-detail.webp`, kind: "detail" },
  ],
});
const PERFUME_CHAIN = { ...HALO_PENDANT_CHAIN, metalFor: { "925 Sterling Silver": "14k White Gold" } };

// Pink teardrop necklace: priced by metal and centre-diamond carat; 14K gold is $100 over silver
// at every size. Sold with its chain (in the same metal), 16, 18 or 20 in. Raised $200 on 2026-11-13
// when the chain was included.
const TEARDROP_SILVER_PRICES: Record<string, number> = { "1 ct": 899, "1.5 ct": 999, "2 ct": 1099, "3 ct": 1299 };
const TEARDROP_CARATS = Object.keys(TEARDROP_SILVER_PRICES);
const TEARDROP_PRICES: Record<string, Record<string, number>> = {
  "925 Sterling Silver": TEARDROP_SILVER_PRICES,
  "14k Yellow Gold": Object.fromEntries(TEARDROP_CARATS.map((c) => [c, TEARDROP_SILVER_PRICES[c] + 100])),
};

// Solitaire pendants (sold without a chain): the centre diamond is chosen by carat; the 14K gold
// chain is the same optional add-on as the halo pendants and is never sold on its own.
// 0.5 ct $539, 1.0 ct $599, then +$100 per half carat (0.3 ct dropped on 2026-11-13).
const SOLITAIRE_PENDANT_CARAT_PRICES: Record<string, number> = {
  "Approx. 0.5 ct": 539,
  "Approx. 1.0 ct": 599,
  "Approx. 1.5 ct": 699,
  "Approx. 2.0 ct": 799,
  "Approx. 2.5 ct": 899,
};
const SOLITAIRE_PENDANT_CARATS = Object.keys(SOLITAIRE_PENDANT_CARAT_PRICES);
const solitairePendantDetails = (cut: string) => [
  "Pendant only, crafted in 14K gold — chain not included",
  `${cut} lab-grown diamond centre stone, approx. 0.5 ct to 2.5 ct`,
  "Optional 14K gold chain (16, 18 or 20 in) for $239, available only with the pendant",
];

// Necklace image set: 01-main (collection grid; 01-main-page is the same shot on the page
// colour for the product page), 02-detail close-up, 05-on-body.
const necklaceImages = (slug: string): GalleryImage[] => [
  { src: `/images/catalog/${slug}/01-main.webp`, kind: "sku" },
  { src: `/images/catalog/${slug}/01-main-page.webp`, kind: "detail" },
  { src: `/images/catalog/${slug}/02-detail.webp`, kind: "detail" },
  { src: `/images/catalog/${slug}/05-on-body.webp`, kind: "on-body" },
];
const necklaceMetalImages = (slug: string): Record<string, GalleryImage[]> =>
  Object.fromEntries(
    (["yellow-gold", "rose-gold"] as const).map((tone) => [
      tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
      [
        { src: `/images/catalog/${slug}/01-main-page-${tone}.webp`, kind: "detail" },
        { src: `/images/catalog/${slug}/02-detail-${tone}.webp`, kind: "detail" },
        { src: `/images/catalog/${slug}/05-on-body-${tone}.webp`, kind: "on-body" },
      ] as GalleryImage[],
    ]),
  );
// Earring image set: 01-main (the pair, collection grid; 01-main-page is the same shot on the
// page colour) and 05-on-ear. Rose gold originals; yellow gold and a shared white-metal set.
// `v` versions the product-page shot (e.g. "-v2" after it was rescaled) so browsers don't keep the cached file.
const earringImages = (slug: string, v = ""): GalleryImage[] => [
  { src: `/images/catalog/${slug}/01-main.webp`, kind: "sku" },
  { src: `/images/catalog/${slug}/01-main-page${v}.webp`, kind: "detail" },
  { src: `/images/catalog/${slug}/05-on-ear.webp`, kind: "on-body" },
];
// Angel wing earrings use the new on-ear photos (05-on-ear-v3: cream wall, coloured cami, no face).
const onEarV3 = (images: GalleryImage[]): GalleryImage[] =>
  images.map((i) => (i.kind === "on-body" ? { ...i, src: i.src.replace("05-on-ear.webp", "05-on-ear-v3.webp") } : i));
// For earrings photographed in white metal (platinum / white gold use the default images):
// yellow gold and rose gold each have their own set.
const whiteEarringMetalImages = (slug: string, v = ""): Record<string, GalleryImage[]> => {
  const set = (tone: string): GalleryImage[] => [
    { src: `/images/catalog/${slug}/01-main-page-${tone}${v}.webp`, kind: "detail" },
    { src: `/images/catalog/${slug}/05-on-ear-${tone}.webp`, kind: "on-body" },
  ];
  return { "14k Yellow Gold": set("yellow-gold"), "14k Rose Gold": set("rose-gold") };
};
// Halo stud earrings (round, oval, emerald, pear, heart, yellow pear, yellow heart — user,
// 2026-11-08): priced per pair by the carat of each stud, in 14K or 18K gold (sterling silver dropped
// 2026-11-13). 0.5 ct each is $1,199 in 14K and $1,399 in 18K (raised $100 on 2026-11-13 and again
// on 2026-11-27); 1.0 ct each is $1,299 / $1,499, and every further 0.5 ct each adds $200. 18K is 14K + $200.
// 15% off during the limited-time sale instead of the sitewide 10%.
const HALO_STUD_CARATS = ["Approx. 0.5 ct each", "Approx. 1.0 ct each", "Approx. 1.5 ct each", "Approx. 2.0 ct each", "Approx. 2.5 ct each"]; // [Largest size offered — to be confirmed]
const HALO_STUD_METALS = [
  "14k White Gold", "14k Yellow Gold", "14k Rose Gold",
  "18k White Gold", "18k Yellow Gold", "18k Rose Gold",
];
// Stud price table from a 14K and an 18K base: 0.5 ct each (i = 0) is $100 above the base,
// then $200 steps from 1.0 ct each.
const studPrices = (base14: number, base18: number): Record<string, Record<string, number>> =>
  Object.fromEntries(
    HALO_STUD_METALS.map((m) => {
      const base = m.startsWith("18k") ? base18 : base14;
      return [m, Object.fromEntries(HALO_STUD_CARATS.map((c, i) => [c, base + 200 * i + (i === 0 ? 100 : 0)]))];
    }),
  );
// 0.5 ct each is $1,199 in 14K and $1,399 in 18K; 1.0 ct each $1,299 / $1,499 (bases 1099 / 1299).
const HALO_STUD_PRICES = studPrices(1099, 1299);
// Solitaire studs (096 pear, 097 oval, 098 round) come in white and yellow gold only, from 1.0 ct
// each (no 0.5 ct option). 1.0 ct each is $1,099 in 14K and $1,299 in 18K (was 1,199 / 1,399 from
// 2026-11-27, lowered $100 on 2026-12-06), then $200 per further 0.5 ct each. On sale at a fixed
// $300 off instead of a percentage, so 14K 1.0 ct sells at exactly $799 (user, 2026-12-06).
const SOLITAIRE_STUD_METALS = HALO_STUD_METALS.filter((m) => !m.includes("Rose"));
const SOLITAIRE_STUD_CARATS = HALO_STUD_CARATS.slice(1);
const SOLITAIRE_STUD_PRICES = Object.fromEntries(
  SOLITAIRE_STUD_METALS.map((m) => [
    m,
    Object.fromEntries(SOLITAIRE_STUD_CARATS.map((c) => [c, studPrices(899, 1099)[m][c]])),
  ]),
);
const SOLITAIRE_STUD_SALE_USD_OFF = 300; // $1,099 → $799 (user, 2026-12-06)
// Oval diamond drop huggie earrings (099): white and yellow gold, from 1.0 ct each. 1.0 ct each is
// $1,199 in 14K and $1,399 in 18K, then $200 per further 0.5 ct each (user, 2026-12-01).
const HUGGIE_DROP_PRICES = Object.fromEntries(
  SOLITAIRE_STUD_METALS.map((m) => [
    m,
    Object.fromEntries(SOLITAIRE_STUD_CARATS.map((c) => [c, studPrices(999, 1199)[m][c]])),
  ]),
);
const HALO_STUD_OPTIONS = {
  price: HALO_STUD_PRICES["14k White Gold"][HALO_STUD_CARATS[0]], // lowest option (14K, 0.5 ct each)
  metals: HALO_STUD_METALS,
  defaultMetal: "14k White Gold",
  carats: HALO_STUD_CARATS,
  caratLabel: "Carat Weight",
  metalCaratPrices: HALO_STUD_PRICES,
  salePercentOff: 25, // 25% off during the limited-time sale (user, 2026-11-26)
};
// 18K white gold uses the white images; 18K yellow / rose use the 14K sets.
const haloStudMetalImages = (slug: string, v = ""): Record<string, GalleryImage[]> => {
  const set = whiteEarringMetalImages(slug, v);
  return { ...set, "18k Yellow Gold": set["14k Yellow Gold"], "18k Rose Gold": set["14k Rose Gold"] };
};
const haloStudDetails = (shape: string) => [
  `${shape} lab-grown diamond centre stones, each framed by a halo of round lab-grown diamonds`,
  "Sold as a pair",
  "Centre stones from approx. 0.5 ct to 2.5 ct each",
  "Made in 14K or 18K gold",
];

// Angel wing pieces (necklaces, bracelets, earrings) come in 14K gold only (silver dropped on
// 2026-11-13): pink pieces in rose gold, yellow pieces in yellow gold, blue pieces in white gold; the
// pink and yellow necklaces add 14K white gold. Each has a 2 ct or 3 ct centre pear.
const WING_CARATS = ["2 ct", "3 ct"];
// Necklaces also come in 14K white gold (white-metal photos).
const wingWhiteMetalImages = (slug: string): Record<string, GalleryImage[]> => {
  const white: GalleryImage[] = [
    { src: `/images/catalog/${slug}/01-main-page-white.webp`, kind: "detail" },
    { src: `/images/catalog/${slug}/02-detail-white.webp`, kind: "detail" },
    { src: `/images/catalog/${slug}/05-on-body-v2-white.webp`, kind: "on-body" },
  ];
  return { "14k White Gold": white };
};
const wingDetails = (color: string) => [
  `Center stone: 2 ct or 3 ct pear-shaped ${color} lab-grown diamond`,
  "Angel wings pavé-set with white lab-grown diamonds",
  "Chain length: 16, 18 or 20 in",
];
// Price per metal for the 2 ct pear; 3 ct is $200 more.
const wingCaratPrices = (metalPrices: Record<string, number>): Record<string, Record<string, number>> =>
  Object.fromEntries(Object.entries(metalPrices).map(([m, p]) => [m, { "2 ct": p, "3 ct": p + 200 }]));
// Angel wing necklaces use the second round of on-body photos (05-on-body-v2…).
const onBodyV2 = (images: GalleryImage[]): GalleryImage[] =>
  images.map((i) => (i.kind === "on-body" ? { ...i, src: i.src.replace("05-on-body", "05-on-body-v2") } : i));

// One shared on-body photo for every metal (gold variants change only the main shot).
const sharedOnBody = (images: GalleryImage[], src: string): GalleryImage[] =>
  images.map((i) => (i.kind === "on-body" ? { ...i, src } : i));
const sharedOnBodyMetals = (sets: Record<string, GalleryImage[]>, src: string): Record<string, GalleryImage[]> =>
  Object.fromEntries(Object.entries(sets).map(([metal, images]) => [metal, sharedOnBody(images, src)]));

// Emerald-cut three-stone necklaces (054 yellow, 055 blue): 1.5 ct colored emerald-cut centre
// between a 1 ct white pear and a 1 ct white round; white gold, 14K or 18K.
const THREE_STONE_NECKLACE_PRICES = { "14k White Gold": 1499, "18k White Gold": 1699 };
const threeStoneNecklaceStone = (color: string) =>
  `A ${color} emerald-cut lab-grown diamond of approx. 1.5 ct, set on a diagonal between a white pear diamond and a white round diamond of approx. 1 ct each, on a cable chain.`;
const threeStoneNecklaceDetails = (color: string) => [
  `Centre stone: ${color} emerald-cut lab-grown diamond, approx. 1.5 ct`,
  "Side stones: one white pear and one white round lab-grown diamond, approx. 1 ct each",
  "Claw settings, cable chain",
  "14K or 18K white gold",
  "Price may vary slightly with the current gold price",
];

// Classic moissanite tennis necklace (user, 2026-12-10): priced by strand width, 20% off during the sale.
// The sale prices must land exactly on $399 / $479 / $598 / $769 (2 / 3 / 4 / 5 mm), so the list prices
// are chosen so floor(list × 0.8) gives those figures. Lengths 45 / 50 / 55 cm: each extra 5 cm adds 5%.
const MOISSANITE_TENNIS_WIDTHS = ["2 mm", "3 mm", "4 mm", "5 mm"];
const MOISSANITE_TENNIS_PRICES: Record<string, number> = { "2 mm": 499, "3 mm": 599, "4 mm": 748, "5 mm": 962 };
const MOISSANITE_TENNIS_LENGTHS = ["45 cm", "50 cm", "55 cm"];
const MOISSANITE_TENNIS_LENGTH_SURCHARGES = Object.fromEntries(
  MOISSANITE_TENNIS_WIDTHS.map((w) => [
    w,
    Object.fromEntries(MOISSANITE_TENNIS_LENGTHS.map((l, step) => [l, Math.round(MOISSANITE_TENNIS_PRICES[w] * 0.05) * step])),
  ]),
);

const catalogItems: CatalogItem[] = [
  {
    // PRODUCT 01
    slug: "oval-three-stone-diamond-ring",
    name: "Oval Three-Stone Diamond Ring",
    price: THREE_STONE_RING_PRICES["14k White Gold"]["1ct"], // lowest option (14K, 1 ct) — shown as "From $1,279"
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Oval",
    stone: "An oval lab-grown diamond from 1 ct between two pear-shaped lab-grown side diamonds of approx. 0.40 ct each, on a plain polished band.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    metalCaratPrices: THREE_STONE_RING_PRICES,
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF, // a fixed $380 off, so 14K 1 ct sells at exactly $899 (user, 2026-12-06)
    images: [
      { src: "/images/catalog/oval-three-stone-diamond-ring/01-sku-v7.webp", kind: "sku" },
      { src: "/images/catalog/oval-three-stone-diamond-ring/02-three-quarter-v3.webp", kind: "detail" },
      { src: "/images/catalog/oval-three-stone-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/oval-three-stone-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    metalImages: with18k(ringMetalImages("oval-three-stone-diamond-ring")),
    details: threeStoneRingDetails("Oval", "pear-shaped lab-grown side diamonds, approx. 0.40 ct each"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 1,
    addedRank: 2,
  },
  {
    // PRODUCT 02
    slug: "yellow-oval-halo-diamond-ring",
    name: "Yellow Oval Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Oval",
    stone: "Yellow oval diamond with a white diamond halo and diamond band. Lab-grown, center stone from 1 ct (fancy yellow, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/yellow-oval-halo-diamond-ring/01-sku-v8.webp", kind: "sku" },
      { src: "/images/catalog/yellow-oval-halo-diamond-ring/02-three-quarter-v5.webp", kind: "detail" },
      { src: "/images/catalog/yellow-oval-halo-diamond-ring/03-profile-v5.webp", kind: "detail" },
      { src: "/images/catalog/yellow-oval-halo-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    // Yellow stone re-toned to match the other yellow diamonds (-v5 files).
    metalImages: with18k(
      Object.fromEntries(
        (["yellow-gold", "rose-gold"] as const).map((tone) => [
          tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
          [
            { src: `/images/catalog/yellow-oval-halo-diamond-ring/02-three-quarter-${tone}-v5.webp`, kind: "detail" },
            { src: `/images/catalog/yellow-oval-halo-diamond-ring/03-profile-${tone}-v5.webp`, kind: "detail" },
            { src: `/images/catalog/yellow-oval-halo-diamond-ring/05-on-hand-${tone}-v5.webp`, kind: "on-body" },
          ] as GalleryImage[],
        ]),
      )),
    details: haloRingDetails("Oval", "fancy yellow"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    rank: 2,
    addedRank: 1,
  },
  {
    // PRODUCT 03
    slug: "oval-solitaire-diamond-ring",
    name: "Oval Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Oval",
    // The one solitaire ring card in the grids: a yellow gold 4 ct oval (user, 2026-12-10; was the radiant).
    shapeLead: true,
    stone: "Oval diamond solitaire in four claws. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k Yellow Gold", // matches the yellow gold grid SKU, so the page opens on yellow gold
    sizes: RING_SIZES,
    carats: CARATS,
    images: OVAL_SOLITAIRE_IMAGES,
    metalImages: OVAL_SOLITAIRE_METAL_IMAGES,
    // Sold with a lab-grown diamond (the piece itself) or a moissanite centre stone (user, 2026-12-11).
    stoneOptions: [{ name: "Lab-Grown Diamond", overrides: {} }, OVAL_MOISSANITE_OPTION],
    details: solitaireRingDetails("Oval"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 3,
    addedRank: 0,
  },
  {
    // PRODUCT 04
    slug: "oval-pave-diamond-ring",
    name: "Oval Pavé Diamond Ring",
    price: PAVE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,099"
    type: "Rings",
    ringStyle: "Pavé",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shape: "Oval",
    stone: "Oval diamond in four claws on a band of graduated diamonds. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct pavé side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: PAVE_RING_PRICES,
    salePercentOff: PAVE_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/oval-pave-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/oval-pave-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/oval-pave-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/oval-pave-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("oval-pave-diamond-ring"),
    details: paveRingDetails("Oval"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone (D, VVS2) and approx. 0.40 ct pavé side stones"],
    rank: 4,
    addedRank: -1,
  },
  {
    // PRODUCT 05
    slug: "round-solitaire-diamond-ring",
    name: "Round Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Round",
    stone: "Round diamond solitaire in four claws. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/round-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/round-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/round-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/round-solitaire-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
      ringVideo("round-solitaire-diamond-ring", "", { x: 0.6, y: 0.56 }), // real video of the ring (white metal)
    ],
    metalImages: withMetalVideo(solitaireRingMetalImages("round-solitaire-diamond-ring"), ["14k Yellow Gold", "18k Yellow Gold"], ringVideo("round-solitaire-diamond-ring", "-yellow-gold", { x: 0.6, y: 0.44 })),
    details: solitaireRingDetails("Round"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 5,
    addedRank: -2,
  },

  {
    // PRODUCT 07
    slug: "round-halo-diamond-ring",
    name: "Yellow Round Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Round",
    stone: "Yellow round diamond in six claws with a white diamond halo, on a band set with diamonds. Lab-grown, center stone from 1 ct (fancy yellow, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/round-halo-diamond-ring/01-sku-v3.webp", kind: "sku" },
      { src: "/images/catalog/round-halo-diamond-ring/02-three-quarter-v3.webp", kind: "detail" },
      { src: "/images/catalog/round-halo-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/round-halo-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
      ringVideo("round-halo-diamond-ring", "", { x: 0.54, y: 0.54 }), // real video of the ring (white metal)
    ],
    metalImages: with18k(ringMetalImages("round-halo-diamond-ring", "-v3")),
    details: haloRingDetails("Round", "fancy yellow"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    rank: 7,
    addedRank: -4,
  },
  {
    // PRODUCT 08
    slug: "round-pave-diamond-ring",
    name: "Round Pavé Diamond Ring",
    price: PAVE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,099"
    type: "Rings",
    ringStyle: "Pavé",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shape: "Round",
    stone: "Round diamond in four claws on a band set with a row of diamonds. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct pavé side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: PAVE_RING_PRICES,
    salePercentOff: PAVE_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/round-pave-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/round-pave-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/round-pave-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/round-pave-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("round-pave-diamond-ring"),
    details: paveRingDetails("Round"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone (D, VVS2) and approx. 0.40 ct pavé side stones"],
    rank: 8,
    addedRank: -5,
  },
  {
    // PRODUCT 09
    slug: "yellow-emerald-halo-diamond-ring",
    name: "Yellow Emerald-Cut Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Emerald",
    stone: "Yellow emerald-cut diamond in four claws with a white diamond halo, on a fully pavé-set diamond band. Lab-grown, center stone from 1 ct (fancy yellow, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/yellow-emerald-halo-diamond-ring/01-sku-v2.webp", kind: "sku" },
      { src: "/images/catalog/yellow-emerald-halo-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/yellow-emerald-halo-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/yellow-emerald-halo-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    metalImages: with18k(ringMetalImages("yellow-emerald-halo-diamond-ring")),
    details: haloRingDetails("Emerald-cut", "fancy yellow"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    rank: 9,
    addedRank: -6,
  },
  {
    // PRODUCT 10
    slug: "emerald-solitaire-diamond-ring",
    name: "Emerald-Cut Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Emerald",
    stone: "Emerald-cut diamond solitaire in four claws. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/emerald-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/emerald-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/emerald-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/emerald-solitaire-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
      ringVideo("emerald-solitaire-diamond-ring", "", { x: 0.47, y: 0.55 }), // real video of the ring (white metal)
    ],
    metalImages: solitaireRingMetalImages("emerald-solitaire-diamond-ring"),
    details: solitaireRingDetails("Emerald-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 10,
    addedRank: -7,
  },
  {
    // PRODUCT 11
    slug: "emerald-bezel-diamond-ring",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Emerald-Cut Bezel Diamond Ring",
    price: BEZEL_RING_PRICES["14k Yellow Gold"]["1ct"], // lowest option — shown as "From $899"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Emerald",
    stone: "Emerald-cut diamond in a fully enclosed bezel on a slim plain band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: BEZEL_RING_PRICES,
    defaultMetal: "14k Yellow Gold", // main SKU photo is yellow gold; the detail views below are the white-metal set
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/emerald-bezel-diamond-ring/01-sku-v2.webp", kind: "sku" },
      { src: "/images/catalog/emerald-bezel-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/emerald-bezel-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/emerald-bezel-diamond-ring/05-on-hand.webp", kind: "on-body" },
    ],
    // Yellow gold (the default) has the new on-hand photo; 18K yellow shares it.
    metalImages: (() => {
      const sets = with18k(ringMetalImages("emerald-bezel-diamond-ring"));
      const yellow = sharedOnBody(sets["14k Yellow Gold"], "/images/catalog/emerald-bezel-diamond-ring/05-on-hand-yellow-gold-v2.webp");
      return { ...sets, "14k Yellow Gold": yellow, "18k Yellow Gold": yellow };
    })(),
    details: solitaireRingDetails("Emerald-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 11,
    addedRank: -8,
  },
  {
    // PRODUCT 12
    slug: "emerald-split-pave-diamond-ring",
    name: "Emerald-Cut Split Pavé Diamond Ring",
    price: PAVE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,099"
    type: "Rings",
    ringStyle: "Pavé",
    band: "Split Shank",
    collections: ["engagement-bridal"],
    shape: "Emerald",
    stone: "Emerald-cut diamond in four claws with a hidden diamond halo, on a split pavé band. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct pavé side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: PAVE_RING_PRICES,
    salePercentOff: PAVE_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/emerald-split-pave-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/emerald-split-pave-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/emerald-split-pave-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/emerald-split-pave-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: with18k(ringMetalImages("emerald-split-pave-diamond-ring")),
    details: paveRingDetails("Emerald-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone (D, VVS2) and approx. 0.40 ct pavé side stones"],
    rank: 12,
    addedRank: -9,
  },
  {
    // PRODUCT 13
    slug: "yellow-pear-halo-diamond-ring",
    name: "Yellow Pear Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Pear",
    shapeLead: true, // the one halo ring card in the grids (on the Rings page's first screen, user 2026-11-11)
    stone: "Yellow pear-shaped diamond in yellow gold claws with a white diamond halo, on a diamond-set band. Lab-grown, center stone from 1 ct (fancy yellow, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/yellow-pear-halo-diamond-ring/01-sku.webp", kind: "sku" },
      // 02 re-made (-v2): the old three-quarter had the pear lying along the band and oversized halo stones
      { src: "/images/catalog/yellow-pear-halo-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      { src: "/images/catalog/yellow-pear-halo-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/yellow-pear-halo-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: with18k(ringMetalImages("yellow-pear-halo-diamond-ring", "-v2")),
    details: haloRingDetails("Pear", "fancy yellow"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    rank: 13,
    addedRank: -10,
  },
  {
    // PRODUCT 14
    slug: "pear-three-stone-diamond-ring",
    name: "Pear Three-Stone Diamond Ring",
    price: THREE_STONE_RING_PRICES["14k White Gold"]["1ct"], // lowest option (14K, 1 ct) — shown as "From $1,279"
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Pear",
    stone: "A pear-shaped lab-grown diamond from 1 ct between two pear-shaped lab-grown side diamonds, on a plain polished band. [Side stone weight — to be provided]",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    metalCaratPrices: THREE_STONE_RING_PRICES,
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF, // a fixed $380 off, so 14K 1 ct sells at exactly $899 (user, 2026-12-06)
    images: [
      { src: "/images/catalog/pear-three-stone-diamond-ring/01-sku-v2.webp", kind: "sku" },
      { src: "/images/catalog/pear-three-stone-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/pear-three-stone-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/pear-three-stone-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
      ringVideo("pear-three-stone-diamond-ring", "", { x: 0.53, y: 0.58 }), // real video of the ring (white metal)
    ],
    metalImages: with18k(ringMetalImages("pear-three-stone-diamond-ring")),
    details: threeStoneRingDetails("Pear", "pear-shaped lab-grown side diamonds [weight — to be provided]"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 14,
    addedRank: -11,
  },
  {
    // PRODUCT 15
    slug: "pear-split-pave-diamond-ring",
    name: "Pear Split Pavé Diamond Ring",
    price: PAVE_RING_PRICES["14k White Gold"]["1ct"], // pavé-ring pricing — shown as "From $1,099"
    type: "Rings",
    ringStyle: "Pavé",
    band: "Split Shank",
    collections: ["engagement-bridal"],
    shape: "Pear",
    stone: "Pear-shaped diamond in three claws on a split band set with pavé diamonds. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct pavé side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: PAVE_RING_PRICES,
    salePercentOff: PAVE_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/pear-split-pave-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/pear-split-pave-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      { src: "/images/catalog/pear-split-pave-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/pear-split-pave-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: with18k(ringMetalImages("pear-split-pave-diamond-ring", "-v2")),
    details: paveRingDetails("Pear"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone (D, VVS2) and approx. 0.40 ct pavé side stones"],
    rank: 15,
    addedRank: -12,
  },
  {
    // PRODUCT 16
    slug: "pear-solitaire-diamond-ring",
    name: "Pear Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Pear",
    stone: "Pear diamond solitaire in three claws on a tapered band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/pear-solitaire-diamond-ring/01-sku-v2.webp", kind: "sku" },
      { src: "/images/catalog/pear-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/pear-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/pear-solitaire-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("pear-solitaire-diamond-ring"),
    details: solitaireRingDetails("Pear"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 16,
    addedRank: -13,
  },
  {
    // PRODUCT 17 — first bracelet. Bracelets have three images: main, worn by a woman, worn by a man.
    // Since 2026-12-11 it is the "Classic Tennis Bracelet", sold with lab-grown diamonds (the piece itself,
    // in gold) or moissanite (CLASSIC_TENNIS_MOISSANITE_OPTION, in silver) chosen under Stone on the product
    // page; the name deliberately names neither stone (user). The eyebrow and stone line say which is chosen.
    slug: "round-diamond-tennis-bracelet",
    name: "Classic Tennis Bracelet",
    type: "Bracelets",
    stone: tennisStone("round lab-grown diamonds, each in a four-prong setting"),
    stoneGroup: "Diamond",
    ...TENNIS_OPTIONS,
    stoneOptions: [{ name: "Lab-Grown Diamond", overrides: {} }, CLASSIC_TENNIS_MOISSANITE_OPTION],
    images: [
      { src: "/images/catalog/round-diamond-tennis-bracelet/01-sku.webp", kind: "sku" },
      // the main image also opens the product page gallery (no separate studio views)
      { src: "/images/catalog/round-diamond-tennis-bracelet/01-sku.webp", kind: "detail" },
      ...TENNIS_ROUND_ON_BODY,
    ],
    // same recoloured images for 14K and 18K of each gold colour
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).flatMap((tone) => ["14k", "18k"].map((k) => [k, tone] as const)).map(([k, tone]) => [
        `${k} ${tone === "yellow-gold" ? "Yellow Gold" : "Rose Gold"}`,
        [
          { src: `/images/catalog/round-diamond-tennis-bracelet/01-sku-${tone}.webp`, kind: "detail" },
          ...TENNIS_ROUND_ON_BODY,
        ] as GalleryImage[],
      ]),
    ),
    details: tennisDetails(["Round lab-grown diamonds, each in a four-prong setting"]),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 17,
    addedRank: -14,
  },
  {
    // PRODUCT 18
    slug: "pear-diamond-line-bracelet",
    name: "Pear Diamond Line Bracelet",
    type: "Bracelets",
    stone: tennisStone("pear-shaped lab-grown diamonds, each in a three-prong setting"),
    stoneGroup: "Diamond",
    ...TENNIS_OPTIONS,
    images: [
      { src: "/images/catalog/pear-diamond-line-bracelet/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/pear-diamond-line-bracelet/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/pear-diamond-line-bracelet/05-on-body-women-v4.webp", kind: "on-body" },
      { src: "/images/catalog/pear-diamond-line-bracelet/06-on-body-men-v2.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).flatMap((tone) => ["14k", "18k"].map((k) => [k, tone] as const)).map(([k, tone]) => [
        `${k} ${tone === "yellow-gold" ? "Yellow Gold" : "Rose Gold"}`,
        [
          { src: `/images/catalog/pear-diamond-line-bracelet/01-sku-${tone}.webp`, kind: "detail" },
          { src: `/images/catalog/pear-diamond-line-bracelet/05-on-body-women-${tone}-v2.webp`, kind: "on-body" },
          { src: `/images/catalog/pear-diamond-line-bracelet/06-on-body-men-${tone}-v2.webp`, kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: tennisDetails(["Pear-shaped lab-grown diamonds, each in a three-prong setting"]),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 18,
    addedRank: -15,
  },
  {
    // PRODUCT 19 — first necklace. Necklaces have three images: main, detail, worn.
    slug: "emerald-solitaire-diamond-necklace",
    name: "Emerald-Cut Solitaire Diamond Necklace",
    price: SOLITAIRE_PENDANT_CARAT_PRICES["Approx. 0.5 ct"], // lowest carat option — shown as "From $539"
    type: "Necklaces",
    shapeGroup: "solitaire-diamond-necklace",
    shape: "Emerald",
    stone: "Emerald-cut lab-grown diamond in four claws, crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: SOLITAIRE_PENDANT_CARATS,
    caratPrices: SOLITAIRE_PENDANT_CARAT_PRICES,
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    images: [
      { src: "/images/catalog/emerald-solitaire-diamond-necklace/01-main.webp", kind: "sku" },
      // the main image also opens the product page gallery (copy on the page colour)
      { src: "/images/catalog/emerald-solitaire-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/emerald-solitaire-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/emerald-solitaire-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/emerald-solitaire-diamond-necklace/01-main-page-${tone}.webp`, kind: "detail" },
          { src: `/images/catalog/emerald-solitaire-diamond-necklace/02-detail-${tone}.webp`, kind: "detail" },
          { src: `/images/catalog/emerald-solitaire-diamond-necklace/05-on-body-${tone}-v2.webp`, kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: solitairePendantDetails("Emerald-cut"),
    materials: ["14K gold", "Lab-grown diamond"],
    rank: 19,
    addedRank: -16,
  },
  {
    // PRODUCT 20 — same pendant as 019, round stone
    slug: "round-solitaire-diamond-necklace",
    name: "Round Solitaire Diamond Necklace",
    price: SOLITAIRE_PENDANT_CARAT_PRICES["Approx. 0.5 ct"], // lowest carat option — shown as "From $539"
    type: "Necklaces",
    shapeLead: true, // grid card for the solitaire pendants (user, 2026-12-10); other shapes via the Shape picker
    shapeGroup: "solitaire-diamond-necklace",
    shape: "Round",
    stone: "Round brilliant lab-grown diamond in four claws, crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: SOLITAIRE_PENDANT_CARATS,
    caratPrices: SOLITAIRE_PENDANT_CARAT_PRICES,
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    // on-body re-shot (-v2): winter Y2K snapshot
    images: [
      { src: "/images/catalog/round-solitaire-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/round-solitaire-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/round-solitaire-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/round-solitaire-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/round-solitaire-diamond-necklace/01-main-page-${tone}.webp`, kind: "detail" },
          { src: `/images/catalog/round-solitaire-diamond-necklace/02-detail-${tone}.webp`, kind: "detail" },
          { src: `/images/catalog/round-solitaire-diamond-necklace/05-on-body-${tone}-v2.webp`, kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: solitairePendantDetails("Round brilliant"),
    materials: ["14K gold", "Lab-grown diamond"],
    rank: 20,
    addedRank: -17,
  },
  {
    // PRODUCT 21 — same pendant as 019, oval stone
    slug: "oval-solitaire-diamond-necklace",
    name: "Oval Solitaire Diamond Necklace",
    price: SOLITAIRE_PENDANT_CARAT_PRICES["Approx. 0.5 ct"], // lowest carat option — shown as "From $539"
    type: "Necklaces",
    shapeGroup: "solitaire-diamond-necklace",
    shape: "Oval",
    stone: "Oval lab-grown diamond in four claws, crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: SOLITAIRE_PENDANT_CARATS,
    caratPrices: SOLITAIRE_PENDANT_CARAT_PRICES,
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    images: necklaceImages("oval-solitaire-diamond-necklace").map((i) =>
      i.kind === "on-body" ? { ...i, src: "/images/catalog/oval-solitaire-diamond-necklace/05-on-body-v2.webp" } : i,
    ), // white-background on-body shot (2026-11-13)
    metalImages: necklaceMetalImages("oval-solitaire-diamond-necklace"),
    details: solitairePendantDetails("Oval"),
    materials: ["14K gold", "Lab-grown diamond"],
    rank: 21,
    addedRank: -18,
  },
  {
    // PRODUCT 22 — same pendant as 019, pear stone. Shown as the yellow gold SKU since 2026-12-10
    // (grid shot and product page open on 14K yellow gold; white and rose gold stay available).
    slug: "pear-solitaire-diamond-necklace",
    name: "Pear-Shaped Solitaire Diamond Necklace",
    price: SOLITAIRE_PENDANT_CARAT_PRICES["Approx. 0.5 ct"], // lowest carat option — shown as "From $539"
    type: "Necklaces",
    shapeLead: true, // second grid card for the solitaire pendants, in yellow gold (user, 2026-12-10)
    shapeGroup: "solitaire-diamond-necklace",
    shape: "Pear",
    stone: "Pear-shaped lab-grown diamond in three claws, crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k Yellow Gold", // main SKU photo is yellow gold; `images` below is the white-metal set
    carats: SOLITAIRE_PENDANT_CARATS,
    caratPrices: SOLITAIRE_PENDANT_CARAT_PRICES,
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    // Pear hangs point-up (user, 2026-12-10): the -v2 product shots are the flipped pendant, and the
    // on-body photo (05-on-body-v3, white background, point up) is shared by every metal.
    images: [
      { src: "/images/catalog/pear-solitaire-diamond-necklace/01-main-yellow-gold-v2.webp", kind: "sku" },
      { src: "/images/catalog/pear-solitaire-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/pear-solitaire-diamond-necklace/02-detail-v2.webp", kind: "detail" },
      { src: "/images/catalog/pear-solitaire-diamond-necklace/05-on-body-v3.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/pear-solitaire-diamond-necklace/01-main-page-${tone}-v2.webp`, kind: "detail" },
          { src: `/images/catalog/pear-solitaire-diamond-necklace/02-detail-${tone}-v2.webp`, kind: "detail" },
          { src: "/images/catalog/pear-solitaire-diamond-necklace/05-on-body-v3.webp", kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: solitairePendantDetails("Pear-shaped"),
    materials: ["14K gold", "Lab-grown diamond"],
    rank: 22,
    addedRank: -19,
  },
  {
    // PRODUCT 23 — same pendant as 019, heart stone (on-body v3: white background, user 2026-12-10)
    slug: "heart-solitaire-diamond-necklace",
    name: "Heart-Shaped Solitaire Diamond Necklace",
    price: SOLITAIRE_PENDANT_CARAT_PRICES["Approx. 0.5 ct"], // lowest carat option — shown as "From $539"
    type: "Necklaces",
    shapeGroup: "solitaire-diamond-necklace",
    shape: "Heart",
    stone: "Heart-shaped lab-grown diamond in three claws, crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: SOLITAIRE_PENDANT_CARATS,
    caratPrices: SOLITAIRE_PENDANT_CARAT_PRICES,
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    images: sharedOnBody(necklaceImages("heart-solitaire-diamond-necklace"), "/images/catalog/heart-solitaire-diamond-necklace/05-on-body-v3.webp"),
    metalImages: sharedOnBodyMetals(necklaceMetalImages("heart-solitaire-diamond-necklace"), "/images/catalog/heart-solitaire-diamond-necklace/05-on-body-v3.webp"),
    details: solitairePendantDetails("Heart-shaped"),
    materials: ["14K gold", "Lab-grown diamond"],
    rank: 23,
    addedRank: -20,
  },
  {
    // PRODUCT 24 — angel wings in pavé with a pink pear drop (024 and 025 share the design)
    slug: "pink-diamond-angel-wing-necklace",
    name: "Pink Diamond Angel Wing Necklace",
    price: 1699, // 14K gold, 2 ct — shown as "From $1,699" (silver dropped, +$200 on 2026-11-13)
    type: "Necklaces",
    shape: "Pear",
    stone: "Pavé-set angel wings in white lab-grown diamonds, with a 2 ct or 3 ct pink pear-shaped lab-grown diamond drop.",
    stoneGroup: "Diamond",
    metals: ["14k Rose Gold", "14k White Gold"], // 14K gold only (silver dropped 2026-11-13)
    defaultMetal: "14k Rose Gold",
    sizes: NECKLACE_LENGTHS,
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Rose Gold": 1699, "14k White Gold": 1699 }),
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    images: onBodyV2(necklaceImages("pink-diamond-angel-wing-necklace")),
    metalImages: wingWhiteMetalImages("pink-diamond-angel-wing-necklace"),
    details: wingDetails("pink"),
    materials: ["14K rose or white gold", "Lab-grown diamonds"],
    rank: 24,
    addedRank: -21,
  },
  {
    // PRODUCT 25 — angel wings in pavé with a canary yellow pear drop (024 and 025 share the design)
    slug: "yellow-diamond-angel-wing-necklace",
    name: "Yellow Diamond Angel Wing Necklace",
    price: 1699, // 14K gold, 2 ct — shown as "From $1,699" (silver dropped, +$200 on 2026-11-13)
    type: "Necklaces",
    shape: "Pear",
    stone: "Pavé-set angel wings in white lab-grown diamonds, with a 2 ct or 3 ct yellow pear-shaped lab-grown diamond drop.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold", "14k White Gold"], // 14K gold only (silver dropped 2026-11-13)
    // Main image is yellow gold.
    defaultMetal: "14k Yellow Gold",
    sizes: NECKLACE_LENGTHS,
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Yellow Gold": 1699, "14k White Gold": 1699 }),
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    images: [
      { src: "/images/catalog/yellow-diamond-angel-wing-necklace/01-main-yellow-gold.webp", kind: "sku" },
      { src: "/images/catalog/yellow-diamond-angel-wing-necklace/01-main-page-yellow-gold.webp", kind: "detail" },
      { src: "/images/catalog/yellow-diamond-angel-wing-necklace/02-detail-yellow-gold.webp", kind: "detail" },
      { src: "/images/catalog/yellow-diamond-angel-wing-necklace/05-on-body-v2-yellow-gold.webp", kind: "on-body" },
    ],
    metalImages: wingWhiteMetalImages("yellow-diamond-angel-wing-necklace"),
    details: wingDetails("yellow"),
    materials: ["14K yellow or white gold", "Lab-grown diamonds"],
    rank: 25,
    addedRank: -22,
  },
  {
    // PRODUCT 27 — designed by Wells Diamonds (no reference supplied)
    slug: "heart-diamond-tennis-bracelet",
    name: "Heart Diamond Tennis Bracelet",
    type: "Bracelets",
    stone: tennisStone("heart-shaped lab-grown diamonds, each in a three-prong setting"),
    stoneGroup: "Diamond",
    ...TENNIS_OPTIONS,
    images: [
      { src: "/images/catalog/heart-diamond-tennis-bracelet/01-sku-v2.webp", kind: "sku" },
      { src: "/images/catalog/heart-diamond-tennis-bracelet/01-sku-v2.webp", kind: "detail" },
      { src: "/images/catalog/heart-diamond-tennis-bracelet/05-on-body-women-v3.webp", kind: "on-body" },
      { src: "/images/catalog/heart-diamond-tennis-bracelet/06-on-body-men-v3.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).flatMap((tone) => ["14k", "18k"].map((k) => [k, tone] as const)).map(([k, tone]) => [
        `${k} ${tone === "yellow-gold" ? "Yellow Gold" : "Rose Gold"}`,
        [
          { src: `/images/catalog/heart-diamond-tennis-bracelet/01-sku-${tone}-v2.webp`, kind: "detail" },
          { src: `/images/catalog/heart-diamond-tennis-bracelet/05-on-body-women-${tone}-v3.webp`, kind: "on-body" },
          { src: `/images/catalog/heart-diamond-tennis-bracelet/06-on-body-men-${tone}-v3.webp`, kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: tennisDetails(["Heart-shaped lab-grown diamonds, each in a three-prong setting"]),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 27,
    addedRank: -24,
  },
  {
    // PRODUCT 28 — first earring. Earrings have two images: main (the pair) and worn on the ear.
    slug: "marquise-diamond-ear-climber",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Marquise Diamond Ear Climber",
    // Priced by total diamond weight (user, 2026-11-08): 4 ct is $1,399 in 14K and $1,599 in 18K
    // (18K is 14K + $200, 2026-11-13); each further 1 ct adds $200.
    price: 1399,
    type: "Earrings",
    shape: "Marquise",
    stone: "Six graduated marquise diamonds in a rising leaf-shaped line, each in a claw setting, with a slim bar that sits along the ear. Sold as a pair, in approx. 4, 5 or 6 ct total diamond weight. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    metals: ["14k White Gold", "18k White Gold"],
    defaultMetal: "14k White Gold",
    carats: ["4 ct (2 ct each)", "5 ct (2.5 ct each)", "6 ct (3 ct each)"],
    caratLabel: "Total Diamond Weight",
    metalCaratPrices: {
      "14k White Gold": { "4 ct (2 ct each)": 1399, "5 ct (2.5 ct each)": 1599, "6 ct (3 ct each)": 1799 },
      "18k White Gold": { "4 ct (2 ct each)": 1599, "5 ct (2.5 ct each)": 1799, "6 ct (3 ct each)": 1999 },
    },
    images: [
      { src: "/images/catalog/marquise-diamond-ear-climber/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-diamond-ear-climber/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/marquise-diamond-ear-climber/05-on-ear-v2.webp", kind: "on-body" },
    ],
    details: [
      "Six graduated marquise lab-grown diamonds per earring, each in a claw setting",
      "Total diamond weight approx. 4, 5 or 6 ct for the pair",
      "Made in 14K or 18K white gold, approx. 4.3 g of gold",
      "Sold as a pair",
    ],
    materials: ["14K or 18K white gold", "Lab-grown diamonds"],
    rank: 28,
    addedRank: -25,
  },
  {
    // PRODUCT 29 — angel wing stud earrings, pink pear drop (matches necklaces 024/025)
    slug: "pink-diamond-angel-wing-stud-earrings",
    name: "Pink Diamond Angel Wing Stud Earrings",
    price: 1499, // 14K gold, 2 ct — shown as "From $1,499" (silver dropped, +$100 on 2026-11-13)
    type: "Earrings",
    shape: "Pear",
    stone: "Pavé-set angel wings in white lab-grown diamonds with a round diamond at the centre and a 2 ct or 3 ct pink pear-shaped lab-grown diamond drop on each earring. The price is for a single earring; add two for a pair.",
    stoneGroup: "Diamond",
    metals: ["14k Rose Gold"], // 14K gold only (silver dropped 2026-11-13)
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Rose Gold": 1499 }),
    priceUnit: "single earring", // priced per earring, not per pair
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    defaultMetal: "14k Rose Gold",
    images: onEarV3(earringImages("pink-diamond-angel-wing-stud-earrings")),
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped pink lab-grown diamond on each earring",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Price is for a single earring (add 2 for a pair)",
    ],
    materials: ["14K rose gold", "Lab-grown diamonds"],
    rank: 29,
    addedRank: -26,
  },
  {
    // PRODUCT 30 — angel wing drop earrings, pink pear drop (matches necklaces 024/025)
    slug: "pink-diamond-angel-wing-drop-earrings",
    name: "Pink Diamond Angel Wing Drop Earrings",
    price: 1599, // 14K gold, 2 ct — shown as "From $1,599" (silver dropped 2026-11-13)
    type: "Earrings",
    shape: "Pear",
    stone: "A round lab-grown diamond stud and a bezel-set diamond on a fine chain, leading to pavé-set angel wings in white lab-grown diamonds with a 2 ct or 3 ct pink pear-shaped lab-grown diamond drop on each earring. The price is for a single earring; add two for a pair.",
    stoneGroup: "Diamond",
    metals: ["14k Rose Gold"], // 14K gold only (silver dropped 2026-11-13)
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Rose Gold": 1599 }),
    priceUnit: "single earring", // priced per earring, not per pair
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    defaultMetal: "14k Rose Gold",
    images: onEarV3(earringImages("pink-diamond-angel-wing-drop-earrings")),
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped pink lab-grown diamond on each earring",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Round diamond stud with a bezel-set diamond on a fine chain",
      "Price is for a single earring (add 2 for a pair)",
    ],
    materials: ["14K rose gold", "Lab-grown diamonds"],
    rank: 30,
    addedRank: -27,
  },
  {
    // PRODUCT 31 — angel wing stud earrings, canary yellow pear drop (matches necklaces 024/025)
    slug: "yellow-diamond-angel-wing-stud-earrings",
    name: "Yellow Diamond Angel Wing Stud Earrings",
    price: 1499, // 14K gold, 2 ct — shown as "From $1,499" (silver dropped, +$100 on 2026-11-13)
    type: "Earrings",
    shape: "Pear",
    stone: "Pavé-set angel wings in white lab-grown diamonds with a round diamond at the centre and a 2 ct or 3 ct yellow pear-shaped lab-grown diamond drop on each earring. The price is for a single earring; add two for a pair.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold"], // 14K gold only (silver dropped 2026-11-13)
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Yellow Gold": 1499 }),
    priceUnit: "single earring", // priced per earring, not per pair
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    defaultMetal: "14k Yellow Gold",
    images: [
      { src: "/images/catalog/yellow-diamond-angel-wing-stud-earrings/01-main-yellow-gold.webp", kind: "sku" },
      { src: "/images/catalog/yellow-diamond-angel-wing-stud-earrings/01-main-page-yellow-gold.webp", kind: "detail" },
      { src: "/images/catalog/yellow-diamond-angel-wing-stud-earrings/05-on-ear-v3.webp", kind: "on-body" },
    ],
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped yellow lab-grown diamond on each earring",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Price is for a single earring (add 2 for a pair)",
    ],
    materials: ["14K yellow gold", "Lab-grown diamonds"],
    rank: 31,
    addedRank: -28,
  },
  {
    // PRODUCT 32 — angel wing drop earrings, canary yellow pear drop (matches necklaces 024/025)
    slug: "yellow-diamond-angel-wing-drop-earrings",
    name: "Yellow Diamond Angel Wing Drop Earrings",
    price: 1599, // 14K gold, 2 ct — shown as "From $1,599" (silver dropped 2026-11-13)
    type: "Earrings",
    shape: "Pear",
    stone: "A round lab-grown diamond stud and a bezel-set diamond on a fine chain, leading to pavé-set angel wings in white lab-grown diamonds with a 2 ct or 3 ct yellow pear-shaped lab-grown diamond drop on each earring. The price is for a single earring; add two for a pair.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold"], // 14K gold only (silver dropped 2026-11-13)
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Yellow Gold": 1599 }),
    priceUnit: "single earring", // priced per earring, not per pair
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    defaultMetal: "14k Yellow Gold",
    images: [
      { src: "/images/catalog/yellow-diamond-angel-wing-drop-earrings/01-main-yellow-gold.webp", kind: "sku" },
      { src: "/images/catalog/yellow-diamond-angel-wing-drop-earrings/01-main-page-yellow-gold.webp", kind: "detail" },
      { src: "/images/catalog/yellow-diamond-angel-wing-drop-earrings/05-on-ear-v3.webp", kind: "on-body" },
    ],
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped yellow lab-grown diamond on each earring",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Round diamond stud with a bezel-set diamond on a fine chain",
      "Price is for a single earring (add 2 for a pair)",
    ],
    materials: ["14K yellow gold", "Lab-grown diamonds"],
    rank: 32,
    addedRank: -29,
  },
  {
    // PRODUCT 33 — halo stud earrings (emerald, oval, round, pear, heart: one family)
    slug: "emerald-halo-diamond-stud-earrings",
    name: "Emerald-Cut Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Emerald",
    stone: "Emerald-cut diamonds in four claws, each framed by a halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    shapeGroup: "halo-diamond-studs",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // on-ear photo re-shot on a pure white background (2026-11-11)
    images: earringImages("emerald-halo-diamond-stud-earrings", "-v2").map((i) =>
      i.kind === "on-body" ? { ...i, src: i.src.replace("05-on-ear.webp", "05-on-ear-v2.webp") } : i,
    ),
    metalImages: haloStudMetalImages("emerald-halo-diamond-stud-earrings", "-v2"),
    details: haloStudDetails("Emerald-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 33,
    addedRank: -30,
  },
  {
    // PRODUCT 34 — halo stud earrings (same family as the emerald-cut halo studs)
    slug: "oval-halo-diamond-stud-earrings",
    name: "Oval Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Oval",
    stone: "Oval diamonds in four claws, each framed by an oval halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    shapeGroup: "halo-diamond-studs",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    images: earringImages("oval-halo-diamond-stud-earrings", "-v2"),
    metalImages: haloStudMetalImages("oval-halo-diamond-stud-earrings", "-v2"),
    details: haloStudDetails("Oval"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 34,
    addedRank: -31,
  },
  {
    // PRODUCT 35 — halo stud earrings (same family as the emerald-cut halo studs)
    slug: "round-halo-diamond-stud-earrings",
    name: "Round Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Round",
    stone: "Round diamonds in four claws, each framed by a halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    shapeGroup: "halo-diamond-studs",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: sharedOnBody(earringImages("round-halo-diamond-stud-earrings", "-v2"), "/images/catalog/round-halo-diamond-stud-earrings/05-on-ear-new.webp"),
    metalImages: sharedOnBodyMetals(haloStudMetalImages("round-halo-diamond-stud-earrings", "-v2"), "/images/catalog/round-halo-diamond-stud-earrings/05-on-ear-new.webp"),
    details: haloStudDetails("Round"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 35,
    addedRank: -32,
  },
  {
    // PRODUCT 36 — halo stud earrings (same family as the emerald-cut halo studs)
    slug: "pear-halo-diamond-stud-earrings",
    name: "Pear Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Pear",
    stone: "Pear-shaped diamonds in claw settings, each framed by a teardrop halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    shapeGroup: "halo-diamond-studs",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: sharedOnBody(earringImages("pear-halo-diamond-stud-earrings", "-v2"), "/images/catalog/pear-halo-diamond-stud-earrings/05-on-ear-v2.webp"),
    metalImages: sharedOnBodyMetals(haloStudMetalImages("pear-halo-diamond-stud-earrings", "-v2"), "/images/catalog/pear-halo-diamond-stud-earrings/05-on-ear-v2.webp"),
    details: haloStudDetails("Pear-shaped"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 36,
    addedRank: -33,
  },
  {
    // PRODUCT 37 — halo stud earrings (same family as the emerald-cut halo studs)
    slug: "heart-halo-diamond-stud-earrings",
    name: "Heart Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Heart",
    stone: "Heart-shaped diamonds in three claws, each framed by a heart-shaped halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    shapeGroup: "halo-diamond-studs",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: sharedOnBody(earringImages("heart-halo-diamond-stud-earrings", "-v2"), "/images/catalog/heart-halo-diamond-stud-earrings/05-on-ear-v2.webp"),
    metalImages: sharedOnBodyMetals(haloStudMetalImages("heart-halo-diamond-stud-earrings", "-v2"), "/images/catalog/heart-halo-diamond-stud-earrings/05-on-ear-v2.webp"),
    details: haloStudDetails("Heart-shaped"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 37,
    addedRank: -34,
  },
  {
    // PRODUCT 84 — marquise shape of the halo stud earrings (2026-11-08); one image so far
    slug: "marquise-halo-diamond-stud-earrings",
    name: "Marquise Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Marquise",
    shapeGroup: "halo-diamond-studs",
    shapeLead: true, // the one halo stud card in the grids: marquise only (user, 2026-12-10)
    stone: "Marquise diamonds held at both points, each framed by a pointed marquise halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: [
      { src: "/images/catalog/marquise-halo-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/marquise-halo-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/marquise-halo-diamond-stud-earrings/05-on-ear-new.webp", kind: "on-body" },
    ],
    details: haloStudDetails("Marquise"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 84,
    addedRank: -82,
  },
  {
    // PRODUCT 85 — radiant shape of the halo stud earrings (2026-11-08); one image so far
    slug: "radiant-halo-diamond-stud-earrings",
    name: "Radiant-cut Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Radiant",
    shapeGroup: "halo-diamond-studs",
    stone: "Radiant-cut diamonds in four claws, each framed by a rectangular halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: [
      { src: "/images/catalog/radiant-halo-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/radiant-halo-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/radiant-halo-diamond-stud-earrings/05-on-ear-new.webp", kind: "on-body" },
    ],
    details: haloStudDetails("Radiant-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 85,
    addedRank: -83,
  },
  {
    // PRODUCT 86 — cushion shape of the halo stud earrings (2026-11-08); one image so far
    slug: "cushion-halo-diamond-stud-earrings",
    name: "Cushion-cut Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Cushion",
    shapeGroup: "halo-diamond-studs",
    stone: "Cushion-cut diamonds in four claws, each framed by a cushion-shaped halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: [
      { src: "/images/catalog/cushion-halo-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/cushion-halo-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/cushion-halo-diamond-stud-earrings/05-on-ear-new.webp", kind: "on-body" },
    ],
    details: haloStudDetails("Cushion-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 86,
    addedRank: -84,
  },
  {
    // PRODUCT 87 — asscher shape of the halo stud earrings (2026-11-08); one image so far
    slug: "asscher-halo-diamond-stud-earrings",
    name: "Asscher-cut Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Asscher",
    shapeGroup: "halo-diamond-studs",
    stone: "Asscher-cut diamonds in four claws, each framed by a square halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: [
      { src: "/images/catalog/asscher-halo-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/asscher-halo-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/asscher-halo-diamond-stud-earrings/05-on-ear-new.webp", kind: "on-body" },
    ],
    details: haloStudDetails("Asscher-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 87,
    addedRank: -85,
  },
  {
    // PRODUCT 88 — princess shape of the halo stud earrings (2026-11-08); one image so far
    slug: "princess-halo-diamond-stud-earrings",
    name: "Princess-cut Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Princess",
    shapeGroup: "halo-diamond-studs",
    stone: "Princess-cut diamonds in four corner claws, each framed by a square halo of round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    // One on-ear photo for every metal (gold variants change only the main shot).
    images: [
      { src: "/images/catalog/princess-halo-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/princess-halo-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/princess-halo-diamond-stud-earrings/05-on-ear-new.webp", kind: "on-body" },
    ],
    details: haloStudDetails("Princess-cut"),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 88,
    addedRank: -86,
  },
  {
    // PRODUCT 95 — pink-centre version of the heart halo studs (2026-11-08); white metal only
    slug: "pink-heart-halo-diamond-stud-earrings",
    name: "Pink Heart Halo Diamond Stud Earrings",
    type: "Earrings",
    shape: "Heart",
    stone: "Vivid pink heart-shaped lab-grown diamonds in claw settings, each framed by a heart-shaped halo of white round diamonds. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    metals: ["14k White Gold", "18k White Gold"],
    defaultMetal: "14k White Gold",
    images: [
      { src: "/images/catalog/pink-heart-halo-diamond-stud-earrings/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/pink-heart-halo-diamond-stud-earrings/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/pink-heart-halo-diamond-stud-earrings/05-on-ear.webp", kind: "on-body" },
    ],
    details: haloStudDetails("Pink heart-shaped"),
    materials: ["14K or 18K white gold", "Lab-grown diamonds"],
    rank: 95,
    addedRank: -93,
  },
  {
    // PRODUCT 96 — pear solitaire stud earrings (user reference, 2026-11-22): single pear in a
    // V-claw + two claws, no halo. White and yellow gold only (no rose gold). One shared on-ear photo.
    slug: "pear-solitaire-diamond-stud-earrings",
    name: "Pear Solitaire Diamond Stud Earrings",
    type: "Earrings",
    shape: "Pear",
    shapeGroup: "solitaire-diamond-studs",
    stone: "A single pear-shaped lab-grown diamond in each ear, held by a V-claw at the tip and two claws at the base. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    price: SOLITAIRE_STUD_PRICES["14k White Gold"][SOLITAIRE_STUD_CARATS[0]],
    metals: SOLITAIRE_STUD_METALS,
    carats: SOLITAIRE_STUD_CARATS,
    metalCaratPrices: SOLITAIRE_STUD_PRICES,
    saleUsdOff: SOLITAIRE_STUD_SALE_USD_OFF, // fixed $300 off, so 14K 1.0 ct is exactly $799; shared by the pear, oval and round solitaire studs (user, 2026-12-06)
    images: [
      { src: "/images/catalog/pear-solitaire-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/pear-solitaire-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/pear-solitaire-diamond-stud-earrings/05-on-ear-v2.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      ["14k Yellow Gold", "18k Yellow Gold"].map((m) => [
        m,
        [
          { src: "/images/catalog/pear-solitaire-diamond-stud-earrings/01-main-page-yellow-gold.webp", kind: "detail" },
          { src: "/images/catalog/pear-solitaire-diamond-stud-earrings/05-on-ear-v2.webp", kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: [
      "Pear-shaped lab-grown diamond solitaires in a three-claw setting",
      "Sold as a pair",
      "Stones from approx. 1.0 ct to 2.5 ct each",
      "Made in 14K or 18K white or yellow gold",
    ],
    materials: ["14K or 18K white or yellow gold", "Lab-grown diamonds"],
    rank: 96,
    addedRank: -94,
  },
  {
    // PRODUCT 97 — oval version of the pear solitaire studs (user, 2026-11-26): a single
    // oval diamond in four claws, no halo. Same metals, carats, prices and 25% off as the pear.
    slug: "oval-solitaire-diamond-stud-earrings",
    name: "Oval Solitaire Diamond Stud Earrings",
    type: "Earrings",
    shape: "Oval",
    shapeGroup: "solitaire-diamond-studs",
    stone: "A single oval-cut lab-grown diamond in each ear, held by four claws. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    price: SOLITAIRE_STUD_PRICES["14k White Gold"][SOLITAIRE_STUD_CARATS[0]],
    metals: SOLITAIRE_STUD_METALS,
    carats: SOLITAIRE_STUD_CARATS,
    metalCaratPrices: SOLITAIRE_STUD_PRICES,
    saleUsdOff: SOLITAIRE_STUD_SALE_USD_OFF, // fixed $300 off, so 14K 1.0 ct is exactly $799; shared by the pear, oval and round solitaire studs (user, 2026-12-06)
    images: [
      { src: "/images/catalog/oval-solitaire-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/oval-solitaire-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/oval-solitaire-diamond-stud-earrings/05-on-ear.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      ["14k Yellow Gold", "18k Yellow Gold"].map((m) => [
        m,
        [
          { src: "/images/catalog/oval-solitaire-diamond-stud-earrings/01-main-page-yellow-gold.webp", kind: "detail" },
          { src: "/images/catalog/oval-solitaire-diamond-stud-earrings/05-on-ear.webp", kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: [
      "Oval-cut lab-grown diamond solitaires in a four-claw setting",
      "Sold as a pair",
      "Stones from approx. 1.0 ct to 2.5 ct each",
      "Made in 14K or 18K white or yellow gold",
    ],
    materials: ["14K or 18K white or yellow gold", "Lab-grown diamonds"],
    rank: 97,
    addedRank: -95,
  },
  {
    // PRODUCT 98 — round version of the pear solitaire studs (user, 2026-11-26): a single
    // round diamond in four claws, no halo. Same metals, carats, prices and sale as the pear.
    slug: "round-solitaire-diamond-stud-earrings",
    name: "Round Solitaire Diamond Stud Earrings",
    type: "Earrings",
    shape: "Round",
    shapeGroup: "solitaire-diamond-studs",
    stone: "A single round brilliant lab-grown diamond in each ear, held by four claws. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    price: SOLITAIRE_STUD_PRICES["14k White Gold"][SOLITAIRE_STUD_CARATS[0]],
    metals: SOLITAIRE_STUD_METALS,
    carats: SOLITAIRE_STUD_CARATS,
    metalCaratPrices: SOLITAIRE_STUD_PRICES,
    saleUsdOff: SOLITAIRE_STUD_SALE_USD_OFF, // fixed $300 off, so 14K 1.0 ct is exactly $799; shared by the pear, oval and round solitaire studs (user, 2026-12-06)
    images: [
      { src: "/images/catalog/round-solitaire-diamond-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/round-solitaire-diamond-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/round-solitaire-diamond-stud-earrings/05-on-ear.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      ["14k Yellow Gold", "18k Yellow Gold"].map((m) => [
        m,
        [
          { src: "/images/catalog/round-solitaire-diamond-stud-earrings/01-main-page-yellow-gold.webp", kind: "detail" },
          { src: "/images/catalog/round-solitaire-diamond-stud-earrings/05-on-ear.webp", kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: [
      "Round brilliant lab-grown diamond solitaires in a four-claw setting",
      "Sold as a pair",
      "Stones from approx. 1.0 ct to 2.5 ct each",
      "Made in 14K or 18K white or yellow gold",
    ],
    materials: ["14K or 18K white or yellow gold", "Lab-grown diamonds"],
    rank: 98,
    addedRank: -96,
  },
  {
    // PRODUCT 99 — oval diamond drop huggie earrings (user reference, 2026-12-01): a polished tube
    // huggie hoop with one large oval diamond set east-west in a slim eight-claw rim, hanging from a
    // jump ring. The yellow gold piece is two-tone — yellow hoop, white gold setting (user) — and is
    // the lead image; white gold is all white. One shared on-ear photo (90s film look, user). Own
    // price table (HUGGIE_DROP_PRICES), 25% off (user, 2026-12-01).
    slug: "oval-diamond-drop-huggie-earrings",
    name: "Oval Diamond Drop Huggie Earrings",
    type: "Earrings",
    shape: "Oval",
    stone: "A single oval-cut lab-grown diamond in each ear, set east-west in a slim eight-claw white gold rim and hanging from a polished hinged huggie hoop. In yellow gold the hoop is yellow and the setting stays white gold. Sold as a pair. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...HALO_STUD_OPTIONS,
    price: HUGGIE_DROP_PRICES["14k Yellow Gold"][SOLITAIRE_STUD_CARATS[0]], // shown as "From $1,199"
    metals: SOLITAIRE_STUD_METALS,
    defaultMetal: "14k Yellow Gold",
    carats: SOLITAIRE_STUD_CARATS,
    metalCaratPrices: HUGGIE_DROP_PRICES,
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10% (user, 2026-12-01)
    images: [
      { src: "/images/catalog/oval-diamond-drop-huggie-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/oval-diamond-drop-huggie-earrings/01-main.webp", kind: "detail" }, // the SKU shot leads the page gallery too
      // 05-on-ear-v2 (user, 2026-12-14): re-shot on a blonde model, tight on the ear, cream knit, bright studio light (Sunburst, SKU shot as reference); yellow hoop, white gold rim round the stone.
      { src: "/images/catalog/oval-diamond-drop-huggie-earrings/05-on-ear-v2.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      ["14k White Gold", "18k White Gold"].map((m) => [
        m,
        [
          { src: "/images/catalog/oval-diamond-drop-huggie-earrings/01-main-white-gold.webp", kind: "detail" },
          { src: "/images/catalog/oval-diamond-drop-huggie-earrings/05-on-ear-v2.webp", kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: [
      "Oval-cut lab-grown diamond drops, set east-west in a slim eight-claw white gold rim",
      "Polished hinged huggie hoops (yellow gold pieces are two-tone)",
      "Sold as a pair",
      "Stones from approx. 1.0 ct to 2.5 ct each",
      "Made in 14K or 18K yellow or white gold",
    ],
    materials: ["14K or 18K yellow or white gold", "Lab-grown diamonds"],
    rank: 99,
    addedRank: -97,
  },
  {
    // PRODUCT 40 — halo pendant necklace (user reference)
    slug: "emerald-halo-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Emerald-Cut Halo Diamond Necklace",
    price: HALO_PENDANT_BASE, // lowest carat option — shown as "From $799"
    type: "Necklaces",
    shapeGroup: "halo-diamond-necklace",
    shape: "Emerald",
    stone: "An emerald-cut lab-grown diamond in four claws, framed by a halo of round diamonds and hung from a pavé diamond bail. Crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: HALO_PENDANT_CARATS,
    caratPrices: haloPendantCaratPrices,
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    // Pendant on a pavé diamond bail (-v2). Gold metals change only the main shot;
    // the on-body and detail photos are the white gold ones for every metal.
    images: [
      { src: "/images/catalog/emerald-halo-diamond-necklace/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/emerald-halo-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/emerald-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
      { src: "/images/catalog/emerald-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/emerald-halo-diamond-necklace/01-main-page-v2-${tone}.webp`, kind: "detail" },
          { src: "/images/catalog/emerald-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
          { src: "/images/catalog/emerald-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
        ] as GalleryImage[],
      ]),
    ),
    details: haloPendantDetails("Emerald-cut"),
    materials: ["14K white, yellow or rose gold", "Lab-grown diamond centre stone"],
    rank: 40,
    addedRank: -37,
  },
  {
    // PRODUCT 41 — halo pendant necklace (same design as 040, oval stone)
    slug: "oval-halo-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Oval Halo Diamond Necklace",
    price: HALO_PENDANT_BASE, // lowest carat option — shown as "From $799"
    type: "Necklaces",
    shapeGroup: "halo-diamond-necklace",
    shape: "Oval",
    stone: "An oval lab-grown diamond in four claws, framed by a halo of round diamonds and hung from a pavé diamond bail. Crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: HALO_PENDANT_CARATS,
    caratPrices: haloPendantCaratPrices,
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    // Pendant on a pavé diamond bail (-v2). Gold metals change only the main shot;
    // the on-body and detail photos are the white gold ones for every metal.
    images: [
      { src: "/images/catalog/oval-halo-diamond-necklace/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/oval-halo-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/oval-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
      { src: "/images/catalog/oval-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/oval-halo-diamond-necklace/01-main-page-v2-${tone}.webp`, kind: "detail" },
          { src: "/images/catalog/oval-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
          { src: "/images/catalog/oval-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
        ] as GalleryImage[],
      ]),
    ),
    details: haloPendantDetails("Oval"),
    materials: ["14K white, yellow or rose gold", "Lab-grown diamond centre stone"],
    rank: 41,
    addedRank: -38,
  },
  {
    // PRODUCT 42 — halo pendant necklace (same design as 040, round stone)
    slug: "round-halo-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Round Halo Diamond Necklace",
    price: HALO_PENDANT_BASE, // lowest carat option — shown as "From $799"
    type: "Necklaces",
    shapeLead: true, // grid card for the halo pendants (user, 2026-12-10); other shapes via the Shape picker
    shapeGroup: "halo-diamond-necklace",
    shape: "Round",
    stone: "A round-cut lab-grown diamond in four claws, framed by a halo of round diamonds and hung from a pavé diamond bail. Crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: HALO_PENDANT_CARATS,
    caratPrices: haloPendantCaratPrices,
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    // Pendant on a pavé diamond bail (-v2). Gold metals change only the main shot;
    // the on-body and detail photos are the white gold ones for every metal.
    images: [
      { src: "/images/catalog/round-halo-diamond-necklace/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/round-halo-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/round-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
      { src: "/images/catalog/round-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/round-halo-diamond-necklace/01-main-page-v2-${tone}.webp`, kind: "detail" },
          { src: "/images/catalog/round-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
          { src: "/images/catalog/round-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
        ] as GalleryImage[],
      ]),
    ),
    details: haloPendantDetails("Round-cut"),
    materials: ["14K white, yellow or rose gold", "Lab-grown diamond centre stone"],
    rank: 42,
    addedRank: -39,
  },
  {
    // PRODUCT 43 — halo pendant necklace (same design as 040, pear stone)
    slug: "pear-halo-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Pear-Shaped Halo Diamond Necklace",
    price: HALO_PENDANT_BASE, // lowest carat option — shown as "From $799"
    type: "Necklaces",
    shapeGroup: "halo-diamond-necklace",
    shape: "Pear",
    stone: "A pear-cut lab-grown diamond framed by a halo of round diamonds and hung from a pavé diamond bail. Crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: HALO_PENDANT_CARATS,
    caratPrices: haloPendantCaratPrices,
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    // Second round of photos (pendant on a pavé diamond bail): -v2 files.
    images: [
      { src: "/images/catalog/pear-halo-diamond-necklace/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/pear-halo-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/pear-halo-diamond-necklace/05-on-body-v4.webp", kind: "on-body" }, // white tank, cream backdrop
      { src: "/images/catalog/pear-halo-diamond-necklace/05-on-body-v3.webp", kind: "on-body" }, // Y2K lilac
      { src: "/images/catalog/pear-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/pear-halo-diamond-necklace/01-main-page-v2-${tone}.webp`, kind: "detail" },
          { src: `/images/catalog/pear-halo-diamond-necklace/05-on-body-v4-${tone}.webp`, kind: "on-body" },
          { src: `/images/catalog/pear-halo-diamond-necklace/05-on-body-v3-${tone}.webp`, kind: "on-body" },
          { src: `/images/catalog/pear-halo-diamond-necklace/02-detail-v2-${tone}.webp`, kind: "detail" },
        ] as GalleryImage[],
      ]),
    ),
    details: haloPendantDetails("Pear-cut"),
    materials: ["14K white, yellow or rose gold", "Lab-grown diamond centre stone"],
    rank: 43,
    addedRank: -40,
  },
  {
    // PRODUCT 44 — halo pendant necklace (same design as 040, heart stone)
    slug: "heart-halo-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Heart-Shaped Halo Diamond Necklace",
    price: HALO_PENDANT_BASE, // lowest carat option — shown as "From $799"
    type: "Necklaces",
    shapeGroup: "halo-diamond-necklace",
    shape: "Heart",
    stone: "A heart-cut lab-grown diamond framed by a halo of round diamonds and hung from a pavé diamond bail. Crafted in 14K gold and sold as the pendant; add a matching 14K gold chain if you like.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: HALO_PENDANT_CARATS,
    caratPrices: haloPendantCaratPrices,
    chainAddOn: HALO_PENDANT_CHAIN, // the chain is never sold on its own
    // Pendant on a pavé diamond bail (-v2). Gold metals change only the main shot;
    // the on-body and detail photos are the white gold ones for every metal.
    images: [
      { src: "/images/catalog/heart-halo-diamond-necklace/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/heart-halo-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/heart-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
      { src: "/images/catalog/heart-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/heart-halo-diamond-necklace/01-main-page-v2-${tone}.webp`, kind: "detail" },
          { src: "/images/catalog/heart-halo-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
          { src: "/images/catalog/heart-halo-diamond-necklace/02-detail-v2.webp", kind: "detail" },
        ] as GalleryImage[],
      ]),
    ),
    details: haloPendantDetails("Heart-cut"),
    materials: ["14K white, yellow or rose gold", "Lab-grown diamond centre stone"],
    rank: 44,
    addedRank: -41,
  },
  {
    // PRODUCT 89 — emerald-cut diamonds set north-south (user reference, 2026-11-08); yellow gold only
    slug: "emerald-cut-diamond-tennis-bracelet",
    name: "Emerald-Cut Diamond Tennis Bracelet",
    type: "Bracelets",
    shape: "Emerald",
    stone: "A continuous line of emerald-cut lab-grown diamonds set north-south, each in a four-prong setting, with a hidden clasp. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    ...TENNIS_OPTIONS,
    metals: ["14k Yellow Gold", "18k Yellow Gold"],
    defaultMetal: "14k Yellow Gold",
    images: [
      { src: "/images/catalog/emerald-cut-diamond-tennis-bracelet/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/emerald-cut-diamond-tennis-bracelet/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/emerald-cut-diamond-tennis-bracelet/05-on-body-women-v2.webp", kind: "on-body" },
    ],
    details: tennisDetails(["Emerald-cut lab-grown diamonds set north-south, each in a four-prong setting"]),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 89,
    addedRank: -87,
  },
  {
    // PRODUCT 45 — round diamond tennis bracelet with east-west emerald cuts at intervals
    slug: "round-emerald-diamond-tennis-bracelet",
    name: "Round and Emerald-Cut Diamond Tennis Bracelet",
    type: "Bracelets",
    stone: tennisStone("round lab-grown diamonds in four-prong settings, with emerald-cut lab-grown diamonds set east-west at regular intervals"),
    stoneGroup: "Diamond",
    ...TENNIS_OPTIONS,
    images: [
      { src: "/images/catalog/round-emerald-diamond-tennis-bracelet/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/round-emerald-diamond-tennis-bracelet/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/round-emerald-diamond-tennis-bracelet/05-on-body-women-v3.webp", kind: "on-body" },
      { src: "/images/catalog/round-emerald-diamond-tennis-bracelet/06-on-body-men.webp", kind: "on-body" },
    ],
    metalImages: Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).flatMap((tone) => ["14k", "18k"].map((k) => [k, tone] as const)).map(([k, tone]) => [
        `${k} ${tone === "yellow-gold" ? "Yellow Gold" : "Rose Gold"}`,
        [
          { src: `/images/catalog/round-emerald-diamond-tennis-bracelet/01-sku-${tone}.webp`, kind: "detail" },
          { src: `/images/catalog/round-emerald-diamond-tennis-bracelet/05-on-body-women-${tone}.webp`, kind: "on-body" },
          { src: `/images/catalog/round-emerald-diamond-tennis-bracelet/06-on-body-men-${tone}.webp`, kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: tennisDetails(["Round lab-grown diamonds in four-prong settings", "Emerald-cut lab-grown diamonds set east-west at regular intervals"]),
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 45,
    addedRank: -42,
  },
  {
    // PRODUCT 46 — dainty chain bracelet with a pink heart diamond in a halo (photographed in yellow gold)
    slug: "pink-heart-diamond-bracelet",
    name: "Pink Heart Diamond Bracelet",
    // Priced by the pink heart diamond (user, 2026-11-08): 1 ct $899, 2 ct $1,159 in 14K gold.
    price: 899,
    type: "Bracelets",
    shape: "Heart",
    stone: "A pink heart-shaped lab-grown diamond, 1 ct or 2 ct, framed by a halo of small white diamonds, on a fine cable chain. [Color, clarity — to be provided]",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold", "14k White Gold", "14k Rose Gold"],
    defaultMetal: "14k Yellow Gold",
    sizes: BRACELET_LENGTHS,
    carats: ["1ct", "2ct"],
    caratLabel: "Pink Diamond",
    caratPrices: { "1ct": 899, "2ct": 1159 },
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    images: [
      { src: "/images/catalog/pink-heart-diamond-bracelet/01-main-v3.webp", kind: "sku" },
      { src: "/images/catalog/pink-heart-diamond-bracelet/01-main-page-v3.webp", kind: "detail" },
      { src: "/images/catalog/pink-heart-diamond-bracelet/05-on-body-v4.webp", kind: "on-body" },
    ],
    // yellow gold is the default set above
    metalImages: Object.fromEntries(
      (
        [
          ["14k Rose Gold", "rose-gold"],
          ["14k White Gold", "white"],
        ] as const
      ).map(([metal, tone]) => [
        metal,
        [
          { src: `/images/catalog/pink-heart-diamond-bracelet/01-main-page-${tone}-v3.webp`, kind: "detail" },
          { src: `/images/catalog/pink-heart-diamond-bracelet/05-on-body-${tone}-v3.webp`, kind: "on-body" },
        ] as GalleryImage[],
      ]),
    ),
    details: [
      "Pink heart-shaped lab-grown diamond, 1 ct or 2 ct",
      "Framed by a halo of small white lab-grown diamonds",
      "Fine cable chain in 14K yellow, white or rose gold",
    ],
    materials: ["14K gold", "Lab-grown diamonds"],
    rank: 46,
    addedRank: -43,
  },
  {
    // PRODUCT 47 — solitaire family, shape variant of 010 (same tapered band and head)
    slug: "marquise-solitaire-diamond-ring",
    name: "Marquise Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Marquise",
    stone: "Marquise diamond solitaire, set north-south, with V-claws on both points and two side claws on a tapered band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/marquise-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/marquise-solitaire-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("marquise-solitaire-diamond-ring"),
    details: solitaireRingDetails("Marquise"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 47,
    addedRank: -44,
  },
  {
    // PRODUCT 48 — solitaire family, shape variant of 010 (same tapered band and head)
    slug: "radiant-solitaire-diamond-ring",
    name: "Radiant-Cut Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Radiant",
    stone: "Radiant-cut diamond solitaire in four claws on a tapered band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/radiant-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/radiant-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/radiant-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/radiant-solitaire-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("radiant-solitaire-diamond-ring"),
    details: solitaireRingDetails("Radiant"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 48,
    addedRank: -45,
  },
  {
    // PRODUCT 49 — solitaire family, shape variant of 010 (same tapered band and head)
    slug: "cushion-solitaire-diamond-ring",
    name: "Cushion-Cut Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Cushion",
    stone: "Cushion-cut diamond solitaire in four claws on a tapered band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/cushion-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/cushion-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/cushion-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/cushion-solitaire-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("cushion-solitaire-diamond-ring"),
    details: solitaireRingDetails("Cushion"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 49,
    addedRank: -46,
  },
  {
    // PRODUCT 50 — solitaire family, shape variant of 010 (same tapered band and head)
    slug: "asscher-solitaire-diamond-ring",
    name: "Asscher-Cut Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Asscher",
    stone: "Asscher-cut diamond solitaire in four claws on a tapered band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/asscher-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/asscher-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/asscher-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/asscher-solitaire-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("asscher-solitaire-diamond-ring"),
    details: solitaireRingDetails("Asscher"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 50,
    addedRank: -47,
  },
  {
    // PRODUCT 51 — solitaire family, shape variant of 010 (same tapered band and head)
    slug: "princess-solitaire-diamond-ring",
    name: "Princess-Cut Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Princess",
    stone: "Princess-cut diamond solitaire in four corner claws on a tapered band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/princess-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/princess-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/princess-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/princess-solitaire-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("princess-solitaire-diamond-ring"),
    details: solitaireRingDetails("Princess"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 51,
    addedRank: -48,
  },
  {
    // PRODUCT 52 — solitaire family, shape variant of 010 (same tapered band and head)
    slug: "heart-solitaire-diamond-ring",
    name: "Heart Solitaire Diamond Ring",
    price: SOLITAIRE_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $999"
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "solitaire-diamond-ring",
    shape: "Heart",
    stone: "Heart-shaped diamond solitaire with a V-claw at the point on a tapered band. Lab-grown, D color, IGI certified, from 1 ct.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: SOLITAIRE_RING_PRICES,
    saleUsdOff: SOLITAIRE_RING_SALE_USD_OFF, // fixed $200 off, so 14K 1 ct is exactly $799 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/heart-solitaire-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/heart-solitaire-diamond-ring/02-three-quarter.webp", kind: "detail" },
      { src: "/images/catalog/heart-solitaire-diamond-ring/03-profile.webp", kind: "detail" },
      { src: "/images/catalog/heart-solitaire-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    metalImages: solitaireRingMetalImages("heart-solitaire-diamond-ring"),
    details: solitaireRingDetails("Heart"),
    materials: ["14K or 18K gold", "Lab-grown diamond, D color, IGI certified"],
    rank: 52,
    addedRank: -49,
  },
  {
    // PRODUCT 53 — angel wing bracelet, pink pear drop (matches necklace 024 and earrings 029/030)
    slug: "pink-diamond-angel-wing-bracelet",
    name: "Pink Diamond Angel Wing Bracelet",
    price: 1599, // 14K rose gold, 2 ct — shown as "From $1,599" (silver dropped 2026-11-13)
    type: "Bracelets",
    stone: "Pavé-set angel wings in white lab-grown diamonds, with a 2 ct or 3 ct pink pear-shaped lab-grown diamond drop under a round diamond, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k Rose Gold"], // 14K rose gold only (silver dropped 2026-11-13)
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Rose Gold": 1599 }),
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    defaultMetal: "14k Rose Gold",
    sizes: BRACELET_LENGTHS,
    images: [
      { src: "/images/catalog/pink-diamond-angel-wing-bracelet/01-main.webp", kind: "sku" },
      { src: "/images/catalog/pink-diamond-angel-wing-bracelet/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/pink-diamond-angel-wing-bracelet/05-on-body-v3.webp", kind: "on-body" },
    ],
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped pink lab-grown diamond",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Fine cable chain with a spring-ring clasp",
    ],
    materials: ["14K rose gold", "Lab-grown diamonds"],
    rank: 53,
    addedRank: -50,
  },
  {
    // PRODUCT 54 — three stones side by side: white pear, yellow emerald-cut centre set on a diagonal, white round (054 and 055 share the design)
    slug: "yellow-emerald-three-stone-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    centerCarat: 1.5, // main stone weight: turns on Choose Your Diamond
    name: "Yellow Emerald Three-Stone Diamond Necklace",
    price: THREE_STONE_NECKLACE_PRICES["14k White Gold"], // 14K — shown as "From $1,499"
    type: "Necklaces",
    shape: "Emerald",
    stone: threeStoneNecklaceStone("yellow"),
    stoneGroup: "Diamond",
    metals: ["14k White Gold", "18k White Gold"], // white gold as shown; 14K or 18K
    metalPrices: THREE_STONE_NECKLACE_PRICES,
    defaultMetal: "14k White Gold",
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/yellow-emerald-three-stone-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/yellow-emerald-three-stone-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/yellow-emerald-three-stone-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/yellow-emerald-three-stone-diamond-necklace/05-on-body-v4.webp", kind: "on-body" },
    ],
    details: threeStoneNecklaceDetails("yellow"),
    materials: ["14K or 18K white gold", "Lab-grown diamonds"],
    rank: 54,
    addedRank: -51,
  },
  {
    // PRODUCT 55 — three stones side by side: white pear, blue emerald-cut centre set on a diagonal, white round (054 and 055 share the design)
    slug: "blue-emerald-three-stone-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    centerCarat: 1.5, // main stone weight: turns on Choose Your Diamond
    name: "Blue Emerald Three-Stone Diamond Necklace",
    price: THREE_STONE_NECKLACE_PRICES["14k White Gold"], // 14K — shown as "From $1,499"
    type: "Necklaces",
    shape: "Emerald",
    stone: threeStoneNecklaceStone("blue"),
    stoneGroup: "Diamond",
    metals: ["14k White Gold", "18k White Gold"], // white gold as shown; 14K or 18K
    metalPrices: THREE_STONE_NECKLACE_PRICES,
    defaultMetal: "14k White Gold",
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/blue-emerald-three-stone-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/blue-emerald-three-stone-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/blue-emerald-three-stone-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/blue-emerald-three-stone-diamond-necklace/05-on-body-v4.webp", kind: "on-body" },
    ],
    details: threeStoneNecklaceDetails("blue"),
    materials: ["14K or 18K white gold", "Lab-grown diamonds"],
    rank: 55,
    addedRank: -52,
  },
  {
    // PRODUCT 56 — 11 round diamonds in a cross on a very fine chain, yellow and white gold only
    slug: "diamond-cross-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Lab-Grown Diamond Cross Necklace",
    price: 979, // lowest of sizePrices — shown as "From $979"
    sizePrices: { "16 in": 979, "18 in": 999, "20 in": 1029 },
    type: "Necklaces",
    shape: "Round",
    stone: "Eleven round lab-grown diamonds form a timeless cross pendant, finished in polished 14K gold and paired with an 18-inch cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold", "14k White Gold"],
    defaultMetal: "14k Yellow Gold",
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/diamond-cross-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/diamond-cross-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/diamond-cross-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/diamond-cross-necklace/05-on-body.webp", kind: "on-body" },
    ],
    metalImages: {
      "14k White Gold": [
        { src: "/images/catalog/diamond-cross-necklace/01-main-page-white.webp", kind: "detail" },
        { src: "/images/catalog/diamond-cross-necklace/02-detail-white.webp", kind: "detail" },
        { src: "/images/catalog/diamond-cross-necklace/05-on-body-white.webp", kind: "on-body" },
      ],
    },
    details: [
      "11 round lab-grown diamonds, approx. 0.40 ct total weight",
      "Shared-prong setting",
      "Pendant approx. 15 mm wide × 21 mm high",
      "Cable chain in 16, 18 or 20 inches, with lobster clasp",
      "Polished finish",
    ],
    materials: ["14K yellow gold or 14K white gold", "Lab-grown diamonds"],
    rank: 56,
    addedRank: -53,
  },
  {
    // PRODUCT 57 — two stones in the chain: a sideways canary yellow pear (point to the left) and a small white round in a bezel; 14k yellow gold only
    slug: "yellow-pear-two-stone-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    centerCarat: 1.5, // main stone weight: turns on Choose Your Diamond
    name: "Yellow Pear Two-Stone Diamond Necklace",
    price: 1099,
    type: "Necklaces",
    shape: "Pear",
    stone: "A pear-shaped yellow lab-grown diamond of approx. 1.50 ct in three claws, linked to a 0.25 ct round white lab-grown diamond in a bezel, set in a fine 14K yellow gold cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold"], // yellow gold only
    defaultMetal: "14k Yellow Gold",
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/yellow-pear-two-stone-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/yellow-pear-two-stone-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/yellow-pear-two-stone-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/yellow-pear-two-stone-diamond-necklace/05-on-body.webp", kind: "on-body" },
    ],
    details: [
      "One pear-shaped yellow lab-grown diamond, approx. 1.50 ct, claw set",
      "One round white lab-grown diamond, 0.25 ct, bezel set",
      "Approx. 1.75 ct total diamond weight",
      "Cable chain in 16, 18 or 20 inches",
    ],
    materials: ["14K yellow gold", "Lab-grown diamonds"],
    rank: 57,
    addedRank: -54,
  },
  {
    // PRODUCT 58 — three-strand layered set: diamond-station paperclip chain, plain paperclip chain, and a snowflake pendant with a canary yellow centre; 14k yellow gold only
    slug: "snowflake-layered-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Snowflake Layered Diamond Necklace",
    price: 899, // lowest metal (silver) — shown as "From $899"
    type: "Necklaces",
    shape: "Round",
    stone: "Three layers in one: a paperclip chain with five lab-grown diamonds, a plain paperclip chain, and a fine chain with a snowflake pendant around a yellow lab-grown diamond.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold", "925 Sterling Silver"],
    defaultMetal: "14k Yellow Gold",
    metalPrices: SNOWFLAKE_METAL_PRICES,
    // No length selector: the three layers are fixed at 16, 18 and 20 in (see details).
    images: [
      { src: "/images/catalog/snowflake-layered-diamond-necklace/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/snowflake-layered-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/snowflake-layered-diamond-necklace/02-detail-v2.webp", kind: "detail" },
      { src: "/images/catalog/snowflake-layered-diamond-necklace/05-on-body-v5.webp", kind: "on-body" },
    ],
    details: [
      "Top layer: paperclip chain with 5 white lab-grown diamonds, 0.05 ct each",
      "Middle layer: plain paperclip chain",
      "Snowflake pendant: 6 outer white lab-grown diamonds, 0.10 ct each, and 6 inner, 0.03 ct each",
      "Center stone: 1 yellow lab-grown diamond, 0.10 ct",
      "18 diamonds, approx. 1.13 ct total diamond weight",
      "Layer lengths: 16 in, 18 in and 20 in",
      "Available in 14K yellow gold ($1,499) or 925 sterling silver ($899)",
    ],
    materials: ["14K yellow gold or 925 sterling silver", "Lab-grown diamonds"],
    rank: 58,
    addedRank: -55,
  },
  {
    // PRODUCT 59 — two-necklace layering set: yellow gold crescent-moon bezel solitaire + white gold four-diamond flower pendant
    slug: "moon-flower-layered-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    centerCarat: 1, // main stone weight: turns on Choose Your Diamond
    name: "Moon & Flower Layered Diamond Necklace",
    price: 699, // lowest of sizePrices — shown as "From $699"
    sizePrices: { "Moon necklace": 699, "Flower necklace": 899, "Both necklaces": 1499 }, // set price: $99 off buying the two separately
    type: "Necklaces",
    shape: "Round",
    stone: "Wear them together or on their own: a 14K yellow gold crescent-moon bezel necklace with a 1 ct lab-grown diamond, and a 14K white gold flower necklace featuring four 0.5 ct lab-grown diamonds.",
    stoneGroup: "Diamond",
    // Each necklace has its own fixed metal (moon: yellow gold, flower: white gold), so no metal selector.
    metals: [],
    sizes: ["Moon necklace", "Flower necklace", "Both necklaces"],
    sizeLabel: "Necklace",
    sizePieces: {
      "Moon necklace": [{ name: "Moon Necklace — 14K Yellow Gold", price: 699 }],
      "Flower necklace": [{ name: "Flower Necklace — 14K White Gold", price: 899 }],
      // The set is one bag line at the set price.
      "Both necklaces": [{ name: "Moon & Flower Set — both necklaces", price: 1499 }],
    },
    images: [
      { src: "/images/catalog/moon-flower-layered-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/moon-flower-layered-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/moon-flower-layered-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/moon-flower-layered-diamond-necklace/05-on-body.webp", kind: "on-body" },
    ],
    details: [
      "Moon necklace: crescent-moon bezel with 1 round white lab-grown diamond, approx. 1 ct",
      "Flower necklace: flower pendant with 4 round white lab-grown diamonds, 0.5 ct each, approx. 2.00 ct total",
      "Buy either necklace on its own, or both as a set for $1,499 (save $99)",
    ],
    materials: ["Moon necklace: 14K yellow gold", "Flower necklace: 14K white gold", "Lab-grown diamonds"],
    rank: 59,
    addedRank: -56,
  },
  {
    // PRODUCT 60 — pink version of 058: same three-strand snowflake set, pink centre diamond; 14k yellow gold only
    slug: "pink-snowflake-layered-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Pink Snowflake Layered Diamond Necklace",
    price: 899, // lowest metal (yellow gold over silver) — shown as "From $899"
    type: "Necklaces",
    shape: "Round",
    stone: "Three layers in one: a paperclip chain with five lab-grown diamonds, a plain paperclip chain, and a fine chain with a snowflake pendant around a pink lab-grown diamond.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold", "Yellow Gold over Sterling Silver"], // the silver version is yellow gold plated
    defaultMetal: "14k Yellow Gold",
    metalPrices: { "14k Yellow Gold": SNOWFLAKE_METAL_PRICES["14k Yellow Gold"], "Yellow Gold over Sterling Silver": SNOWFLAKE_METAL_PRICES["925 Sterling Silver"] },
    // No length selector: the three layers are fixed at 16, 18 and 20 in (see details).
    images: [
      { src: "/images/catalog/pink-snowflake-layered-diamond-necklace/01-main-v3.webp", kind: "sku" },
      { src: "/images/catalog/pink-snowflake-layered-diamond-necklace/01-main-page-v3.webp", kind: "detail" },
      { src: "/images/catalog/pink-snowflake-layered-diamond-necklace/02-detail-v3.webp", kind: "detail" },
      { src: "/images/catalog/pink-snowflake-layered-diamond-necklace/05-on-body-v7.webp", kind: "on-body" },
    ],
    details: [
      "Top layer: paperclip chain with 5 white lab-grown diamonds, 0.05 ct each",
      "Middle layer: plain paperclip chain",
      "Snowflake pendant: 6 outer white lab-grown diamonds, 0.10 ct each, and 6 inner, 0.03 ct each",
      "Center stone: 1 pink lab-grown diamond, 0.10 ct",
      "18 diamonds, approx. 1.13 ct total diamond weight",
      "Layer lengths: 16 in, 18 in and 20 in",
      "Available in 14K yellow gold ($1,499) or yellow gold plated 925 sterling silver ($899)",
    ],
    materials: ["14K yellow gold or yellow gold plated 925 sterling silver", "Lab-grown diamonds"],
    rank: 60,
    addedRank: -57,
  },
  {
    // PRODUCT 61 — custom script nameplate necklace (shown with the name "Elanora"); the name is made to order. 14k yellow gold
    slug: "elanora-name-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Custom Name Necklace",
    price: null,
    type: "Necklaces",
    stone: "A polished nameplate in flowing cursive script with a swash underneath, on a fine cable chain. Shown with the name \"Elanora\" — made with the name of your choice. Send us your name first and we'll email your price.",
    stoneGroup: "Gold",
    customName: { maxLength: 12 }, // [name length limit — to be confirmed]
    // Sterling silver, 14K or 18K gold, each in a yellow or white tone (user, 2026-11-13); priced by quote.
    metals: ["14k Yellow Gold", "14k White Gold", "18k Yellow Gold", "18k White Gold", "Yellow Gold over Sterling Silver", "925 Sterling Silver"],
    defaultMetal: "14k Yellow Gold",
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/elanora-name-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/elanora-name-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/elanora-name-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/elanora-name-necklace/05-on-body-v3.webp", kind: "on-body" },
    ],
    details: [
      "Your name in cursive script, made to order",
      "Available in 925 sterling silver, 14K gold or 18K gold, each in yellow or white",
      "Cable chain in 16, 18 or 20 inches",
      "Price by quote: send your name and we'll email your price",
    ],
    materials: ["925 sterling silver (yellow gold plated or white), 14K gold or 18K gold, in yellow or white"],
    rank: 61,
    addedRank: -58,
  },
  {
    // PRODUCT 62 — pavé diamond initial pendant (shown as "R"), 14k yellow gold
    slug: "diamond-initial-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Lab-Grown Diamond Initial Necklace",
    price: 999, // any letter A–Z, same price, chain included (2026-11-13)
    type: "Necklaces",
    shape: "Round",
    stone: "A capital initial pendant fully paved with round lab-grown diamonds, edged in polished 14K yellow gold, on a fine cable chain. Available in every letter from A to Z; shown with the letter R.",
    initials: INITIALS,
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold"], // 14K yellow gold
    defaultMetal: "14k Yellow Gold",
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/diamond-initial-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/diamond-initial-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/diamond-initial-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/diamond-initial-necklace/05-on-body-v3.webp", kind: "on-body" },
    ],
    details: [
      "Round lab-grown diamonds, pavé set [stone count and total carat weight — to be provided]",
      "[Pendant size — to be provided]",
      "Choose any initial from A to Z",
      "Chain included: cable chain in 16, 18 or 20 inches",
    ],
    materials: ["14K yellow gold", "Lab-grown diamonds"],
    rank: 62,
    addedRank: -59,
  },
  {
    // PRODUCT 63 — two-layer set: fine chain with five dangling bezel diamonds + chain with a bezel diamond and a pavé letter R; 14k yellow gold
    slug: "initial-r-layered-diamond-necklace",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Layered Initial Diamond Necklace",
    price: 899, // any letter A–Z, same price (2026-11-13)
    type: "Necklaces",
    shape: "Round",
    stone: "Two layers in one: a fine chain with five dangling lab-grown diamond drops, and a chain with a bezel-set lab-grown diamond beside a pavé initial of your choice, A to Z. Shown with the letter R.",
    initials: INITIALS, // customer picks the letter
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold"], // yellow gold only
    defaultMetal: "14k Yellow Gold",
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/initial-r-layered-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/initial-r-layered-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/initial-r-layered-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/initial-r-layered-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
    ],
    details: [
      "Top layer: fine chain with 5 bezel-set white lab-grown diamonds, 0.03 ct each",
      "Bottom layer: 1 bezel-set white lab-grown diamond, 0.05 ct, beside the pavé initial pendant",
      "Initial (any letter A–Z): pavé-set with white lab-grown diamonds, 0.03 ct each",
      "Approx. 0.50 ct total diamond weight",
      "Necklace length: 16, 18 or 20 in",
    ],
    materials: ["14K yellow gold", "Lab-grown diamonds"],
    rank: 63,
    addedRank: -60,
  },  {
    // PRODUCT 64 — butterfly of four lab-grown diamonds (two marquise upper wings, two pear lower wings) set in the chain; 14k white / yellow / rose gold
    slug: "marquise-butterfly-diamond-necklace",
    name: "Lab-Grown Diamond Butterfly Necklace",
    price: 1099, // chain included (2026-11-13)
    type: "Necklaces",
    shape: "Marquise",
    stone: "A small butterfly of four lab-grown diamonds — two marquise-cut upper wings and two pear-shaped lower wings — set in fine claws on a delicate cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold", "14k Yellow Gold", "14k Rose Gold"],
    defaultMetal: "14k White Gold",
    carats: ["Approx. 3 ct total"],
    caratPrices: { "Approx. 3 ct total": 1099 }, // one price, chain included
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    sizes: NECKLACE_LENGTHS,
    images: necklaceImages("marquise-butterfly-diamond-necklace"),
    metalImages: necklaceMetalImages("marquise-butterfly-diamond-necklace"),
    details: [
      "Upper wings: 2 marquise-cut lab-grown diamonds, approx. 1 ct each",
      "Lower wings: 2 pear-shaped lab-grown diamonds, approx. 0.5 ct each",
      "Total diamond weight: approx. 3 ct",
      "Claw setting",
      "[Pendant size — to be provided]",
      "Chain included: cable chain in 16, 18 or 20 inches",
    ],
    materials: ["14K white, yellow or rose gold", "Lab-grown diamonds"],
    rank: 64,
    addedRank: -61,
  },  {
    // PRODUCT 65 — round pink lab-grown diamond in a white-diamond halo, on a bail as a pendant; 14k white / yellow / rose gold
    slug: "pink-round-halo-diamond-necklace",
    name: "Pink Round Halo Diamond Necklace",
    // Priced by carat like the 044 halo pendants, chain included
    price: PINK_HALO_PENDANT_CARAT_PRICES["Approx. 0.5 ct"], // lowest carat option — shown as "From $1,099"
    type: "Necklaces",
    shape: "Round",
    stone: "A round pink lab-grown diamond in four claws, framed by a halo of white lab-grown diamonds and hung from a polished bail, on a fine cable chain in 14K gold.",
    stoneGroup: "Diamond",
    metals: HALO_PENDANT_METALS, // 14K gold only
    defaultMetal: "14k White Gold",
    carats: HALO_PENDANT_CARATS,
    caratPrices: PINK_HALO_PENDANT_CARAT_PRICES,
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    sizes: NECKLACE_LENGTHS, // chain included
    images: necklaceImages("pink-round-halo-diamond-necklace"),
    metalImages: necklaceMetalImages("pink-round-halo-diamond-necklace"),
    details: [
      "Round pink lab-grown centre diamond, approx. 0.5 ct to 2.5 ct",
      "Halo of round white lab-grown diamonds [stone count and total weight — to be provided]",
      "14K gold cable chain included: 16, 18 or 20 in",
    ],
    materials: ["14K white, yellow or rose gold", "Lab-grown diamonds"],
    rank: 65,
    addedRank: -62,
  },  {
    // PRODUCT 66 — "Cosmopolitan" martini-glass pendant: triangular pink lab-grown diamond as the drink, pavé rim, lime-twist curl with a diamond drop; 14k white gold only
    slug: "pink-cosmopolitan-diamond-necklace",
    name: "Pink Diamond Cosmopolitan Necklace",
    price: 1399, // lowest carat option
    type: "Necklaces",
    // no shape tag: trillion is not one of the Diamond Shape filter options
    stone: "A martini glass in polished 14K white gold, filled with a triangular pink lab-grown diamond, with a pavé diamond rim and a curled lime twist holding a small diamond drop. A toast to the city, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold"], // 14K gold only
    defaultMetal: "14k White Gold",
    carats: Object.keys(COSMOPOLITAN_CARAT_PRICES),
    caratPrices: COSMOPOLITAN_CARAT_PRICES,
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/pink-cosmopolitan-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/pink-cosmopolitan-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/pink-cosmopolitan-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/pink-cosmopolitan-diamond-necklace/05-on-body-v4.webp", kind: "on-body" },
    ],
    details: [
      "Triangular pink lab-grown diamond, approx. 1.5 ct",
      "Pavé white lab-grown diamond rim and a round diamond drop [stone count and total weight — to be provided]",
      "[Pendant size — to be provided]",
      "Cable chain in 16, 18 or 20 inches",
    ],
    materials: ["14K white gold", "Lab-grown diamonds"],
    rank: 66,
    addedRank: -63,
  },  {
    // PRODUCT 67 — cocktail series no. 2, champagne flute pendant: pear-shaped yellow lab-grown diamond as the champagne, pavé rim; 14k white gold only
    slug: "yellow-champagne-diamond-necklace",
    name: "Yellow Diamond Champagne Necklace",
    price: 1299, // lowest carat option
    type: "Necklaces",
    shape: "Pear",
    stone: "A champagne flute in polished 14K white gold, filled with a pear-shaped yellow lab-grown diamond and finished with a pavé diamond rim. A companion to the Cosmopolitan, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold"], // 14K gold only
    defaultMetal: "14k White Gold",
    carats: Object.keys(COCKTAIL_CARAT_PRICES),
    caratPrices: COCKTAIL_CARAT_PRICES,
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/yellow-champagne-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/yellow-champagne-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/yellow-champagne-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/yellow-champagne-diamond-necklace/05-on-body-v4.webp", kind: "on-body" },
    ],
    details: [
      "Pear-shaped yellow lab-grown diamond: 2 ct or 3 ct",
      "Pavé white lab-grown diamond rim [stone count and total weight — to be provided]",
      "[Pendant size — to be provided]",
      "Cable chain in 16, 18 or 20 inches",
    ],
    materials: ["14K white gold", "Lab-grown diamonds"],
    rank: 67,
    addedRank: -64,
  },  {
    // PRODUCT 68 — cocktail series no. 3, "Blue Lagoon" highball pendant: emerald-cut blue lab-grown diamond as the drink, pavé rim, slim straw; 14k white gold only
    slug: "blue-lagoon-diamond-necklace",
    name: "Blue Diamond Blue Lagoon Necklace",
    price: 1299, // lowest carat option
    type: "Necklaces",
    shape: "Emerald",
    stone: "A highball glass in polished 14K white gold, filled with an emerald-cut blue lab-grown diamond, with a pavé diamond rim and a slim straw. Joins the Cosmopolitan and the Champagne, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold"], // 14K gold only
    defaultMetal: "14k White Gold",
    carats: Object.keys(COCKTAIL_CARAT_PRICES),
    caratPrices: COCKTAIL_CARAT_PRICES,
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/blue-lagoon-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/blue-lagoon-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/blue-lagoon-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/blue-lagoon-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
    ],
    details: [
      "Emerald-cut blue lab-grown diamond: 2 ct or 3 ct",
      "Pavé white lab-grown diamond rim [stone count and total weight — to be provided]",
      "[Pendant size — to be provided]",
      "Cable chain in 16, 18 or 20 inches",
    ],
    materials: ["14K white gold", "Lab-grown diamonds"],
    rank: 68,
    addedRank: -65,
  },  {
    // PRODUCT 69 — perfume-bottle series no. 1: oval pink lab-grown diamond as the bottle, pavé neck, round diamond stopper; 14k white gold only
    slug: "pink-perfume-bottle-diamond-necklace",
    name: "Pink Diamond Perfume Bottle Necklace",
    price: 1099, // 14K gold, 2 ct, pendant only — shown as "From $1,099"
    type: "Necklaces",
    shape: "Oval",
    stone: "A vintage perfume bottle in polished 14K white gold: an oval pink lab-grown diamond for the bottle, a pavé diamond neck and a round diamond stopper, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: PERFUME_METALS, // 14K white or yellow gold
    defaultMetal: "14k White Gold",
    carats: PERFUME_CARATS,
    metalCaratPrices: PERFUME_PRICES, // pendant only
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: PERFUME_CHAIN, // optional 14K gold chain, never sold on its own
    images: [
      { src: "/images/catalog/pink-perfume-bottle-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/pink-perfume-bottle-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/pink-perfume-bottle-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/pink-perfume-bottle-diamond-necklace/05-on-body-v4.webp", kind: "on-body" },
    ],
    metalImages: perfumeYellowGold("pink-perfume-bottle-diamond-necklace"),
    details: [
      "Bottle-shaped centre stone: lab-grown diamond, 2 ct or 3 ct",
      "Pendant available in 14K white gold or 14K yellow gold",
      "Round white lab-grown diamond stopper and pavé neck [stone count and total weight — to be provided]",
      "[Pendant size — to be provided]",
      "Pendant only — chain not included",
      "Optional 14K gold chain (16, 18 or 20 in) for $239, available only with the pendant",
    ],
    materials: ["14K white or yellow gold", "Lab-grown diamonds"],
    rank: 69,
    addedRank: -66,
  },  {
    // PRODUCT 70 — perfume-bottle series no. 2: cushion-cut blue lab-grown diamond as the bottle, pavé neck, round diamond stopper; 14k white gold only
    slug: "blue-perfume-bottle-diamond-necklace",
    name: "Blue Diamond Perfume Bottle Necklace",
    price: 1099, // 14K gold, 2 ct, pendant only — shown as "From $1,099"
    type: "Necklaces",
    shape: "Cushion",
    stone: "A classic square-shouldered perfume bottle in polished 14K white gold: a cushion-cut blue lab-grown diamond for the bottle, a pavé diamond neck and a round diamond stopper, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: PERFUME_METALS, // 14K white or yellow gold
    defaultMetal: "14k White Gold",
    carats: PERFUME_CARATS,
    metalCaratPrices: PERFUME_PRICES, // pendant only
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: PERFUME_CHAIN, // optional 14K gold chain, never sold on its own
    images: [
      { src: "/images/catalog/blue-perfume-bottle-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/blue-perfume-bottle-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/blue-perfume-bottle-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/blue-perfume-bottle-diamond-necklace/05-on-body-v3.webp", kind: "on-body" },
    ],
    metalImages: perfumeYellowGold("blue-perfume-bottle-diamond-necklace"),
    details: [
      "Bottle-shaped centre stone: lab-grown diamond, 2 ct or 3 ct",
      "Pendant available in 14K white gold or 14K yellow gold",
      "Round white lab-grown diamond stopper and pavé neck [stone count and total weight — to be provided]",
      "[Pendant size — to be provided]",
      "Pendant only — chain not included",
      "Optional 14K gold chain (16, 18 or 20 in) for $239, available only with the pendant",
    ],
    materials: ["14K white or yellow gold", "Lab-grown diamonds"],
    rank: 70,
    addedRank: -67,
  },  {
    // PRODUCT 71 — perfume-bottle series no. 3: pear-shaped yellow lab-grown diamond (point up) as a teardrop bottle, pavé neck, round diamond stopper; 14k white gold only
    slug: "yellow-perfume-bottle-diamond-necklace",
    name: "Yellow Diamond Perfume Bottle Necklace",
    price: 1099, // 14K gold, 2 ct, pendant only — shown as "From $1,099"
    type: "Necklaces",
    shape: "Pear",
    stone: "A teardrop perfume bottle in polished 14K white gold: a pear-shaped yellow lab-grown diamond for the bottle, a pavé diamond neck and a round diamond stopper, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: PERFUME_METALS, // 14K white or yellow gold
    defaultMetal: "14k White Gold",
    carats: PERFUME_CARATS,
    metalCaratPrices: PERFUME_PRICES, // pendant only
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    chainAddOn: PERFUME_CHAIN, // optional 14K gold chain, never sold on its own
    images: [
      { src: "/images/catalog/yellow-perfume-bottle-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/yellow-perfume-bottle-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/yellow-perfume-bottle-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/yellow-perfume-bottle-diamond-necklace/05-on-body.webp", kind: "on-body" },
    ],
    metalImages: perfumeYellowGold("yellow-perfume-bottle-diamond-necklace"),
    details: [
      "Bottle-shaped centre stone: lab-grown diamond, 2 ct or 3 ct",
      "Pendant available in 14K white gold or 14K yellow gold",
      "Round white lab-grown diamond stopper and pavé neck [stone count and total weight — to be provided]",
      "[Pendant size — to be provided]",
      "Pendant only — chain not included",
      "Optional 14K gold chain (16, 18 or 20 in) for $239, available only with the pendant",
    ],
    materials: ["14K white or yellow gold", "Lab-grown diamonds"],
    rank: 71,
    addedRank: -68,
  },  {
    // PRODUCT 73 — cocktail series, rosé champagne: the 067 champagne flute with a pear-shaped pink lab-grown diamond; 14k yellow gold only
    slug: "pink-champagne-diamond-necklace",
    name: "Pink Diamond Champagne Necklace",
    price: 1299, // lowest carat option
    type: "Necklaces",
    shape: "Pear",
    stone: "A champagne flute in polished 14K yellow gold, filled with a pear-shaped pink lab-grown diamond for a glass of rosé, finished with a pavé diamond rim, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold"], // 14K gold only
    defaultMetal: "14k Yellow Gold",
    carats: Object.keys(COCKTAIL_CARAT_PRICES),
    caratPrices: COCKTAIL_CARAT_PRICES,
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/pink-champagne-diamond-necklace/01-main-v2.webp", kind: "sku" },
      { src: "/images/catalog/pink-champagne-diamond-necklace/01-main-page-v2.webp", kind: "detail" },
      { src: "/images/catalog/pink-champagne-diamond-necklace/02-detail-v2.webp", kind: "detail" },
      { src: "/images/catalog/pink-champagne-diamond-necklace/05-on-body-v2.webp", kind: "on-body" },
    ],
    details: [
      "Pear-shaped pink lab-grown diamond: 2 ct or 3 ct",
      "Pavé white lab-grown diamond rim [stone count and total weight — to be provided]",
      "[Pendant size — to be provided]",
      "Cable chain in 16, 18 or 20 inches",
    ],
    materials: ["14K yellow gold", "Lab-grown diamonds"],
    rank: 73,
    addedRank: -70,
  },  {
    // PRODUCT 74 — open teardrop loop pendant holding a round pink lab-grown diamond (approx. 1 ct) at the bottom, fine cable chain; 14k yellow gold only
    slug: "pink-teardrop-diamond-necklace",
    name: "Pink Diamond Teardrop Necklace",
    price: 899, // lowest option (silver, 1 ct) — shown as "From $899"
    type: "Necklaces",
    shape: "Round",
    stone: "A slim open teardrop cradling a round pink lab-grown diamond at its base, on a fine cable chain, in 925 sterling silver or 14K yellow gold.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold", "925 Sterling Silver"],
    defaultMetal: "14k Yellow Gold",
    carats: TEARDROP_CARATS,
    metalCaratPrices: TEARDROP_PRICES, // chain included
    salePercentOff: 15, // 15% off during the limited-time sale instead of the sitewide 10%
    sizes: NECKLACE_LENGTHS,
    images: [
      { src: "/images/catalog/pink-teardrop-diamond-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/pink-teardrop-diamond-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/pink-teardrop-diamond-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/pink-teardrop-diamond-necklace/05-on-body.webp", kind: "on-body" },
    ],
    metalImages: {
      "925 Sterling Silver": [
        { src: "/images/catalog/pink-teardrop-diamond-necklace/01-main-page-silver.webp", kind: "detail" },
        { src: "/images/catalog/pink-teardrop-diamond-necklace/02-detail-silver.webp", kind: "detail" },
        { src: "/images/catalog/pink-teardrop-diamond-necklace/05-on-body-silver.webp", kind: "on-body" },
      ],
    },
    details: [
      "One round pink lab-grown diamond: 1 ct, 1.5 ct, 2 ct or 3 ct",
      "925 sterling silver or 14K yellow gold",
      "Cable chain included, in the same metal: 16, 18 or 20 in",
      "[Pendant size — to be provided]",
    ],
    materials: ["925 sterling silver or 14K yellow gold", "Lab-grown diamond"],
    rank: 74,
    addedRank: -71,
  },  {
    // PRODUCT 75 — snowflake cluster ring: round centre diamond ringed by eight outward-pointing pear diamonds, split pavé band
    slug: "snowflake-cluster-diamond-ring",
    centerCarat: 1, // main stone weight: turns on Choose Your Diamond
    name: "Snowflake Cluster Diamond Ring",
    price: 1399, // 14K — shown as "From $1,399" (raised $100 on 2026-11-27, was 1,299 / 1,499 in 18K)
    type: "Rings",
    ringStyle: "Statement",
    band: "Split Shank",
    collections: ["engagement-bridal"],
    shape: "Round",
    stone: "A round brilliant lab-grown diamond at the centre of eight pear-shaped lab-grown diamonds, their points turned outward like a snowflake, on a split pavé band. 1 ct centre diamond and approx. 1.46 ct of side diamonds, in 14K or 18K gold.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS, // 14K or 18K, white / yellow / rose gold
    metalPrices: Object.fromEntries(SOLITAIRE_RING_METALS.map((m) => [m, m.startsWith("18k") ? 1399 + RING_18K_OVER_14K : 1399])), // 18K at the ring rule's step
    defaultMetal: "14k White Gold",
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10% (user, 2026-11-27; was 15%)
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/snowflake-cluster-diamond-ring/01-sku-v3.webp", kind: "sku" },
      { src: "/images/catalog/snowflake-cluster-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      // the customer's video of the real ring (white metal), shown in place of a side view; cropped by the 4:5 frame
      {
        src: "/videos/snowflake-cluster-diamond-ring.mp4",
        kind: "video",
        focus: { x: 0.5, y: 0.49 },
        poster: "/images/catalog/snowflake-cluster-diamond-ring/04-video-poster-v2.webp",
      },
      { src: "/images/catalog/snowflake-cluster-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    // No side views. Gold metals swap the three-quarter and on-hand shots; the video shows the white metal ring.
    metalImages: with18k(Object.fromEntries(
      (["yellow-gold", "rose-gold"] as const).map((tone) => [
        tone === "yellow-gold" ? "14k Yellow Gold" : "14k Rose Gold",
        [
          { src: `/images/catalog/snowflake-cluster-diamond-ring/02-three-quarter-${tone}-v2.webp`, kind: "detail" },
          { src: `/images/catalog/snowflake-cluster-diamond-ring/05-on-hand-${tone}.webp`, kind: "on-body" },
        ] as GalleryImage[],
      ]),
    )), // 18K shows the same photos as 14K of each colour
    details: [
      "Made in your choice of 14K or 18K gold",
      "Round brilliant lab-grown centre diamond, 1 ct",
      "Eight pear-shaped lab-grown diamonds in a snowflake cluster and a split pavé band: approx. 1.46 ct total side stones",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["14K or 18K gold", "Lab-grown diamonds"],
    rank: 75,
    addedRank: -74,
  },  {
    // PRODUCT 77 — round centre diamond in six claws, a round side diamond and a tiny-diamond cluster on each shoulder, plain band; 14k or 18k white gold
    slug: "cluster-accent-round-diamond-ring",
    name: "Round Diamond Ring with Cluster Accents",
    price: THREE_STONE_RING_PRICES["14k White Gold"]["1ct"], // priced like the three-stone rings — shown as "From $1,279"
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Round",
    stone: "A round brilliant lab-grown diamond in six claws, flanked on each side by a round lab-grown diamond and a small flower-like cluster of tiny diamonds, on a plain polished band. Center stone from 1 ct; made in 14K or 18K white gold. [Side stone weights — to be provided]",
    stoneGroup: "Diamond",
    // the colour shown in the reference video, in both golds the three-stone pricing covers
    metals: ["14k White Gold", "18k White Gold"],
    metalCaratPrices: THREE_STONE_RING_PRICES,
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF, // a fixed $380 off, so 14K 1 ct sells at exactly $899 (user, 2026-12-06)
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    // New-ring standard: SKU shot (also first in the product-page gallery) + on-hand shot only.
    images: [
      { src: "/images/catalog/cluster-accent-round-diamond-ring/01-sku-v2.webp", kind: "sku" },
      { src: "/images/catalog/cluster-accent-round-diamond-ring/01-sku-v2.webp", kind: "detail" },
      // Real video of the ring (the customer's 86_raw clip, uncut); the 4:5 gallery frame crops it.
      {
        src: "/images/catalog/cluster-accent-round-diamond-ring/06-video-v2.mp4",
        poster: "/images/catalog/cluster-accent-round-diamond-ring/06-video-poster-v3.webp",
        kind: "video",
        focus: { x: 0.55, y: 0.58 },
      },
      { src: "/images/catalog/cluster-accent-round-diamond-ring/05-on-hand.webp", kind: "on-body" },
    ],
    details: [
      "Round brilliant lab-grown centre diamond in six claws, from 1 ct",
      "A round lab-grown side diamond and a cluster of tiny lab-grown diamonds on each shoulder",
      "Plain polished band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["14K or 18K white gold", "Lab-grown diamonds"],
    rank: 77,
    addedRank: -75,
  },













  {
    // PRODUCT 76 — V-shaped (chevron) pavé diamond band crowned with five graduated white pearls, a diamond at each end; 14k white gold
    slug: "pearl-chevron-diamond-ring",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Pearl Chevron Diamond Ring",
    price: 799, // 14K — shown as "From $799"
    type: "Rings",
    ringStyle: "Statement",
    band: "Pavé Band",
    stone: "A gently pointed V band set with pavé lab-grown diamonds, crowned with five graduated white pearls and finished with a diamond at each end. [Pearl size and diamond weight — to be provided]",
    stoneGroup: "Pearl",
    metals: ["14k White Gold", "18k White Gold"], // white gold as shown; 14K or 18K
    metalPrices: { "14k White Gold": 799, "18k White Gold": 799 + RING_18K_OVER_14K }, // 18K at the ring rule's step
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/pearl-chevron-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/pearl-chevron-diamond-ring/02-three-quarter.webp", kind: "detail" },
      // Real video of the ring (cropped, original colour); shows third, after the on-hand photo.
      {
        src: "/images/catalog/pearl-chevron-diamond-ring/06-video-v3.mp4",
        poster: "/images/catalog/pearl-chevron-diamond-ring/06-video-poster-v4.webp",
        kind: "video",
        focus: { x: 0.42, y: 0.5 },
      },
      { src: "/images/catalog/pearl-chevron-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    details: ["[DETAILS — to be provided]"],
    materials: ["14K or 18K white gold", "Cultured pearls", "Lab-grown diamonds"],
    rank: 76,
    addedRank: -73,
  },
  {
    // PRODUCT 78 — halo family, white centre diamond, same halo and pavé band as 007; grid SKU + three-quarter only
    slug: "marquise-halo-diamond-ring",
    name: "Marquise Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Marquise",
    stone: "Marquise diamond, set north-south with V-claws on both points, framed by a halo of diamonds on a pavé band. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-halo-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-halo-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      { src: "/images/catalog/marquise-halo-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    details: haloRingDetails("Marquise"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    hideInShop: true, // only via the Shape selector on the other halo rings (user, 2026-11-11)
    rank: 78,
    addedRank: -76,
  },
  {
    // PRODUCT 79 — halo family, white centre diamond, same halo and pavé band as 007; grid SKU + three-quarter only
    slug: "radiant-halo-diamond-ring",
    name: "Radiant-Cut Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Radiant",
    stone: "Radiant-cut diamond in four claws, framed by a halo of diamonds on a pavé band. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/radiant-halo-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/radiant-halo-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      { src: "/images/catalog/radiant-halo-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    details: haloRingDetails("Radiant"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    hideInShop: true, // only via the Shape selector on the other halo rings (user, 2026-11-11)
    rank: 79,
    addedRank: -77,
  },
  {
    // PRODUCT 80 — halo family, white centre diamond, same halo and pavé band as 007; grid SKU + three-quarter only
    slug: "cushion-halo-diamond-ring",
    name: "Cushion-Cut Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Cushion",
    stone: "Cushion-cut diamond in four claws, framed by a halo of diamonds on a pavé band. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/cushion-halo-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/cushion-halo-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      { src: "/images/catalog/cushion-halo-diamond-ring/05-on-hand-lux.webp", kind: "on-body" },
    ],
    details: haloRingDetails("Cushion"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    hideInShop: true, // only via the Shape selector on the other halo rings (user, 2026-11-11)
    rank: 80,
    addedRank: -78,
  },
  {
    // PRODUCT 81 — halo family, white centre diamond, same halo and pavé band as 007; grid SKU + three-quarter only
    slug: "asscher-halo-diamond-ring",
    name: "Asscher-Cut Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Asscher",
    stone: "Asscher-cut diamond in four claws, framed by a halo of diamonds on a pavé band. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/asscher-halo-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/asscher-halo-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      { src: "/images/catalog/asscher-halo-diamond-ring/05-on-hand.webp", kind: "on-body" },
    ],
    details: haloRingDetails("Asscher"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    hideInShop: true, // only via the Shape selector on the other halo rings (user, 2026-11-11)
    rank: 81,
    addedRank: -79,
  },
  {
    // PRODUCT 82 — halo family, white centre diamond, same halo and pavé band as 007; grid SKU + three-quarter only
    slug: "princess-halo-diamond-ring",
    name: "Princess-Cut Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Princess",
    stone: "Princess-cut diamond in four corner claws, framed by a halo of diamonds on a pavé band. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/princess-halo-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/princess-halo-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      { src: "/images/catalog/princess-halo-diamond-ring/05-on-hand-v2.webp", kind: "on-body" },
    ],
    details: haloRingDetails("Princess"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    rank: 82,
    addedRank: -80,
  },
  {
    // PRODUCT 83 — halo family, white centre diamond, same halo and pavé band as 007; grid SKU + three-quarter only
    slug: "heart-halo-diamond-ring",
    name: "Heart Halo Diamond Ring",
    price: HALO_RING_PRICES["14k White Gold"]["1ct"], // lowest option — shown as "From $1,199"
    type: "Rings",
    ringStyle: "Halo",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    shapeGroup: "halo-diamond-ring",
    shape: "Heart",
    stone: "Heart-shaped diamond with a V-claw at the point, framed by a halo of diamonds on a pavé band. Lab-grown, center stone from 1 ct (D, VVS2, IGI), approx. 0.40 ct side stones.",
    stoneGroup: "Diamond",
    metals: SOLITAIRE_RING_METALS,
    metalCaratPrices: HALO_RING_PRICES,
    salePercentOff: HALO_RING_SALE,
    defaultMetal: "14k White Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/heart-halo-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/heart-halo-diamond-ring/02-three-quarter-v2.webp", kind: "detail" },
      // clean white studio bridal on-hand shot (white gold ring)
      { src: "/images/catalog/heart-halo-diamond-ring/05-on-hand.webp", kind: "on-body" },
    ],
    details: haloRingDetails("Heart"),
    materials: ["14K or 18K gold", "Lab-grown diamonds: IGI-certified center stone and approx. 0.40 ct side stones"],
    rank: 83,
    addedRank: -81,
  },
  {
    // PRODUCT 90 — angel wing bracelet, yellow pear drop (the pink bracelet's photos with the stone recoloured)
    slug: "yellow-diamond-angel-wing-bracelet",
    name: "Yellow Diamond Angel Wing Bracelet",
    price: 1599, // 14K yellow gold, 2 ct — shown as "From $1,599" (silver dropped 2026-11-13)
    type: "Bracelets",
    stone: "Pavé-set angel wings in white lab-grown diamonds, with a 2 ct or 3 ct yellow pear-shaped lab-grown diamond drop under a round diamond, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k Yellow Gold"], // 14K yellow gold only (silver dropped 2026-11-13)
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k Yellow Gold": 1599 }),
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    defaultMetal: "14k Yellow Gold",
    sizes: BRACELET_LENGTHS,
    images: [
      { src: "/images/catalog/yellow-diamond-angel-wing-bracelet/01-main-yellow-gold.webp", kind: "sku" },
      { src: "/images/catalog/yellow-diamond-angel-wing-bracelet/01-main-page-yellow-gold.webp", kind: "detail" },
      { src: "/images/catalog/yellow-diamond-angel-wing-bracelet/05-on-body-v2.webp", kind: "on-body" },
    ],
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped yellow lab-grown diamond",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Fine cable chain with a spring-ring clasp",
    ],
    materials: ["14K yellow gold", "Lab-grown diamonds"],
    rank: 90,
    addedRank: -88,
  },
  {
    // PRODUCT 91 — angel wing necklace, light blue pear drop, white metals only (the pink necklace's
    // white-metal photos with the stone recoloured)
    slug: "blue-diamond-angel-wing-necklace",
    name: "Blue Diamond Angel Wing Necklace",
    price: 1699, // 14K white gold, 2 ct — shown as "From $1,699" (silver dropped, +$200 on 2026-11-13)
    type: "Necklaces",
    shape: "Pear",
    stone: "Pavé-set angel wings in white lab-grown diamonds, with a 2 ct or 3 ct light blue pear-shaped lab-grown diamond drop.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold"], // blue pieces: white metal only (silver dropped 2026-11-13)
    defaultMetal: "14k White Gold",
    sizes: NECKLACE_LENGTHS,
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k White Gold": 1699 }),
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    images: [
      { src: "/images/catalog/blue-diamond-angel-wing-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/blue-diamond-angel-wing-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/blue-diamond-angel-wing-necklace/02-detail.webp", kind: "detail" },
      { src: "/images/catalog/blue-diamond-angel-wing-necklace/05-on-body.webp", kind: "on-body" },
    ],
    details: wingDetails("light blue"),
    materials: ["14K white gold", "Lab-grown diamonds"],
    rank: 91,
    addedRank: -89,
  },
  {
    // PRODUCT 92 — angel wing bracelet, light blue pear drop, white metals only
    slug: "blue-diamond-angel-wing-bracelet",
    name: "Blue Diamond Angel Wing Bracelet",
    price: 1599, // 14K white gold, 2 ct — shown as "From $1,599" (silver dropped 2026-11-13)
    type: "Bracelets",
    stone: "Pavé-set angel wings in white lab-grown diamonds, with a 2 ct or 3 ct light blue pear-shaped lab-grown diamond drop under a round diamond, on a fine cable chain.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold"], // 14K white gold only (silver dropped 2026-11-13)
    defaultMetal: "14k White Gold",
    sizes: BRACELET_LENGTHS,
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k White Gold": 1599 }),
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    images: [
      { src: "/images/catalog/blue-diamond-angel-wing-bracelet/01-main.webp", kind: "sku" },
      { src: "/images/catalog/blue-diamond-angel-wing-bracelet/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/blue-diamond-angel-wing-bracelet/05-on-body.webp", kind: "on-body" },
    ],
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped light blue lab-grown diamond",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Fine cable chain with a spring-ring clasp",
    ],
    materials: ["14K white gold", "Lab-grown diamonds"],
    rank: 92,
    addedRank: -90,
  },
  {
    // PRODUCT 93 — angel wing stud earrings, light blue pear drop, white metals only
    slug: "blue-diamond-angel-wing-stud-earrings",
    name: "Blue Diamond Angel Wing Stud Earrings",
    price: 1499, // 14K gold, 2 ct — shown as "From $1,499" (silver dropped, +$100 on 2026-11-13)
    type: "Earrings",
    shape: "Pear",
    stone: "Pavé-set angel wings in white lab-grown diamonds with a round diamond at the centre and a 2 ct or 3 ct light blue pear-shaped lab-grown diamond drop on each earring. The price is for a single earring; add two for a pair.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold"], // 14K gold only (silver dropped 2026-11-13)
    defaultMetal: "14k White Gold",
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k White Gold": 1499 }),
    priceUnit: "single earring", // priced per earring, not per pair
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    images: [
      { src: "/images/catalog/blue-diamond-angel-wing-stud-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/blue-diamond-angel-wing-stud-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/blue-diamond-angel-wing-stud-earrings/05-on-ear-v3.webp", kind: "on-body" },
    ],
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped light blue lab-grown diamond on each earring",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Price is for a single earring (add 2 for a pair)",
    ],
    materials: ["14K white gold", "Lab-grown diamonds"],
    rank: 93,
    addedRank: -91,
  },
  {
    // PRODUCT 94 — angel wing drop earrings, light blue pear drop, white metals only
    slug: "blue-diamond-angel-wing-drop-earrings",
    name: "Blue Diamond Angel Wing Drop Earrings",
    price: 1599, // 14K gold, 2 ct — shown as "From $1,599" (silver dropped 2026-11-13)
    type: "Earrings",
    shape: "Pear",
    stone: "A round lab-grown diamond stud and a bezel-set diamond on a fine chain, leading to pavé-set angel wings in white lab-grown diamonds with a 2 ct or 3 ct light blue pear-shaped lab-grown diamond drop on each earring. The price is for a single earring; add two for a pair.",
    stoneGroup: "Diamond",
    metals: ["14k White Gold"], // 14K gold only (silver dropped 2026-11-13)
    defaultMetal: "14k White Gold",
    carats: WING_CARATS,
    metalCaratPrices: wingCaratPrices({ "14k White Gold": 1599 }),
    priceUnit: "single earring", // priced per earring, not per pair
    salePercentOff: 25, // 25% off during the limited-time sale instead of the sitewide 10%
    images: [
      { src: "/images/catalog/blue-diamond-angel-wing-drop-earrings/01-main.webp", kind: "sku" },
      { src: "/images/catalog/blue-diamond-angel-wing-drop-earrings/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/blue-diamond-angel-wing-drop-earrings/05-on-ear-v3.webp", kind: "on-body" },
    ],
    details: [
      "Center stone: 2 ct or 3 ct pear-shaped light blue lab-grown diamond on each earring",
      "Angel wings pavé-set with white lab-grown diamonds",
      "Round diamond stud with a bezel-set diamond on a fine chain",
      "Price is for a single earring (add 2 for a pair)",
    ],
    materials: ["14K white gold", "Lab-grown diamonds"],
    rank: 94,
    addedRank: -92,
  },
  {
    // PRODUCT 100 — classic tennis necklace in 925 sterling silver with round lab-grown moissanite (user, 2026-12-10)
    slug: "classic-moissanite-tennis-necklace",
    name: "Classic Moissanite Tennis Necklace",
    price: MOISSANITE_TENNIS_PRICES["2 mm"], // lowest width — shown as "From $399" on sale
    type: "Necklaces",
    shape: "Round",
    stone: "A continuous line of round brilliant-cut lab-grown moissanite, D colour and VVS1 clarity, each stone in a four-prong setting, in 925 sterling silver. Choose a 2, 3, 4 or 5 mm strand.",
    stoneGroup: "Moissanite",
    metals: ["925 Sterling Silver"],
    defaultMetal: "925 Sterling Silver",
    carats: MOISSANITE_TENNIS_WIDTHS,
    caratLabel: "Width",
    caratPrices: MOISSANITE_TENNIS_PRICES,
    hideCaratTotal: true,
    sizes: MOISSANITE_TENNIS_LENGTHS,
    caratSizeSurcharges: MOISSANITE_TENNIS_LENGTH_SURCHARGES,
    optionsNote: "Each extra 5 cm of length adds 5% to the price.",
    salePercentOff: 20, // 20% off during the limited-time sale instead of the sitewide 10%
    images: [
      { src: "/images/catalog/classic-moissanite-tennis-necklace/01-main.webp", kind: "sku" },
      { src: "/images/catalog/classic-moissanite-tennis-necklace/01-main-page.webp", kind: "detail" },
      { src: "/images/catalog/classic-moissanite-tennis-necklace/02-detail.webp", kind: "detail" },
      // Two on-body shots (2026-12-10): black tank selfie edited from the user's photo; layered strands re-shot in the
      // user's close-up reference mood (camel fur, deeper skin, no hard shadow — the reference itself was blocked by moderation), then colour-graded in
      // post to the reference's warm, soft film look (LAB skin-tone transfer + highlight bloom + fine grain, 2026-12-11).
      { src: "/images/catalog/classic-moissanite-tennis-necklace/05-on-body-v2.webp", kind: "on-body" },
      { src: "/images/catalog/classic-moissanite-tennis-necklace/06-on-body-layered-v4.webp", kind: "on-body" },
      // Width comparison chart (2–5 mm strands) from the user, background changed to pale pink (2026-12-10).
      { src: "/images/catalog/classic-moissanite-tennis-necklace/03-width-chart.webp", kind: "detail" },
    ],
    details: [
      "Round brilliant-cut lab-grown moissanite",
      "D colour, VVS1 clarity",
      "Diamond-like brilliance and sparkle",
      "925 sterling silver",
      "Waterproof, hypoallergenic and tarnish resistant",
      "GRA-certified moissanite; certificate provided with purchase",
      "Strand widths: 2 mm, 3 mm, 4 mm or 5 mm",
      "Lengths: 45 cm, 50 cm or 55 cm",
    ],
    materials: ["925 sterling silver", "Lab-grown moissanite"],
    rank: 100,
    addedRank: -98,
  },
  {
    // PRODUCT 101 — pear moissanite wave ring set (user, 2026-12-10): three wave rings worn together.
    // Photos are the user's own: the supplier still life (SKU) and two of the user's on-hand photos, cropped
    // to the catalogue sizes, no generated images. v2 (2026-12-10): the centre stone was brightened in place
    // (less colour cast, more contrast and facet sharpness inside a feathered mask); nothing else was touched.
    slug: "pear-moissanite-wave-ring-set",
    name: "Pear Moissanite Wave Ring Set",
    price: 169, // list price for the set, either plating; the sale price is exactly $119 (user, 2026-12-16; was $109, before that $129)
    saleUsdOff: 50, // sale price $119 (user, 2026-12-16)
    type: "Rings",
    ringStyle: "Statement",
    shape: "Pear",
    stone: "A 1.5 ct pear-shaped lab-grown moissanite, D colour, in three claws on a wave band, worn with a pavé wave band and a plain wave band. Sold as a set of three rings, in 925 sterling silver plated in 18K yellow or white gold.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["18k Yellow Gold over Sterling Silver", "18k White Gold over Sterling Silver"],
    defaultMetal: "18k Yellow Gold over Sterling Silver",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/pear-moissanite-wave-ring-set/01-sku-v2.webp", kind: "sku" },
      { src: "/images/catalog/pear-moissanite-wave-ring-set/01-sku-v2.webp", kind: "detail" }, // the set itself opens the product page gallery
      { src: "/images/catalog/pear-moissanite-wave-ring-set/05-on-hand-01-v2.webp", kind: "on-body" },
      { src: "/images/catalog/pear-moissanite-wave-ring-set/05-on-hand-02-v2.webp", kind: "on-body" },
    ],
    details: [
      "Sold as a set of three rings: pear solitaire, pavé wave band and plain wave band",
      "Centre stone: pear-shaped lab-grown moissanite, 1.5 ct",
      "Centre stone colour: D",
      "Pavé wave band set with small round stones [stone type — to be confirmed]",
      "925 sterling silver, plated in 18K yellow gold or 18K white gold",
      "Photos show the yellow gold set with the pavé band in white gold",
      "All three rings come in the same size",
    ],
    materials: ["925 sterling silver, 18K yellow or white gold plated", "Lab-grown moissanite"],
    rank: 101,
    addedRank: -99,
  },
  {
    // PRODUCT 103, the Rosalind — vintage-style marquise lab-grown centre diamond, a light pink trillion diamond on
    // each side (origin not stated, user 2026-12-14) and a scattered cluster of tiny round diamonds, leaf-engraved
    // shoulders, plain band; yellow gold only (the colour in the user's reference). New-ring standard: SKU shot
    // (also first in the gallery) + on-hand shot. Its own prices: ROSALIND_RING_PRICES, 30% off.
    slug: "marquise-pink-trillion-diamond-ring",
    name: "The Rosalind Marquise Diamond Ring",
    price: ROSALIND_RING_PRICES["9k Yellow Gold"]["1ct"], // shown as "From $1,856", $1,299 after the 30%
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A marquise-cut lab-grown diamond set north-south in fine claws, flanked by a light pink trillion-cut diamond on each side and a scattered starburst cluster of tiny round diamonds, on a slim band with leaf-engraved shoulders. Center stone from 1 ct; made in 9K, 14K or 18K yellow gold. [Side stone weights — to be provided]",
    stoneGroup: "Diamond",
    metals: ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"],
    metalCaratPrices: ROSALIND_RING_PRICES,
    salePercentOff: ROSALIND_SALE_PERCENT_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-pink-trillion-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-pink-trillion-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/marquise-pink-trillion-diamond-ring/05-on-hand-v3.webp", kind: "on-body" },
      // white velvet ring box held up in sunlight (user's reference composition, 2026-12-14); kind "on-body" so it
      // fills its panel like the hand shot instead of sitting inset like a product shot
      { src: "/images/catalog/marquise-pink-trillion-diamond-ring/02-box-v12.webp", kind: "on-body" },
    ],
    // Details as one short paragraph in the style of the user's reference (2026-12-14), then the pricing note.
    details: [
      "The Rosalind features a marquise lab-grown center stone set north-south in fine claws, paired with a light pink trillion-cut diamond on each side for a soft, vintage-inspired touch of color. A scattered starburst of tiny accent diamonds and leaf-engraved shoulders add a subtle touch of sparkle and timeless charm.",
      "The price includes the lab-grown center diamond from 1 ct and may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown marquise center diamond", "Pink trillion-cut diamonds and round accent diamonds"],
    rank: -293, // shown first (user, 2026-12-14)
    addedRank: -293,
  },
  // ---- Ring stacks (user, 2026-12-14, after a Pride Diamonds "viral ring stacks" reference) ----
  // Three rings designed to be worn together, each sold on its own and together as a stack (data/stacks.ts,
  // /stacks). Yellow gold only (the colour in the reference). Band prices are an assumption — to be confirmed.
  // Designs follow the reference exactly (user, 2026-12-14); SKU shots only for now, no on-hand photos yet.
  // The set is the Aurelia Ring Stack (fourth product below); the Ring Stacks section is /stacks. Details below
  // follow the reference listing: 1 ct D VS1 oval, 1.8 mm engraved band; 1.6 mm chevron band pavé-set along
  // half its length (50% eternity); crown band shown in 14K yellow gold.
  {
    // PRODUCT 104 — the engagement ring of the oval crown stack: oval centre diamond in four claws, three small
    // round diamonds on each shoulder, hand-engraved wheat pattern down a slim band. Priced like the
    // three-stone / side-stone rings (14K 1 ct $1,279, sold at $899). SKU shot only for now.
    slug: "oval-hand-engraved-diamond-ring",
    name: "Oval Hand-Engraved Diamond Ring",
    price: OVAL_HAND_ENGRAVED_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option — shown as "From $919"; $799 as part of the set
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Oval",
    stone: "An oval-cut lab-grown diamond in four claws, with three small round lab-grown diamonds on each shoulder and a hand-engraved wheat pattern running down the slim band. Lab-grown diamond, from 1 ct. Worn on its own or with the chevron pavé band and the marquise leaf crown band as a stack.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: OVAL_HAND_ENGRAVED_RING_PRICES_9K,
    setPrices: OVAL_HAND_ENGRAVED_SET_PRICES_9K, // 9K 1 ct $799 with a band (user, 2026-12-16)
    saleExempt: true, // no sale of its own: list price alone, set price in the stack
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/oval-hand-engraved-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/oval-hand-engraved-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/oval-hand-engraved-diamond-ring/03-profile.webp", kind: "detail" }, // side view along the engraved band (user, 2026-12-14)
    ],
    details: [
      "Centre stone: oval-cut lab-grown diamond, D colour, VS1 clarity, from 1 ct",
      "Set north-south in four claws",
      "Three small round lab-grown diamonds on each shoulder",
      "Hand-engraved wheat pattern with milgrain edges along the band",
      "Band width: 1.8 mm",
      "Part of the Aurelia Ring Stack, with the Chevron Pavé Band and the Marquise Leaf Crown Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: -294, // shown first (user, 2026-12-14)
    addedRank: -294,
  },
  {
    // PRODUCT 105 — the chevron band of the stack: a slim V-shaped band, pavé-set with small round diamonds along
    // the top half, that sits under the oval ring. List $699 in 14K, $899 in 18K; sold at a fixed $150 off ($549).
    slug: "chevron-pave-diamond-band",
    name: "Chevron Pavé Diamond Band",
    price: CHEVRON_BAND_PRICES["9k Yellow Gold"], // 9K, the lowest option — $597 alone, $519 as part of a set (user, 2026-12-16)
    metalPrices: CHEVRON_BAND_PRICES,
    setPrices: CHEVRON_BAND_SET_PRICES,
    saleExempt: true,
    type: "Rings",
    ringStyle: "Pavé",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    stone: "A slim V-shaped band, pavé-set with small round lab-grown diamonds along the top half, shaped to sit under an engagement ring. Worn on its own, with the Oval Hand-Engraved Diamond Ring, or as the middle ring of the stack.",
    stoneGroup: "Diamond",
    metals: ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"],
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/chevron-pave-diamond-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/chevron-pave-diamond-band/01-sku.webp", kind: "detail" },
    ],
    details: [
      "V-shaped band, pavé-set with small round lab-grown diamonds along half its length (50% eternity)",
      "Band width: 1.6 mm",
      "The V is shaped to sit flush under an engagement ring",
      "Part of the Aurelia, Rosalie and Juliette Ring Stacks",
      "Also part of the Juliette Ring Stack, with the Round Ivy Vine Diamond Ring and the Fairy Blossom Diamond Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 104,
    addedRank: -102,
  },
  {
    // PRODUCT 106 — the crown band of the stack: a contoured band that rises to a point, set with a marquise diamond
    // at the peak between two engraved gold leaves, a marquise diamond and a small round diamond on each side, and
    // milgrain scrollwork. List $899 in 14K, $1,099 in 18K; sold at a fixed $200 off ($699).
    slug: "marquise-leaf-crown-diamond-band",
    name: "Marquise Leaf Crown Diamond Band",
    price: CROWN_BAND_PRICES["9k Yellow Gold"], // 9K, the lowest option — $804 alone, $699 as part of the set (user, 2026-12-16)
    metalPrices: CROWN_BAND_PRICES,
    setPrices: CROWN_BAND_SET_PRICES,
    saleExempt: true,
    type: "Rings",
    ringStyle: "Statement",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A contoured band that rises to a point, set with a marquise-cut lab-grown diamond at the peak between two engraved gold leaves, a marquise diamond and a small round diamond on each side, and milgrain scrollwork along the curve. Worn on its own, under an engagement ring, or as the bottom ring of the stack.",
    stoneGroup: "Diamond",
    metals: ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"],
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/marquise-leaf-crown-diamond-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-leaf-crown-diamond-band/01-sku.webp", kind: "detail" },
    ],
    details: [
      "Contoured crown band with a marquise-cut lab-grown diamond at the peak, between two engraved gold leaves",
      "A marquise and a small round lab-grown diamond on each side, joined by openwork scrolls with milgrain",
      "The curve is shaped to sit flush under an engagement ring",
      "Shown in 14K yellow gold",
      "Part of the Aurelia Ring Stack, with the Oval Hand-Engraved Diamond Ring and the Chevron Pavé Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 105,
    addedRank: -103,
  },
  {
    // PRODUCT 107 — the Aurelia Ring Stack: the three rings above sold as one set (user, 2026-12-14). Its page
    // shows the stack configurator (StackSet) in place of the usual options, so each ring goes into the bag as
    // its own line at its own price and sale; the prices here are the sums (14K 1 ct: $2,877 list, $2,147 sale),
    // so the grid card and the price line read "From $2,147".
    slug: "aurelia-ring-stack",
    name: "Aurelia Ring Stack",
    stack: "aurelia",
    price: AURELIA_STACK_PRICES["9k Yellow Gold"]["1ct"],
    type: "Rings",
    collections: ["engagement-bridal"],
    shape: "Oval",
    stone: "Three rings designed to be worn together: the Oval Hand-Engraved Diamond Ring (oval lab-grown diamond, D colour, VS1 clarity, from 1 ct, on a hand-engraved band) between the Chevron Pavé Band above it and the Marquise Leaf Crown Band below. Each ring is also sold on its own.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: AURELIA_STACK_PRICES,
    setPrices: AURELIA_STACK_SET_PRICES,
    saleUsdOff: AURELIA_STACK_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/stacks/aurelia/01-sku-v2.webp", kind: "sku" },
      { src: "/images/stacks/aurelia/01-sku-v2.webp", kind: "detail" },
    ],
    details: [
      "Three rings: Oval Hand-Engraved Diamond Ring, Chevron Pavé Band and Marquise Leaf Crown Band",
      "Worn from the fingertip down: the oval ring, the chevron band hugging under its setting, then the crown band",
      "Centre stone: oval-cut lab-grown diamond, D colour, VS1 clarity, from 1 ct",
      "Every ring made in the same metal and ring size; open a ring to choose it differently",
      "Each ring can be bought on its own",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 106,
    addedRank: -104,
  },
  {
    // PRODUCT 108 — first ring of the Rosalie Ring Stack (user, 2026-12-14): marquise centre stone on gold vine
    // shoulders. Priced like the other engagement ring with side stones (THREE_STONE_RING_PRICES).
    slug: "marquise-vine-diamond-ring",
    name: "Marquise Vine Diamond Ring",
    price: MARQUISE_VINE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option — $849 after the fixed $380 off
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A marquise-cut lab-grown diamond held in claws, with curling gold vines on each shoulder carrying small marquise and round lab-grown diamonds, on a slim polished band with a vintage feel. Lab-grown diamond, from 1 ct. Worn on its own or as the top ring of the Rosalie stack.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: MARQUISE_VINE_RING_PRICES_9K, // $849 in 9K (user, 2026-12-16)
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-vine-diamond-ring/01-sku-v3.webp", kind: "sku" },
      { src: "/images/catalog/marquise-vine-diamond-ring/01-sku-v3.webp", kind: "detail" },
      { src: "/images/catalog/marquise-vine-diamond-ring/02-detail-v3.webp", kind: "detail" },
    ],
    details: [
      "Centre stone: marquise-cut lab-grown diamond, D colour, VS1 clarity, from 1 ct",
      "Set north-south in claws",
      "Gold vine shoulders with small marquise and round lab-grown diamonds",
      "Slim polished band",
      "Part of the Rosalie Ring Stack, with the Chevron Pavé Band and the Pink & Purple Sapphire Blossom Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: -295, // shown first (user, 2026-12-14)
    addedRank: -295,
  },
  {
    // PRODUCT 110
    slug: "sapphire-blossom-band",
    name: "Pink & Purple Sapphire Blossom Band",
    price: BLOSSOM_BAND_PRICES["9k Yellow Gold"], // 9K, the lowest option
    metalPrices: BLOSSOM_BAND_PRICES,
    saleUsdOff: 200,
    type: "Rings",
    ringStyle: "Statement",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    stone: "A V-shaped crown band with milgrain edges and curling gold scrolls, set with small round purple and pink sapphires around a pointed gold bud. Worn on its own or as the bottom ring of the Rosalie stack.",
    stoneGroup: "Sapphire",
    metals: ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"],
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/sapphire-blossom-band/01-sku-v3.webp", kind: "sku" },
      { src: "/images/catalog/sapphire-blossom-band/01-sku-v3.webp", kind: "detail" },
    ],
    details: [
      "Contoured V band with milgrain edges and openwork scrolls",
      "Small round purple sapphires, with pink sapphire leaves beside a pointed gold bud",
      "Band width: 1.6 mm",
      "Part of the Rosalie Ring Stack, with the Marquise Vine Diamond Ring and the Chevron Pavé Band",
      "Colour may vary slightly from stone to stone.",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Pink and purple sapphires"],
    rank: 109,
    addedRank: -108,
  },
  {
    // PRODUCT 111 — the Rosalie Ring Stack: the three rings above as one set. Same ring prices as the Aurelia
    // stack (engagement ring + $699 chevron + $899 crown band), so its price table and sale are shared.
    slug: "rosalie-ring-stack",
    name: "Rosalie Ring Stack",
    stack: "rosalie",
    price: ROSALIE_STACK_PRICES["9k Yellow Gold"]["1ct"],
    type: "Rings",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "Three rings designed to be worn together: the Marquise Vine Diamond Ring (marquise lab-grown diamond, D colour, VS1 clarity, from 1 ct), the Chevron Pavé Band beneath it and the Pink & Purple Sapphire Blossom Band below. Each ring is also sold on its own.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: ROSALIE_STACK_PRICES,
    saleUsdOff: STACK_WITH_CHEVRON_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/stacks/rosalie/01-sku-v5.webp", kind: "sku" },
      { src: "/images/stacks/rosalie/01-sku-v5.webp", kind: "detail" },
    ],
    details: [
      "Three rings: Marquise Vine Diamond Ring, Chevron Pavé Band and Pink & Purple Sapphire Blossom Band",
      "Worn from the fingertip down: the marquise ring, the chevron band, then the sapphire blossom band",
      "Centre stone: marquise-cut lab-grown diamond, D colour, VS1 clarity, from 1 ct",
      "Every ring made in the same metal and ring size; open a ring to choose it differently",
      "Each ring can be bought on its own",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds", "Pink and purple sapphires"],
    rank: 110,
    addedRank: -109,
  },
  // ---------- Isabelle Ring Stack (user, 2026-12-14, PBD "Georgia Marquise Pave Lace Set" reference) ----------
  // Four products like the Aurelia stack: three rings and the set. SKU shots only (the marquise ring also gets the
  // reference's side view); yellow gold, the colour in the reference, with a vintage hand-engraved / beaded feel.
  // Details written as a short paragraph in the user's reference style (2026-12-14).
  {
    // PRODUCT 112 — the engagement ring of the stack: marquise centre diamond set north-south in six fine claws inside
    // a milgrain-edged gallery frame, slim band hand-engraved with scrolling foliage and milgrain edges. Priced like
    // the Aurelia ring (three-stone pricing: 14K 1 ct $1,279, sold at $899).
    slug: "marquise-hand-engraved-diamond-ring",
    name: "Marquise Hand-Engraved Diamond Ring",
    price: MARQUISE_HAND_ENGRAVED_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option — shown as "From $1,229", $849 after the fixed $380 off
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A marquise-cut lab-grown diamond set north-south in six fine claws, framed by a milgrain edge, on a slim band hand-engraved with scrolling foliage. Lab-grown diamond, from 1 ct. Worn on its own or with the Classic Pavé Band and the Beaded Lace Band as a stack.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: MARQUISE_HAND_ENGRAVED_RING_PRICES_9K, // $150 down (user, 2026-12-16)
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-hand-engraved-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-hand-engraved-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/marquise-hand-engraved-diamond-ring/03-profile.webp", kind: "detail" }, // side view along the engraved band, as in the reference
    ],
    details: [
      "The Marquise Hand-Engraved Ring features a marquise center stone set north-south in six fine claws and framed by a delicate milgrain edge, paired with a hand-engraved band for vintage-inspired detail. Scrolling foliage and milgrain borders run the length of the band for a subtle touch of heirloom charm.",
      "Band width: 2.0 mm",
      "Part of the Isabelle Ring Stack, with the Classic Pavé Band and the Beaded Lace Band",
      "The price includes the lab-grown center diamond from 1 ct and may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: -296, // shown first (user, 2026-12-14)
    addedRank: -296,
  },
  {
    // PRODUCT 113 — the pavé band of the stack: a slim 1.8 mm band pavé-set with one row of small round diamonds
    // along its top half (50% eternity). List $649 in 14K, $849 in 18K; sold at a fixed $150 off ($499).
    slug: "classic-pave-diamond-band",
    name: "Classic Pavé Diamond Band",
    price: CLASSIC_PAVE_BAND_PRICES["9k Yellow Gold"], // 9K, the lowest option
    metalPrices: CLASSIC_PAVE_BAND_PRICES,
    saleUsdOff: 150,
    type: "Rings",
    ringStyle: "Pavé",
    band: "Pavé Band",
    collections: ["engagement-bridal"],
    stone: "A slim 1.8 mm band, pavé-set with a single row of small round lab-grown diamonds along the top half. Worn on its own, with the Marquise Hand-Engraved Diamond Ring, or as the middle ring of the stack.",
    stoneGroup: "Diamond",
    metals: ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"],
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/classic-pave-diamond-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/classic-pave-diamond-band/01-sku.webp", kind: "detail" },
    ],
    details: [
      "The Classic Pavé Band features a single row of small round diamonds pavé-set along half the band (50% eternity), with the lower half left in polished gold so it sits comfortably on the finger. A slim 1.8 mm profile that pairs with any engagement ring.",
      "Band width: 1.8 mm",
      "Part of the Isabelle Ring Stack, with the Marquise Hand-Engraved Diamond Ring and the Beaded Lace Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 112,
    addedRank: -111,
  },
  {
    // PRODUCT 114 — the lace band of the stack: a 3.3 mm band whose top half is an openwork row of tiny gold-bead
    // arches with a few small round diamonds set between them. List $749 in 14K, $949 in 18K; sold at $150 off ($599).
    slug: "beaded-lace-diamond-band",
    name: "Beaded Lace Diamond Band",
    price: BEADED_LACE_BAND_PRICES["9k Yellow Gold"], // 9K, the lowest option
    metalPrices: BEADED_LACE_BAND_PRICES,
    saleUsdOff: 150,
    type: "Rings",
    ringStyle: "Statement",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    stone: "A 3.3 mm band with an openwork lace of tiny gold beads along the top half, a few small round lab-grown diamonds set between the arches. Worn on its own, under an engagement ring, or as the bottom ring of the stack.",
    stoneGroup: "Diamond",
    metals: ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"],
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/beaded-lace-diamond-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/beaded-lace-diamond-band/01-sku.webp", kind: "detail" },
    ],
    details: [
      "The Beaded Lace Band features an openwork lace of tiny gold beads forming a row of arches along the top of the band, with small round diamonds set between them for a subtle touch of sparkle. Its vintage, hand-finished texture pairs with the Marquise Hand-Engraved Ring and the Classic Pavé Band.",
      "Band width: 3.3 mm",
      "Part of the Isabelle Ring Stack, with the Marquise Hand-Engraved Diamond Ring and the Classic Pavé Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 113,
    addedRank: -112,
  },
  {
    // PRODUCT 115 — the Isabelle Ring Stack: the three rings above sold as one set. Its page shows the stack
    // configurator (StackSet); the prices here are the sums (14K 1 ct: $2,677 list, $1,997 sale), so the grid card
    // and the price line read "From $1,997". SKU shot only (user, 2026-12-14).
    slug: "isabelle-ring-stack",
    name: "Isabelle Ring Stack",
    stack: "isabelle",
    price: ISABELLE_STACK_PRICES["9k Yellow Gold"]["1ct"],
    type: "Rings",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "Three rings designed to be worn together: the Marquise Hand-Engraved Diamond Ring (marquise lab-grown diamond from 1 ct on a hand-engraved band) above the Classic Pavé Band and the Beaded Lace Band. Each ring is also sold on its own.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: ISABELLE_STACK_PRICES,
    saleUsdOff: ISABELLE_STACK_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/stacks/isabelle/01-sku-v3.webp", kind: "sku" },
      { src: "/images/stacks/isabelle/01-sku-v3.webp", kind: "detail" },
    ],
    details: [
      "The Isabelle Ring Stack features the Marquise Hand-Engraved Diamond Ring worn at the fingertip, the slim Classic Pavé Band hugging beneath it and the Beaded Lace Band at the base: hand-engraved scrolls, a line of pavé diamonds and a row of beaded arches, all in warm yellow gold for a vintage-inspired set.",
      "Centre stone: marquise-cut lab-grown diamond, from 1 ct",
      "Every ring made in the same metal and ring size; open a ring to choose it differently",
      "Each ring can be bought on its own",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 114,
    addedRank: -113,
  },
  // ---- Juliette Ring Stack (user, 2026-12-14): round ivy-vine engagement ring, the existing Chevron Pavé Diamond
  // Band (same design as the reference's chevron band, so not made again) and a diamond Fairy Blossom band.
  // Designs and gold colour follow the user's reference photos strictly (soft, light 14K yellow gold, measured
  // against the reference: hue ≈ 38°, sat ≈ 0.36); SKU shots only, plus one detail shot of the engagement ring.
  {
    // PRODUCT 116 — round brilliant centre diamond in six claws, a marquise diamond in a curled milgrain gold leaf on
    // each side, twisted ivy-vine band with milgrain beading. Priced like the other stack engagement rings.
    slug: "round-ivy-vine-diamond-ring",
    name: "Round Ivy Vine Diamond Ring",
    price: ROUND_IVY_VINE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option — $799 after the fixed $380 off
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Round",
    stone: "A round brilliant lab-grown diamond held high in six claws, with a marquise-cut lab-grown diamond cradled in a curled milgrain gold leaf on each side, on a twisted ivy-vine band edged with fine milgrain beading. Lab-grown diamond, from 1 ct. Worn on its own or as the top ring of the Juliette stack.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: ROUND_IVY_VINE_RING_PRICES_9K, // $799 in 9K (user, 2026-12-16)
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/round-ivy-vine-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/round-ivy-vine-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/round-ivy-vine-diamond-ring/02-detail.webp", kind: "detail" }, // side three-quarter view along the vine band
    ],
    details: [
      "The Round Ivy Vine Ring features a round brilliant center stone held high in six claws, flanked by a marquise diamond nestled in a curled gold leaf on each side. The band twists like an ivy vine, its strands edged with fine milgrain beading for a romantic, vintage-inspired finish.",
      "Part of the Juliette Ring Stack, with the Chevron Pavé Band and the Fairy Blossom Band",
      "The price includes the lab-grown center diamond from 1 ct and may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: -297, // shown first (user, 2026-12-14)
    addedRank: -297,
  },
  {
    // PRODUCT 117 — the diamond version of the Rosalie stack's blossom band: V-shaped crown band with a milgrain edge,
    // openwork scrolls with small round diamonds, two diamond leaves and a solid gold bud. Priced like the
    // sapphire blossom band (14K $899, 18K $1,099, $200 off).
    slug: "fairy-blossom-diamond-band",
    name: "Fairy Blossom Diamond Band",
    price: BLOSSOM_BAND_PRICES["9k Yellow Gold"], // 9K, the lowest option
    metalPrices: BLOSSOM_BAND_PRICES,
    saleUsdOff: 200,
    type: "Rings",
    ringStyle: "Statement",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    stone: "A V-shaped crown band with a milgrain edge and curling openwork gold scrolls, set with small round lab-grown diamonds and two tiny diamond leaves around a pointed gold bud. Worn on its own, under an engagement ring, or as the bottom ring of the Juliette stack.",
    stoneGroup: "Diamond",
    metals: ["9k Yellow Gold", "14k Yellow Gold", "18k Yellow Gold"],
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/fairy-blossom-diamond-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/fairy-blossom-diamond-band/01-sku.webp", kind: "detail" },
    ],
    details: [
      "The Fairy Blossom Band features a gently curved V crown with a milgrain edge and curling openwork scrolls, set with small round diamonds and two diamond leaves around a pointed gold bud. Shaped to sit beneath an engagement ring for a delicate, fairytale-inspired finish.",
      "Band width: 1.6 mm",
      "Part of the Juliette Ring Stack, with the Round Ivy Vine Diamond Ring and the Chevron Pavé Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 116,
    addedRank: -115,
  },
  {
    // PRODUCT 118 — the Juliette Ring Stack: the ivy vine ring, the Chevron Pavé Diamond Band (PRODUCT 105) and the
    // Fairy Blossom band as one set. Same ring prices as the Aurelia stack (engagement ring + $699 chevron + $899
    // crown band), so its price table and sale are shared.
    slug: "juliette-ring-stack",
    name: "Juliette Ring Stack",
    stack: "juliette",
    price: JULIETTE_STACK_PRICES["9k Yellow Gold"]["1ct"],
    type: "Rings",
    collections: ["engagement-bridal"],
    shape: "Round",
    stone: "Three rings designed to be worn together: the Round Ivy Vine Diamond Ring (round lab-grown diamond from 1 ct with marquise side diamonds on a twisted vine band), the Chevron Pavé Diamond Band beneath it and the Fairy Blossom Diamond Band below. Each ring is also sold on its own.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: JULIETTE_STACK_PRICES,
    saleUsdOff: STACK_WITH_CHEVRON_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/stacks/juliette/01-sku-v4.webp", kind: "sku" },
      { src: "/images/stacks/juliette/01-sku-v4.webp", kind: "detail" },
    ],
    details: [
      "The Juliette Ring Stack features the Round Ivy Vine Diamond Ring at the fingertip, the Chevron Pavé Band hugging beneath its center stone and the Fairy Blossom Band at the base: twisted ivy vines, a line of pavé diamonds and a crown of blossoms, all in soft yellow gold for a fairytale bridal set.",
      "Centre stone: round brilliant lab-grown diamond, from 1 ct",
      "Every ring made in the same metal and ring size; open a ring to choose it differently",
      "Each ring can be bought on its own",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 117,
    addedRank: -116,
  },
  // ---- Six yellow gold rings from the user's TikTok references (2026-12-14): SKU shot only, yellow gold only. ----
  // Side-stone rings use the three-stone price table ($1,279 → $899); the bezel solitaire the bezel table ($899).
  // The emerald three-stone's pricing is an assumption — to be confirmed. A seventh reference (a 3 ct marquise with
  // bezel tips) duplicated the Marquise Bloom ring and was dropped (user: 重复的删除). Each ring has a side-profile
  // detail shot (03-profile) generated from its SKU shot.
  {
    // PRODUCT 118
    slug: "marquise-graduated-diamond-ring",
    name: "Marquise Graduated Diamond Ring",
    price: THREE_STONE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A marquise-cut lab-grown diamond set north-south in fine claws, with a graduated line of three small round lab-grown diamonds tapering down each shoulder of the slim polished band. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: THREE_STONE_RING_PRICES_9K,
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-graduated-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-graduated-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/marquise-graduated-diamond-ring/03-profile.webp", kind: "detail" },
    ],
    details: [
      "Centre stone: marquise-cut lab-grown diamond, from 1 ct",
      "Set north-south in fine claws, a claw at each point",
      "Three graduated round lab-grown diamonds on each shoulder",
      "Slim polished band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: -298, // shown first (user, 2026-12-14)
    addedRank: -298,
  },
  {
    // PRODUCT 119
    slug: "marquise-bloom-diamond-ring",
    name: "Marquise Bloom Diamond Ring",
    price: THREE_STONE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A marquise-cut lab-grown diamond set north-south in fine claws, with a small floral cluster on each shoulder: three tiny round lab-grown diamonds against the centre stone and a small marquise set east-west at the end, on a slim polished band. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: THREE_STONE_RING_PRICES_9K,
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-bloom-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-bloom-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/marquise-bloom-diamond-ring/03-profile.webp", kind: "detail" },
    ],
    details: [
      "Centre stone: marquise-cut lab-grown diamond, from 1 ct",
      "Set north-south in fine claws",
      "Floral cluster on each shoulder: three tiny round diamonds and a small east-west marquise",
      "Slim polished band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: -299, // shown first (user, 2026-12-14)
    addedRank: -299,
  },
  {
    // PRODUCT 120
    slug: "marquise-twist-pave-diamond-ring",
    name: "Marquise Twist Pavé Diamond Ring",
    price: THREE_STONE_RING_PRICES_PLUS_100_9K["9k Yellow Gold"]["1ct"], // lowest option
    type: "Rings",
    ringStyle: "Pavé",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A marquise-cut lab-grown diamond set north-south in fine claws between two kite-shaped shoulders pavé-set with tiny round lab-grown diamonds, so the head reads as one diamond silhouette, flowing into a slim twisted band. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: THREE_STONE_RING_PRICES_PLUS_100_9K, // +$100 (user, 2026-12-14)
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-twist-pave-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-twist-pave-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/marquise-twist-pave-diamond-ring/03-profile.webp", kind: "detail" },
    ],
    details: [
      "Centre stone: marquise-cut lab-grown diamond, from 1 ct",
      "Set north-south in fine claws",
      "Kite-shaped shoulders pavé-set with tiny round diamonds",
      "Slim twisted band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: -300, // shown first (user, 2026-12-14)
    addedRank: -300,
  },
  {
    // PRODUCT 121
    slug: "oval-bloom-diamond-ring",
    name: "Oval Bloom Diamond Ring",
    price: THREE_STONE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Oval",
    stone: "An oval-cut lab-grown diamond set north-south in fine claws, with a small floral cluster on each shoulder: three tiny round lab-grown diamonds against the centre stone and a small pear-shaped diamond pointing outward at the end, on a slim polished band. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: THREE_STONE_RING_PRICES_9K,
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/oval-bloom-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/oval-bloom-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/oval-bloom-diamond-ring/03-profile.webp", kind: "detail" },
    ],
    details: [
      "Centre stone: oval-cut lab-grown diamond, from 1 ct",
      "Set north-south in fine claws",
      "Floral cluster on each shoulder: three tiny round diamonds and a small pear",
      "Slim polished band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 121,
    addedRank: -120,
  },
  {
    // PRODUCT 122
    slug: "emerald-bezel-three-stone-diamond-ring",
    name: "Emerald-Cut Bezel Three-Stone Diamond Ring",
    price: THREE_STONE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Emerald",
    stone: "An emerald-cut lab-grown diamond in a full polished bezel, flanked by a baguette lab-grown diamond in its own bezel on each side, the three bezels touching in a row on a plain rounded band. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: THREE_STONE_RING_PRICES_9K,
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/emerald-bezel-three-stone-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/emerald-bezel-three-stone-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/emerald-bezel-three-stone-diamond-ring/03-profile.webp", kind: "detail" },
    ],
    details: [
      "Centre stone: emerald-cut lab-grown diamond, from 1 ct",
      "Fully enclosed polished bezel",
      "A bezel-set baguette lab-grown diamond on each side",
      "Plain rounded band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 122,
    addedRank: -121,
  },
  {
    // PRODUCT 123
    slug: "oval-bezel-diamond-ring",
    name: "Oval Bezel Diamond Ring",
    price: OVAL_BEZEL_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option, $999 (user, 2026-12-14)
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Oval",
    stone: "An oval-cut lab-grown diamond set north-south in a fully enclosed polished bezel on a plain rounded band. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: OVAL_BEZEL_RING_PRICES_9K,
    salePercentOff: OVAL_BEZEL_RING_SALE, // 15% off (user, 2026-12-14)
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/oval-bezel-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/oval-bezel-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/oval-bezel-diamond-ring/03-profile.webp", kind: "detail" },
    ],
    details: [
      "Centre stone: oval-cut lab-grown diamond, from 1 ct",
      "Fully enclosed polished bezel, set north-south",
      "Plain rounded band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 123,
    addedRank: -122,
  },
  {
    // PRODUCT 124 — the user's video 243_raw.MP4 plus three reference photos (2026-12-14): the real
    // piece is yellow gold with five tiny rounds trailing down each shoulder. Yellow gold only.
    slug: "marquise-cluster-diamond-ring",
    name: "Marquise Cluster Diamond Ring",
    price: THREE_STONE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option
    type: "Rings",
    ringStyle: "Three-Stone & Side Stones",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Marquise",
    stone: "A marquise-cut lab-grown diamond set north-south in fine claws, a claw at each point, with a scattered cluster of five tiny round lab-grown diamonds trailing down each shoulder of the slim polished band. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS, // 9K added 2026-12-14
    metalCaratPrices: THREE_STONE_RING_PRICES_9K, // 1 ct $1,279, +$100 per 0.5 ct (user, 2026-12-14)
    saleUsdOff: THREE_STONE_RING_SALE_USD_OFF,
    gradeStepUsd: 50, // Premium +$50, Flawless +$100 (user, 2026-12-14: +$100 per upgrade; halved 2026-12-16)
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-cluster-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/marquise-cluster-diamond-ring/01-sku.webp", kind: "detail" },
      // the user's own photos of the piece, cleaned up (UI and watermark cropped out, lightly sharpened)
      { src: "/images/catalog/marquise-cluster-diamond-ring/05-on-hand-1.webp", kind: "on-body" },
      { src: "/images/catalog/marquise-cluster-diamond-ring/05-on-hand-2.webp", kind: "on-body" },
      { src: "/images/catalog/marquise-cluster-diamond-ring/05-on-hand-3.webp", kind: "on-body" },
      ringVideo("marquise-cluster-diamond-ring", "", { x: 0.5, y: 0.36 }), // the user's clip (a white metal sample of the design)
    ],
    details: [
      "Set north-south in fine claws, a claw at each point",
      "Five tiny round lab-grown diamonds trailing down each shoulder",
      "Slim polished band",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 124,
    addedRank: -123,
  },
  {
    // PRODUCT 126 — oval moissanite halo ring (user, 2026-12-15, supplier photo): 5x7 mm oval moissanite (1 ct) in
    // four claws inside a halo, a two-stone halo cluster on each shoulder, split pavé shank. The supplier marks the
    // accent stones as cubic zirconia (锆石). 925 sterling silver; only the white plating shown in the reference.
    // SKU shot (also first in the gallery) + on-hand shot (the detail shot was dropped, user 2026-12-15). Sold at $59 (user, 2026-12-15),
    // shown against a list price of $79 (fixed $20 off).
    slug: "oval-halo-moissanite-ring",
    name: "Oval Halo Moissanite Ring",
    price: 79,
    saleUsdOff: 20,
    type: "Rings",
    ringStyle: "Halo",
    shape: "Oval",
    stone: "A 1 ct (5x7 mm) oval lab-grown moissanite in four claws, framed by a halo of small round accent stones, with a two-stone halo cluster on each shoulder and a split pavé shank. 925 sterling silver plated in 18K white gold.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["18k White Gold over Sterling Silver"],
    defaultMetal: "18k White Gold over Sterling Silver",
    sizes: MOISSANITE_SOLITAIRE_SIZES,
    images: [
      { src: "/images/catalog/oval-halo-moissanite-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/oval-halo-moissanite-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/oval-halo-moissanite-ring/05-on-hand-v2.webp", kind: "on-body" }, // natural phone close-up by a window, after the user's pose reference (2026-12-15)
    ],
    details: [
      "Center stone: oval lab-grown moissanite, 5x7 mm, approx. 1 ct",
      "Halo of small round accent stones, with a two-stone halo cluster on each shoulder",
      "Split shank pavé-set with small round accent stones",
      "Accent stones: cubic zirconia",
      "Material: 925 sterling silver, plated in 18K white gold",
      "Weight: approx. 2.4 g",
      "Ring sizes: US 5 to 9",
    ],
    materials: ["925 sterling silver, 18K white gold plated", "Lab-grown moissanite", "Cubic zirconia accents"],
    rank: 125,
    addedRank: -124,
  },
  // ---- Princess Kite Couple Ring Set (user, 2026-12-15, from their photos of the real pair) ----
  // A women's ring and a men's band in brushed yellow gold with milgrain edges, sold together as a set (data/stacks.ts,
  // the stack configurator) and each on its own. Yellow gold only, as in the photos. The on-hand photos are the
  // user's own, cleaned up (app UI and watermark cropped out, lightly sharpened); the set and both rings share them.
  {
    // PRODUCT 127 — the women's ring: a small princess-cut diamond set kite-style on its point, on a flat band of
    // constant width with a fine diagonal satin finish and milgrain edges all the way round (user's photos).
    slug: "princess-kite-brushed-diamond-ring",
    name: "Princess Kite Brushed Diamond Ring",
    price: COUPLE_RING_PRICES_9K["9k Yellow Gold"]["0.3ct"], // lowest option — 0.3 ct, $699 after the $250 off
    type: "Rings",
    ringStyle: "Solitaire",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Princess",
    stone: "A princess-cut lab-grown diamond set kite-style on its point in four claws, on a flat band of even width engraved with fine diagonal lines and edged with milgrain all the way round, the band narrowing to a point where it meets the stone. Lab-grown diamond, from 0.3 ct. Worn on its own or with the Brushed Baguette Diamond Band as a couple's set.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS,
    metalCaratPrices: COUPLE_RING_PRICES_9K,
    saleUsdOff: COUPLE_RING_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: COUPLE_RING_CARATS, // from 0.3 ct (user, 2026-12-16)
    images: [
      { src: "/images/catalog/princess-kite-brushed-diamond-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/princess-kite-brushed-diamond-ring/01-sku.webp", kind: "detail" },
      { src: "/images/stacks/princess-kite-couple/05-on-hand-1.webp", kind: "on-body" },
      { src: "/images/stacks/princess-kite-couple/05-on-hand-3.webp", kind: "on-body" },
    ],
    details: [
      "Princess-cut lab-grown diamond set kite-style on its point, in four claws",
      "Flat band of even width engraved with fine diagonal lines, narrowing to a point at the stone",
      "Milgrain edges all the way round",
      "Part of the Princess Kite Couple Ring Set, with the Brushed Baguette Diamond Band",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 126,
    addedRank: -124,
  },
  {
    // PRODUCT 128 — the men's band: a 3 mm flat band in brushed satin gold with milgrain edges and one baguette
    // diamond set flush, standing vertically across the band (as in the user's photos).
    slug: "brushed-baguette-diamond-band",
    name: "Brushed Baguette Diamond Band",
    price: COUPLE_BAND_PRICES["9k Yellow Gold"], // 9K, the lowest option
    metalPrices: COUPLE_BAND_PRICES,
    saleUsdOff: 150,
    type: "Rings",
    ringStyle: "Statement",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    stone: "A 3 mm flat band in brushed satin gold, edged with milgrain on both sides, with a single baguette-cut lab-grown diamond set flush at the front, standing vertically across the band. Worn on its own or with the Princess Kite Brushed Diamond Ring as a couple's set.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/brushed-baguette-diamond-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/brushed-baguette-diamond-band/01-sku.webp", kind: "detail" },
      { src: "/images/stacks/princess-kite-couple/05-on-hand-2.webp", kind: "on-body" },
      { src: "/images/stacks/princess-kite-couple/05-on-hand-3.webp", kind: "on-body" },
    ],
    details: [
      "Flat 3 mm band in brushed satin gold with milgrain edges",
      "One baguette-cut lab-grown diamond, set flush and standing vertically across the band",
      "Part of the Princess Kite Couple Ring Set, with the Princess Kite Brushed Diamond Ring",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 127,
    addedRank: -125,
  },
  {
    // PRODUCT 129 — the Princess Kite Couple Ring Set: the two rings above sold as one set. Its page shows the
    // stack configurator (StackSet), so each ring goes into the bag as its own line; the prices here are the sums.
    slug: "princess-kite-couple-ring-set",
    name: "Princess Kite Couple Ring Set",
    stack: "princess-kite-couple",
    price: COUPLE_SET_PRICES["9k Yellow Gold"]["0.3ct"],
    type: "Rings",
    collections: ["engagement-bridal"],
    shape: "Princess",
    stone: "A matching pair in textured yellow gold with milgrain edges: the Princess Kite Brushed Diamond Ring (princess-cut lab-grown diamond set on its point, from 0.3 ct) and the Brushed Baguette Diamond Band (one baguette-cut lab-grown diamond). Each ring is also sold on its own.",
    stoneGroup: "Diamond",
    metals: YELLOW_GOLD_9K_METALS,
    metalCaratPrices: COUPLE_SET_PRICES,
    saleUsdOff: COUPLE_SET_SALE_USD_OFF,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: COUPLE_RING_CARATS,
    images: [
      { src: "/images/stacks/princess-kite-couple/01-sku.webp", kind: "sku" },
      { src: "/images/stacks/princess-kite-couple/01-sku.webp", kind: "detail" },
      { src: "/images/stacks/princess-kite-couple/05-on-hand-3.webp", kind: "on-body" },
      { src: "/images/stacks/princess-kite-couple/05-on-hand-2.webp", kind: "on-body" },
      { src: "/images/stacks/princess-kite-couple/05-on-hand-1.webp", kind: "on-body" },
    ],
    details: [
      "Two rings: Princess Kite Brushed Diamond Ring and Brushed Baguette Diamond Band",
      "Brushed satin yellow gold with milgrain edges on both",
      "Centre stone of the ring: princess-cut lab-grown diamond, from 1 ct",
      "Both rings made in the same metal; open a ring to choose it differently",
      "Each ring can be bought on its own",
      "Prices may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Lab-grown diamonds"],
    rank: 128,
    addedRank: -126,
  },
  {
    // PRODUCT 130 — three-row pavé moissanite band (user, 2026-12-15, supplier photo): a half-eternity band with a
    // centre row of 11 round 2 mm moissanites between two rows of 1 mm stones (44), 0.55 ct in all, plain polished
    // back. 925 sterling silver; only the yellow plating shown in the reference, gold matched to the supplier
    // photo. SKU shot (also first in the gallery) + a natural phone-style on-hand shot. Sold at $59 (user,
    // 2026-12-15), shown against a list price of $79 (fixed $20 off). Kept off /bands, which is
    // the lab-grown diamond wedding bands page.
    slug: "three-row-pave-moissanite-band",
    name: "Three-Row Pavé Moissanite Band",
    price: 79,
    saleUsdOff: 20,
    type: "Rings",
    ringStyle: "Pavé",
    band: "Pavé Band",
    shape: "Round",
    stone: "A half-eternity band set with a centre row of 11 round 2 mm lab-grown moissanites between two rows of tiny 1 mm stones, 0.55 ct in all, with a plain polished back. 925 sterling silver plated in 18K yellow gold.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["18k Yellow Gold over Sterling Silver"],
    defaultMetal: "18k Yellow Gold over Sterling Silver",
    sizes: MOISSANITE_SOLITAIRE_SIZES,
    images: [
      { src: "/images/catalog/three-row-pave-moissanite-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/three-row-pave-moissanite-band/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/three-row-pave-moissanite-band/05-on-hand.webp", kind: "on-body" },
    ],
    details: [
      "Stones: round lab-grown moissanite, 55 in all",
      "Centre row: 11 stones, 2.0 mm",
      "Side rows: 44 stones, 1.0 mm",
      "Total stone weight: approx. 0.55 ct",
      "Half-eternity design, with a plain polished back for comfort",
      "Material: 925 sterling silver, plated in 18K yellow gold",
      "Weight: approx. 2.8 g",
      "Ring sizes: US 5 to 9",
    ],
    materials: ["925 sterling silver, 18K yellow gold plated", "Lab-grown moissanite"],
    rank: 129,
    addedRank: -127,
  },
  {
    // PRODUCT 131 — marquise moissanite bypass ring set (user, 2026-12-15, supplier photo): a 7x14 mm marquise
    // moissanite (3 ct) set north-south in four claws on a bypass band with one pavé arm, sold with the curved
    // contour band that nests under it. The supplier marks the small stones as cubic zirconia (锆石). 925 sterling
    // silver; only the yellow plating shown, gold matched to the supplier photo. SKU + natural on-hand shot. The SKU's
    // v3 (user, 2026-12-15): the marquise stands straight north-south (vertical when the ring is upright), no
    // rainbow fire patch; on-hand shows no metal directly under the stone.
    // Price assumed — to be confirmed: list $99, sold at a fixed $20 off ($79).
    slug: "marquise-bypass-moissanite-ring-set",
    name: "Marquise Bypass Moissanite Ring Set",
    price: 99,
    saleUsdOff: 20,
    type: "Rings",
    ringStyle: "Statement",
    shape: "Marquise",
    stone: "A 3 ct (7x14 mm) marquise lab-grown moissanite set north-south in four claws on a sweeping bypass band, one arm pavé-set, worn with a matching curved contour band with a pavé tip that nests around the stone. Sold as a set of two rings, in 925 sterling silver plated in 18K yellow gold.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["18k Yellow Gold over Sterling Silver"],
    defaultMetal: "18k Yellow Gold over Sterling Silver",
    sizes: MOISSANITE_SOLITAIRE_SIZES,
    images: [
      { src: "/images/catalog/marquise-bypass-moissanite-ring-set/01-sku-v3.webp", kind: "sku" },
      { src: "/images/catalog/marquise-bypass-moissanite-ring-set/01-sku-v3.webp", kind: "detail" },
      { src: "/images/catalog/marquise-bypass-moissanite-ring-set/05-on-hand-v3.webp", kind: "on-body" }, // v3: candid knee pose, legs covered, no metal under the stone (user, 2026-12-15)
    ],
    details: [
      "Sold as a set of two rings: the marquise bypass ring and the curved contour band",
      "Center stone: marquise lab-grown moissanite, 7x14 mm, approx. 3 ct",
      "Accent stones: cubic zirconia",
      "Material: 925 sterling silver, plated in 18K yellow gold",
      "Weight: approx. 3.8 g",
      "Both rings come in the same size; ring sizes US 5 to 9",
    ],
    materials: ["925 sterling silver, 18K yellow gold plated", "Lab-grown moissanite", "Cubic zirconia accents"],
    rank: 130,
    addedRank: -128,
  },
  {
    // PRODUCT 132 — criss-cross pavé moissanite ring (user, 2026-12-15, supplier photo): two slim pavé bands crossing
    // in an open X, 51 round 1 mm moissanites (0.26 ct). Yellow plating only, gold matched to the supplier photo.
    // SKU shot only (the on-hand shot was dropped, user 2026-12-15). Price assumed like the other moissanite
    // rings — to be confirmed: list $79, $59.
    slug: "criss-cross-pave-moissanite-ring",
    name: "Criss-Cross Pavé Moissanite Ring",
    price: 79,
    saleUsdOff: 30, // sale price $49 (user, 2026-12-15),
    type: "Rings",
    ringStyle: "Statement",
    shape: "Round",
    stone: "Two slim bands that cross in an open X across the finger, pavé-set with 51 round 1 mm lab-grown moissanites, 0.26 ct in all. 925 sterling silver plated in 18K yellow gold.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["18k Yellow Gold over Sterling Silver"],
    defaultMetal: "18k Yellow Gold over Sterling Silver",
    sizes: MOISSANITE_SOLITAIRE_SIZES,
    images: [
      { src: "/images/catalog/criss-cross-pave-moissanite-ring/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/criss-cross-pave-moissanite-ring/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/criss-cross-pave-moissanite-ring/05-on-hand-stack.webp", kind: "on-body" }, // stacked with the Marquise Bypass set, candy-cane Christmas pose (user, 2026-12-15)
    ],
    details: [
      "Stones: 51 round lab-grown moissanites, 1.0 mm",
      "Total stone weight: approx. 0.26 ct",
      "Material: 925 sterling silver, plated in 18K yellow gold",
      "Weight: approx. 2.9 g",
      "Ring sizes: US 5 to 9",
    ],
    materials: ["925 sterling silver, 18K yellow gold plated", "Lab-grown moissanite"],
    rank: 131,
    addedRank: -129,
  },
  {
    // PRODUCT 133 — cushion moissanite vine ring set (user, 2026-12-15, supplier photo): a cushion-cut moissanite
    // solitaire on a twisting leaf-vine band with tiny side stones, sold with the matching vine band; all stones
    // moissanite (全莫桑). Rose plating only, as in the supplier photo; the SKU's rose gold was shifted to the site's
    // rose gold (hue ≈ 20.5°, sat ≈ 0.32, user 2026-12-15: it looked off). SKU + natural on-hand shot. The supplier gave
    // no spec sheet; the user set the center stone at 2.5 ct (2026-12-15). Plating options to be confirmed. List $99, sale $89 (user, 2026-12-15).
    slug: "cushion-vine-moissanite-ring-set",
    name: "Cushion Vine Moissanite Ring Set",
    price: 99,
    saleUsdOff: 10, // sale price $89 (user, 2026-12-15)
    type: "Rings",
    ringStyle: "Statement",
    shape: "Cushion",
    stone: "A 2.5 ct cushion-cut lab-grown moissanite in four claws on a slim twisting vine band with little leaves and tiny side stones, worn with a matching leaf-vine band set with tiny moissanites. Sold as a set of two rings, in 925 sterling silver plated in 18K rose gold.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["18k Rose Gold over Sterling Silver"],
    defaultMetal: "18k Rose Gold over Sterling Silver",
    sizes: MOISSANITE_SOLITAIRE_SIZES,
    images: [
      { src: "/images/catalog/cushion-vine-moissanite-ring-set/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/cushion-vine-moissanite-ring-set/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/cushion-vine-moissanite-ring-set/05-on-hand.webp", kind: "on-body" },
    ],
    details: [
      "Sold as a set of two rings: the cushion solitaire and the leaf-vine band",
      "All stones: lab-grown moissanite",
      "Center stone: cushion-cut lab-grown moissanite, 2.5 ct",
      "Material: 925 sterling silver, plated in 18K rose gold",
      "Both rings come in the same size; ring sizes US 5 to 9",
    ],
    materials: ["925 sterling silver, 18K rose gold plated", "Lab-grown moissanite"],
    rank: 132,
    addedRank: -130,
  },
  // ---- Three rings from the user's videos 207 / 239 / 252 (2026-12-15), SKUs approved by the user ----
  {
    // PRODUCT 133 — two-tone sixteen-stone eternity band (video 207): white gold band with edge rails, pairs of
    // big round diamonds between chunky yellow gold X's that wrap round the band.
    // Sold by quote (user, 2026-12-16): the price depends on the band width and ring size the customer
    // chooses, so the page shows "Price on request" and a quote form instead of a price and Add to Bag.
    slug: "sixteen-stone-x-diamond-eternity-band",
    salePercentOff: 10, // the former sitewide 10% (the sale ended 2026-12-16; see finalPrices)
    name: "Sixteen-Stone X Diamond Eternity Band",
    price: null,
    quote: {
      note: "Made in the band width and ring size you choose, so the price is quoted for your ring. Tell us your choices and we'll email your quote.",
      fields: [{ key: "bandWidth", label: "Band width", placeholder: "e.g. 5 mm, or tell us the look you want" }],
    },
    type: "Rings",
    ringStyle: "Statement",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shape: "Round",
    stone: "A full eternity band in white gold with a polished rail along each edge: eight pairs of round brilliant lab-grown diamonds, sixteen stones in all, divided by eight yellow gold X's that wrap right round the band.",
    stoneGroup: "Diamond",
    metals: ["9k White Gold", "14k White Gold", "18k White Gold"],
    defaultMetal: "9k White Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/sixteen-stone-x-diamond-eternity-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/sixteen-stone-x-diamond-eternity-band/01-sku.webp", kind: "detail" },
      ringVideo("sixteen-stone-x-diamond-eternity-band", "", { x: 0.5, y: 0.36 }), // the user's video of the real ring
    ],
    details: [
      "Sixteen round brilliant lab-grown diamonds, set in pairs between the X's",
      "Eight yellow gold X's wrapping round a white gold band with polished edge rails",
      "Full eternity: diamonds all the way round",
      "Made in your band width and ring size; the price is quoted for your ring.",
    ],
    materials: ["9K, 14K or 18K white gold with yellow gold X's", "Lab-grown diamonds"],
    rank: 133,
    addedRank: -297,
  },
  {
    // PRODUCT 134 — rainbow sapphire half-eternity band (video 239): marquise sapphires east-west with a pair of tiny
    // diamonds between each (user, 2026-12-16: the stones are marquise, not oval; renamed and re-slugged). Price follows the sapphire blossom band — an assumption.
    slug: "rainbow-sapphire-marquise-band",
    name: "Rainbow Sapphire Marquise Band",
    price: null, // quoted per ring: the sapphire colours and the ring size are chosen for each order (user, 2026-12-16)
    quote: {
      note: "Made to order in the sapphire colours and ring size you choose, so the price is quoted for your ring. Tell us your choices and we'll email your quote.",
      fields: [{ key: "stoneColours", label: "Sapphire colours", placeholder: "e.g. the rainbow as shown, or your own colours in order" }],
    },
    type: "Rings",
    ringStyle: "Statement",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    stone: "A half-eternity band set along the top with six marquise-cut sapphires in a rainbow of colours, pink, yellow, teal, red-pink, green and soft pink, each set east-west in claws, with a pair of tiny round lab-grown diamonds between every two stones.",
    stoneGroup: "Sapphire",
    metals: YELLOW_GOLD_9K_METALS,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    images: [
      { src: "/images/catalog/rainbow-sapphire-marquise-band/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/rainbow-sapphire-marquise-band/01-sku.webp", kind: "detail" },
      ringVideo("rainbow-sapphire-marquise-band", "", { x: 0.5, y: 0.36 }), // the user's video of the real ring
    ],
    details: [
      "Six marquise-cut sapphires in a rainbow of colours, set east-west",
      "A pair of tiny round lab-grown diamonds between every two sapphires",
      "Stones along the top half; plain polished band at the back",
      "Colour may vary slightly from stone to stone.",
      "Made in your choice of sapphire colours and ring size; the price is quoted for your ring.",
    ],
    materials: ["9K, 14K or 18K yellow gold", "Multicolour sapphires", "Lab-grown diamonds"],
    rank: 134,
    addedRank: -296,
  },
  {
    // PRODUCT 148 — marquise pavé solitaire (user's photo of a real ring on a finger, 2026-12-17): a marquise
    // set north-south in six fine claws on a very slim band pavé-set with tiny round diamonds. Yellow or white gold;
    // SKU shot (also first in the gallery) and one on-hand photo; 01-sku-v2 has the middle
    // pair of claws removed, six in all (user, 2026-12-24). Final prices from the user: MARQUISE_PAVE_RING_PRICES_9K.
    slug: "marquise-pave-diamond-ring",
    name: "Marquise Pavé Diamond Ring",
    price: MARQUISE_PAVE_RING_PRICES_9K["9k Yellow Gold"]["1ct"], // lowest option
    type: "Rings",
    ringStyle: "Pavé",
    band: "Plain Band",
    collections: ["engagement-bridal"],
    shapeGroup: "slim-pave-diamond-ring",
    shape: "Marquise",
    shapeLead: true, // the one card in the grids; the other shapes are PAVE_SHAPES
    stone: "A marquise-cut lab-grown diamond set north-south in six fine claws, a claw at each point and two along each side, on a very slim band pavé-set with tiny round lab-grown diamonds. Lab-grown diamond, from 1 ct.",
    stoneGroup: "Diamond",
    metals: Object.keys(MARQUISE_PAVE_RING_PRICES_9K),
    metalCaratPrices: MARQUISE_PAVE_RING_PRICES_9K,
    stoneOptions: [{ name: "Lab-Grown Diamond", overrides: {} }, MARQUISE_PAVE_MOISSANITE_OPTION],
    gradeStepUsd: 50,
    defaultMetal: "9k Yellow Gold",
    sizes: RING_SIZES,
    carats: CARATS,
    images: [
      { src: "/images/catalog/marquise-pave-diamond-ring/01-sku-v2.webp", kind: "sku" },
      ...MARQUISE_PAVE_IMAGES("-v2"),
    ],
    metalImages: Object.fromEntries(["9k", "14k", "18k"].map((k) => [`${k} White Gold`, MARQUISE_PAVE_IMAGES("-white-gold")])),
    details: [
      "Marquise-cut lab-grown diamond from 1 ct, set north-south in six fine claws",
      "Slim band pavé-set with tiny round lab-grown diamonds",
      "Open basket, no halo",
      "The price includes the lab-grown center diamond from 1 ct and may vary with the current gold price and ring size.",
    ],
    materials: ["9K, 14K or 18K yellow or white gold", "Lab-grown diamonds"],
    rank: 135,
    addedRank: -295,
  },
  ...PAVE_SHAPES.map(paveShapeRing),
  {
    // PRODUCT 136 — snowflake moissanite pendant (user, 2026-12-21): a 1 ct round D-colour moissanite in four claws at the
    // centre of a six-point snowflake with leaf-shaped arms and small round accent stones, on a fine cable chain.
    // 925 sterling silver (user); the supplier also shows it gold-plated, offered as a second metal with its supplier SKU.
    // Photos are the user's own: supplier SKUs (silver, gold), an on-body photo (worn with a snowflake ring) cropped
    // square, and the user's on-body clip IMG_6660 cropped to 4:5, no audio. Price $79 confirmed (user, 2026-12-28).
    // Chain length and accent-stone type not given by the supplier — to be confirmed.
    slug: "snowflake-moissanite-pendant-necklace",
    name: "Snowflake Moissanite Pendant Necklace",
    price: 79,
    type: "Necklaces",
    shape: "Round",
    stone: "A 1 ct round brilliant-cut lab-grown moissanite, D colour, in four claws at the centre of a six-point snowflake with leaf-shaped arms and small round accent stones, on a fine cable chain. 925 sterling silver.",
    stoneGroup: "Moissanite",
    metal: "Sterling Silver",
    metals: ["925 Sterling Silver", "18k Yellow Gold over Sterling Silver"],
    defaultMetal: "925 Sterling Silver",
    images: [
      { src: "/images/catalog/snowflake-moissanite-pendant-necklace/01-sku.webp", kind: "sku" },
      { src: "/images/catalog/snowflake-moissanite-pendant-necklace/01-sku.webp", kind: "detail" },
      { src: "/images/catalog/snowflake-moissanite-pendant-necklace/05-on-body.webp", kind: "on-body" },
      {
        src: "/images/catalog/snowflake-moissanite-pendant-necklace/06-video.mp4",
        poster: "/images/catalog/snowflake-moissanite-pendant-necklace/06-video-poster.webp",
        kind: "video",
        focus: { x: 0.5, y: 0.47 }, // pendant near the top, the ring below: keeps both in the square frame
      },
    ],
    metalImages: {
      "18k Yellow Gold over Sterling Silver": [
        { src: "/images/catalog/snowflake-moissanite-pendant-necklace/01-sku-yellow-gold.webp", kind: "sku" },
        { src: "/images/catalog/snowflake-moissanite-pendant-necklace/01-sku-yellow-gold.webp", kind: "detail" },
      ],
    },
    details: [
      "Centre stone: round brilliant-cut lab-grown moissanite, 1 ct",
      "D colour",
      "Six-point snowflake with leaf-shaped arms and small round accent stones",
      "Material: 925 sterling silver",
      "Also available plated in 18K yellow gold",
    ],
    materials: ["925 sterling silver", "Lab-grown moissanite"],
    rank: 135,
    addedRank: -301, // newest: first on /moissanite and in the Newest sort
  },
];

// Every piece set with lab-grown diamonds says so in its name, so it is never confused with the
// moissanite pieces (user, 2026-12-10): "Oval Solitaire Diamond Ring" shows as "Oval Solitaire
// Lab-Grown Diamond Ring". Names that already say lab-grown or moissanite are left alone, and new
// diamond pieces are labelled automatically.
const labGrownName = (item: CatalogItem) => {
  if (/lab-grown|moissanite/i.test(item.name) || !/\bDiamonds?\b/.test(item.name)) return item.name;
  if (item.stoneGroup !== "Diamond" && !/lab-grown diamond/i.test(item.stone)) return item.name;
  return item.name.replace(/\bDiamond/, "Lab-Grown Diamond");
};

// ---------- Final prices ----------
// Until 2026-12-16 the site ran a limited-time sale (10% off everything, or a piece's own salePercentOff /
// caratSalePercentOff / saleUsdOff; saleExempt for none) shown against a struck-through list price. The user then
// ended the promotion and kept every price at its sale level: the tables above still hold the old list prices and
// each piece's reduction (their comments say "list" and "sale"), and finalPrices bakes the reduction into every price
// field, exactly as the sale did (percentages rounded down to whole dollars; a surcharge reduced with the price it
// joins under a percentage, left alone under a fixed amount). The exported catalog carries final prices only, and
// nothing on the site discounts anything. Grade upgrades (DIAMOND_GRADES, gradeStepUsd) and set prices are not reduced.
type Reduction = number | { usdOff: number };
type ReductionFields = Pick<CatalogItem, "salePercentOff" | "caratSalePercentOff" | "saleUsdOff" | "saleExempt">;
const reductionFor = (item: ReductionFields, carat?: string): Reduction => {
  if (item.saleExempt) return 0;
  if (item.saleUsdOff) return { usdOff: item.saleUsdOff };
  return (carat && item.caratSalePercentOff?.[carat]) || item.salePercentOff || 0;
};
const reduced = (usd: number, r: Reduction): number =>
  typeof r === "number" ? Math.floor((usd * (100 - r)) / 100) : Math.max(usd - r.usdOff, 0);
const reducedSurcharge = (usd: number, r: Reduction): number => (typeof r === "number" ? reduced(usd, r) : usd);
const mapValues = <T, U>(o: Record<string, T>, f: (v: T, k: string) => U): Record<string, U> =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v, k)]));
const PRICE_FIELDS = ["price", "metalPrices", "caratPrices", "metalCaratPrices", "sizePrices", "chainAddOn", "sizeSurcharges", "caratSizeSurcharges", "sizePieces"] as const;
const REDUCTION_FIELDS = ["salePercentOff", "caratSalePercentOff", "saleUsdOff", "saleExempt"] as const;
const finalPrices = (item: CatalogItem): CatalogItem => {
  const r0 = reductionFor(item, item.carats?.[0]);
  const rc = (carat?: string) => reductionFor(item, carat);
  const out: CatalogItem = { ...item };
  if (item.price !== null) out.price = reduced(item.price, r0);
  if (item.metalPrices) out.metalPrices = mapValues(item.metalPrices, (p) => reduced(p, r0));
  if (item.caratPrices) out.caratPrices = mapValues(item.caratPrices, (p, c) => reduced(p, rc(c)));
  if (item.metalCaratPrices) out.metalCaratPrices = mapValues(item.metalCaratPrices, (t) => mapValues(t, (p, c) => reduced(p, rc(c))));
  if (item.sizePrices) out.sizePrices = mapValues(item.sizePrices, (p) => reduced(p, rc()));
  if (item.chainAddOn) out.chainAddOn = { ...item.chainAddOn, price: reduced(item.chainAddOn.price, rc()) };
  if (item.sizeSurcharges) out.sizeSurcharges = mapValues(item.sizeSurcharges, (s) => reducedSurcharge(s, r0));
  if (item.caratSizeSurcharges) out.caratSizeSurcharges = mapValues(item.caratSizeSurcharges, (t, c) => mapValues(t, (s) => reducedSurcharge(s, rc(c))));
  if (item.sizePieces) out.sizePieces = mapValues(item.sizePieces, (ps) => ps.map((p) => ({ ...p, price: reduced(p.price, rc()) })));
  for (const f of REDUCTION_FIELDS) delete out[f];
  return out;
};
// A stone option's overrides are reduced as the piece sold with that stone (its own reduction over the piece's),
// and carry every price field whose final figure differs from the piece's own.
const finalItem = (item: CatalogItem): CatalogItem => {
  const base = finalPrices(item);
  if (!item.stoneOptions) return base;
  const stoneOptions = item.stoneOptions.map((o) => {
    const merged = finalPrices({ ...item, ...o.overrides });
    const overrides: Partial<CatalogItem> = { ...o.overrides };
    for (const f of REDUCTION_FIELDS) delete overrides[f];
    for (const f of PRICE_FIELDS) {
      if (f in o.overrides || JSON.stringify(merged[f]) !== JSON.stringify(base[f])) Object.assign(overrides, { [f]: merged[f] });
    }
    return { ...o, overrides };
  });
  return { ...base, stoneOptions };
};
export const catalog: CatalogItem[] = catalogItems.map((item) => finalItem({ ...item, name: labGrownName(item) }));

export const jewelryTypes: JewelryType[] = ["Rings", "Bracelets", "Necklaces", "Earrings"];

/** Products whose primary category is `type`. */
export const byType = (type: JewelryType) => catalog.filter((i) => i.type === type);
/** Products in a curated collection (any primary category). */
export const inCollection = (id: CollectionId) => catalog.filter((i) => i.collections?.includes(id));

export const productHref = (item: CatalogItem) => `/shop/${item.slug}`;

// Display order for the Shape selector.
export const SHAPE_ORDER = ["Round", "Oval", "Emerald", "Marquise", "Pear", "Radiant", "Cushion", "Asscher", "Princess", "Heart"];
/** The same design in other stone shapes (including the piece itself), in SHAPE_ORDER. */
export const shapeVariants = (item: CatalogItem) =>
  item.shapeGroup
    ? catalog
        .filter((i) => i.shapeGroup === item.shapeGroup && i.shape)
        .sort((a, b) => SHAPE_ORDER.indexOf(a.shape!) - SHAPE_ORDER.indexOf(b.shape!))
    : [item];
/** Grid cards show one piece per collapsed shape group: the piece(s) marked shapeLead, else (rings only)
 *  the lowest-ranked piece listed in the shop. Pieces without a group, and groups of necklaces or
 *  earrings with no shapeLead, always count as leads (every shape shows). */
export const isShapeLead = (item: CatalogItem) => {
  if (!item.shapeGroup) return true;
  const group = shapeVariants(item).filter((i) => !i.hideInShop);
  const flagged = group.filter((i) => i.shapeLead);
  if (!flagged.length && item.type !== "Rings") return true;
  if (flagged.length) return flagged.some((i) => i.slug === item.slug); // every flagged piece gets a card
  const lead = [...group].sort((a, b) => a.rank - b.rank)[0];
  return lead?.slug === item.slug;
};
/** The default-metal on-hand photo, used as the hover image on collection cards. */
/** The on-hand photo shown on hover in the grids: the default metal's own photo when it has one
 *  (so it matches the metal of the grid SKU shot), otherwise the default images' on-body photo. */
export const onBodyImage = (item: CatalogItem) =>
  (item.defaultMetal && item.metalImages?.[item.defaultMetal]?.find((i) => i.kind === "on-body")?.src) ??
  item.images.find((i) => i.kind === "on-body")?.src;
export const getCatalogItem = (slug: string) => catalog.find((i) => i.slug === slug);

/** The piece as sold with the chosen centre stone; "" (nothing chosen yet) or an unknown name gives the piece itself. */
export const withStone = (item: CatalogItem, stone: string): CatalogItem => {
  const option = item.stoneOptions?.find((o) => o.name === stone);
  return option ? { ...item, ...option.overrides, stoneOptions: item.stoneOptions } : item;
};
/** Every way the piece is sold: the piece itself, then each of its other stone options. */
export const stoneVariantsOf = (item: CatalogItem): CatalogItem[] => [
  item,
  ...(item.stoneOptions ?? []).filter((o) => Object.keys(o.overrides).length).map((o) => withStone(item, o.name)),
];
/** The stone variant a bag line belongs to: the first whose metals, carats and sizes include the line's. */
export const variantForOptions = (item: CatalogItem, metal: string, carat: string, size: string): CatalogItem =>
  stoneVariantsOf(item).find(
    (v) =>
      v.metals.includes(metal) &&
      (v.carats?.length ? v.carats.includes(carat) : carat === "") &&
      (v.sizes?.length ? v.sizes.includes(size) : size === ""),
  ) ?? item;

export const formatUSD = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
// Price of a piece for the chosen metal / carat / size, following whichever option prices it.
// A size surcharge (sizeSurcharges) is added on top.
export const optionPrice = (item: CatalogItem, metal: string, carat: string, size: string): number | null => {
  const base =
    item.metalCaratPrices?.[metal]?.[carat] ??
    item.caratPrices?.[carat] ??
    item.metalPrices?.[metal] ??
    (size ? item.sizePrices?.[size] : undefined) ??
    item.price;
  const surcharge = size ? (item.caratSizeSurcharges?.[carat]?.[size] ?? item.sizeSurcharges?.[size] ?? 0) : 0;
  return base === null ? null : base + surcharge;
};
/** The set price of a ring with set pricing, for the metal and carat; null when it has none. */
export const setOptionPrice = (item: CatalogItem, metal: string, carat: string): number | null => {
  const t = item.setPrices;
  if (!t) return null;
  const forMetal = t[metal];
  if (forMetal === undefined) return null;
  if (typeof forMetal === "number") return forMetal;
  return forMetal[carat] ?? null;
};
/** The lowest set price of a ring with set pricing (its default metal, first carat). */
export const lowestSetPrice = (item: CatalogItem): number | null =>
  setOptionPrice(item, item.defaultMetal ?? item.metals[0] ?? "", item.carats?.[0] ?? "");

// ---------- Choose Your Diamond (colour / clarity of the centre stone) ----------
// Every lab-grown diamond piece whose main stone is 0.5 ct or more (user, 2026-12-14) offers the
// centre stone in three grades. Signature is the grade every price already assumes (D colour,
// VVS2 clarity on every diamond, user 2026-12-14, as the product copy says); the upgrades add a
// per-carat amount for every carat of main stone in the option (a pair of 1 ct studs upgrades
// 2 ct), or a flat amount per step on pieces with gradeStepUsd; every upgrade fee was halved on 2026-12-16
// (user: "钻石升级费变成原来的一半", Premium $120 → $60 and Flawless $260 → $130 per carat). Fancy-colour pieces (yellow, pink,
// blue centres) keep their colour and offer the clarity steps only.
export interface DiamondGrade {
  id: string; // in bag line ids: "<slug>|<initial>|<metal>|<carat>|<size>|<grade>"
  name: string; // "Signature" | "Premium" | "Flawless"
  color: string; // white-diamond colour shown in the option line
  clarity: string;
  note: string; // short caption under the option in the expanded list
  perCarat: number; // USD added per carat of main stone (0 for the included grade)
  recommended?: boolean;
}
export const DIAMOND_GRADES: DiamondGrade[] = [
  { id: "signature", name: "Signature", color: "D", clarity: "VVS2", note: "Best value", perCarat: 0, recommended: true },
  { id: "premium", name: "Premium", color: "D", clarity: "VVS1", note: "Most colorless", perCarat: 60 },
  { id: "flawless", name: "Flawless", color: "D", clarity: "IF", note: "Internally flawless", perCarat: 130 },
];
export const DEFAULT_GRADE = DIAMOND_GRADES[0].id;
export const diamondGrade = (id: string) => DIAMOND_GRADES.find((g) => g.id === id);
// A fancy-colour centre stone (yellow, pink, blue): the grade options change the clarity only.
// (The slug starts with the colour on those pieces; a colour later in the slug is a side stone, e.g. pink trillions.)
export const isFancyColor = (item: CatalogItem) => /^(yellow|pink|blue)-/i.test(item.slug) || /fancy (yellow|pink|blue)/i.test(item.stone);
// Carats of main stone the chosen option upgrades, or null when the piece has no gradeable main
// stone: not a diamond piece, a total weight (tennis pieces, clusters), or a stone under 0.5 ct.
export const gradeableCarats = (item: CatalogItem, carat: string): number | null => {
  if (item.stoneGroup !== "Diamond" || item.customName || item.stack) return null;
  if (item.centerCarat) return item.centerCarat;
  if (!item.carats?.length) return null;
  if (/ctw|total|average/i.test(item.caratLabel ?? "")) return null;
  const option = item.carats.includes(carat) ? carat : item.carats[0];
  if (/ctw|total/i.test(option)) return null; // several stones' weight, no single main stone
  const n = Number(option.match(/([\d.]+)\s*ct/i)?.[1]);
  if (!(n >= 0.5)) return null;
  return /each/i.test(option) ? n * 2 : n;
};
export const hasDiamondGrades = (item: CatalogItem) => gradeableCarats(item, item.carats?.[0] ?? "") !== null;
// USD added to the option price for the chosen grade, rounded to the nearest $10.
export const gradeSurcharge = (item: CatalogItem, carat: string, gradeId: string): number => {
  const ct = gradeableCarats(item, carat);
  const grade = diamondGrade(gradeId);
  if (ct === null || !grade) return 0;
  if (item.gradeStepUsd) return item.gradeStepUsd * DIAMOND_GRADES.indexOf(grade);
  return Math.round((grade.perCarat * ct) / 10) * 10;
};
// "D · VVS2", or just "VVS2" on fancy-colour pieces.
export const gradeSpec = (item: CatalogItem, grade: DiamondGrade) => (isFancyColor(item) ? grade.clarity : `${grade.color} · ${grade.clarity}`);

export const fromPrice = (item: CatalogItem) => {
  if (item.customName) return "Price on request";
  if (item.price === null) return "From $[PRICE]";
  return hasSinglePrice(item) ? formatUSD(item.price) : `From ${formatUSD(item.price)}`;
};

// A piece whose options never change the price (at most one carat price, no metal, size or
// chain prices) has one price, so it is shown without "From".
export const hasSinglePrice = (item: CatalogItem) =>
  (!item.caratPrices || Object.keys(item.caratPrices).length === 1) &&
  !item.sizePrices && !item.metalCaratPrices && !item.metalPrices &&
  !item.sizeSurcharges && !item.caratSizeSurcharges && !item.chainAddOn;

// Gallery images for the chosen metal: that metal's own set when there is one,
// otherwise the default images. The collection SKU shot is never part of the gallery.
// Every product page shows the first on-body photo second, right after the main shot.
// A product video, when there is one, goes second instead (the on-body photo then follows it).
const moveTo = (imgs: GalleryImage[], kind: GalleryImage["kind"], at: number): GalleryImage[] => {
  const i = imgs.findIndex((img) => img.kind === kind);
  if (i <= at) return imgs; // missing, or already at / before that position
  const rest = imgs.filter((_, j) => j !== i);
  return [...rest.slice(0, at), imgs[i], ...rest.slice(at)];
};
const onBodySecond = (imgs: GalleryImage[]): GalleryImage[] =>
  imgs.some((img) => img.kind === "video") ? moveTo(moveTo(imgs, "video", 1), "on-body", 2) : moveTo(imgs, "on-body", 1);
// Every metal shows the on-body photos of the main (SKU) image's metal — the default metal's set —
// even when they are in another colour (user, 2026-11-11); each metal keeps its own product shots.
const skuOnBody = (item: CatalogItem): GalleryImage[] => {
  const skuSet = (item.defaultMetal && item.metalImages?.[item.defaultMetal]) || item.images;
  const onBody = skuSet.filter((i) => i.kind === "on-body");
  return onBody.length ? onBody : item.images.filter((i) => i.kind === "on-body");
};
export const galleryFor = (item: CatalogItem, metal: string): GalleryImage[] => {
  const pick = (imgs: GalleryImage[]) => imgs.filter((i) => i.kind !== "sku");
  const own = pick(item.metalImages?.[metal] ?? []);
  const base = pick(item.images);
  const chosen = own.length ? own : base.length ? base : item.images;
  const onBody = skuOnBody(item);
  const images = onBody.length ? [...chosen.filter((i) => i.kind !== "on-body"), ...onBody] : chosen;
  return withBorrowedVideo(item, metal, onBodySecond(images));
};

// Videos show the real piece, so one is worth showing even in another metal colour (user,
// 2026-11-07): a metal with its own video keeps only that one; a metal without one borrows the
// piece's video in the same colour family if there is one, otherwise any of its videos.
const toneOf = (s: string) => (/yellow/i.test(s) ? "yellow" : /rose/i.test(s) ? "rose" : "white");
const withBorrowedVideo = (item: CatalogItem, metal: string, gallery: GalleryImage[]): GalleryImage[] => {
  if (gallery.some((i) => i.kind === "video")) return gallery;
  const videos = [item.images, ...Object.values(item.metalImages ?? {})]
    .flat()
    .filter((i, n, all) => i.kind === "video" && all.findIndex((j) => j.src === i.src) === n);
  if (!videos.length) return gallery;
  const video = videos.find((v) => toneOf(v.src) === toneOf(metal)) ?? videos[0];
  return [...gallery, video];
};
