import { SALE_POLICY } from "@/data/customOrderPolicy";
import { angelWings, bands, diamondRings, earringPairs, engagementRings, fromPrice, moissanite, necklaces, piece, shareUnder } from "@/lib/catalogFacts";
import { stackProducts } from "@/data/stacks";

// Written text at the foot of each category page (CategoryAbout), for customers reading on and for
// search engines and AI assistants. Prices and counts come from the catalogue (lib/catalogFacts);
// everything else must match how the pieces are sold, so check it when a range changes.
// Links are written [label](/path).

export interface CategoryCopy {
  heading: string;
  paragraphs: string[];
  /** Guide slugs to read next (data/guides.ts). */
  guides: string[];
}

export const CATEGORY_COPY = {
  rings: {
    heading: "About our lab-grown diamond rings",
    paragraphs: [
      `Our diamond rings are made to order with lab-grown diamonds, in ten shapes: round, oval, emerald, pear, marquise, radiant, cushion, princess, Asscher and heart. Settings run from plain solitaires to halo, pavé and three-stone designs, and diamond rings start at ${fromPrice(diamondRings)}.`,
      "Most come in 14K and 18K white, yellow or rose gold, and some yellow gold designs also come in 9K. Ring sizes run from US 3 to US 10 in half sizes. If you are between sizes, start with the [size guide](/size-guide): each ring is made for you, so it can't be exchanged later.",
      "This page also has our moissanite, pearl and sapphire rings. The stone is named in each title. For a proposal ring, go straight to [engagement rings](/engagement); for something to wear beside one, see [wedding bands](/bands) and [ring stacks](/stacks).",
    ],
    guides: ["how-to-choose-a-diamond-shape", "lab-grown-vs-natural-diamonds"],
  },
  engagement: {
    heading: "Choosing a lab-grown engagement ring",
    paragraphs: [
      `Our lab-grown diamond engagement rings start at ${fromPrice(engagementRings)}, and ${shareUnder(engagementRings, 1000)} of them start under $1,000. On nearly all of them you choose the center diamond, from 1 to 4.5 carats, and the price on the page updates as you choose.`,
      `A solitaire puts everything into one stone. A halo circles it with small diamonds, so the center looks larger. Pavé sets small diamonds along the band, and three-stone rings add a diamond on each side. ${SALE_POLICY.certificate}`,
      "Rings take 2 to 8 weeks to make, so order with time to spare before a proposal. If you want a setting and shape we don't show together, or a platinum band, [design your own ring](/engagement/design) and we'll send you a quote.",
    ],
    guides: ["how-to-choose-a-diamond-shape", "lab-grown-vs-natural-diamonds", "moissanite-vs-lab-grown-diamond"],
  },
  bands: {
    heading: "About our wedding bands",
    paragraphs: [
      `These are the bands we make to sit beside an engagement ring or be worn alone, from ${fromPrice(bands)}. Most are set with small lab-grown diamonds, and two are set with colored sapphires. They come in 9K, 14K and 18K gold.`,
      "The shape of the band matters most when you wear two rings together. A straight band suits a ring whose center stone sits high enough to clear it. A curved or V-shaped band leaves room for a stone that sits low. If you aren't sure which one fits your ring, email us a photo before you order.",
      "Several of these bands also belong to a [ring stack](/stacks), where the rings are designed to be worn together.",
    ],
    guides: ["how-to-choose-a-diamond-shape", "lab-grown-vs-natural-diamonds"],
  },
  stacks: {
    heading: "How our ring stacks work",
    paragraphs: [
      `A stack is a main ring with the bands designed to sit against it, so there is nothing to match up yourself. Stacks start at ${fromPrice(stackProducts())}. You can buy the whole set or untick any ring you don't want.`,
      "The rings in a stack share one metal and one size when you order them together. Each ring also has its own page, so you can start with the main ring and add a [band](/bands) later. If you need two different sizes, as most couples do with the Princess Kite set, order each ring from its own page.",
    ],
    guides: ["how-to-choose-a-diamond-shape"],
  },
  necklaces: {
    heading: "About our lab-grown diamond necklaces",
    paragraphs: [
      `Our diamond necklaces start at ${fromPrice(necklaces)} and run from single-stone pendants to colored-diamond designs: [angel wings](/wings-of-light), [perfume bottles](/series/le-parfum), [cocktail glasses](/series/cocktail-hour) and [snowflakes](/series/snowfall).`,
      "Our white diamond solitaire and halo pendants, and the perfume bottles, are sold without a chain, so you can wear one on a chain you already own or add a matching 14K gold chain. The other necklaces come on their chain. If you are buying a gift, check the product page, which says whether a chain is included.",
      "Most chains come in 16, 18 or 20 inches. On most people 16 inches sits at the base of the neck, 18 inches on the collarbone and 20 inches just below it.",
    ],
    guides: ["angel-wing-necklace-meaning", "lab-grown-vs-natural-diamonds"],
  },
  earrings: {
    heading: "About our lab-grown diamond earrings",
    paragraphs: [
      `Diamond studs and drops start at ${fromPrice(earringPairs)} a pair, in 14K or 18K gold. Solitaire studs hold one diamond in each ear. Halo studs add a ring of small diamonds, which makes the center stone look larger from a distance.`,
      "Carat weights are given per ear on the solitaire studs, so 1 ct each means 2 carats for the pair. The angel wing earrings are priced per earring, so add two for a pair.",
      "For everyday wear, studs around half a carat to one carat in each ear are easy to live with. Larger studs have more presence and more weight.",
    ],
    guides: ["how-to-choose-a-diamond-shape", "lab-grown-vs-natural-diamonds"],
  },
  bracelets: {
    heading: "About our diamond bracelets",
    paragraphs: [
      `Tennis bracelets are the center of this page. We make them in round, emerald-cut, pear and heart-shaped lab-grown diamonds, from 2 to 15 carats in total, starting at ${fromPrice([piece("round-diamond-tennis-bracelet")])} in 14K gold. The Classic Tennis Bracelet also comes in moissanite and sterling silver.`,
      "Diamond tennis bracelets come in lengths from 5.5 to 7.5 inches, in quarter-inch steps. Measure your wrist before you order: a bracelet made to your length sits better and is less likely to catch.",
      "For something lighter, the pink heart and [angel wing](/wings-of-light) bracelets set a colored diamond on a fine chain.",
    ],
    guides: ["tennis-bracelet-buying-guide", "moissanite-vs-lab-grown-diamond"],
  },
  moissanite: {
    heading: "What you get with moissanite",
    paragraphs: [
      `Moissanite is its own gemstone, not a diamond. It is almost as hard as diamond and throws more rainbow-colored light, and it costs far less. Our moissanite pieces start at ${fromPrice(moissanite)}.`,
      "We set moissanite in 925 sterling silver, and the rings are plated in 18K gold. That keeps the price low, but gold plating wears with time, where solid gold does not. Take the ring off for washing up, swimming and the gym and the finish will last longer.",
      "Moissanite pieces take 1 to 2 weeks to make, compared with 2 to 8 weeks for our other jewelry.",
    ],
    guides: ["moissanite-vs-lab-grown-diamond", "tennis-bracelet-buying-guide"],
  },
  wingsOfLight: {
    heading: "About the angel wing collection",
    paragraphs: [
      `Each piece in Wings of Light has a pair of wings set with small white lab-grown diamonds, and a pear-shaped colored diamond hanging below them in pink, blue or yellow. Prices start at ${fromPrice(angelWings)}.`,
      "You choose a 2 or 3 carat drop. Everything is made in 14K gold, with rose gold for pink, white gold for blue and yellow gold for yellow. The pink and yellow necklaces also come in white gold.",
      "Necklaces come in 16, 18 or 20 inches and bracelets from 6 to 7.5 inches. Earrings are priced per earring, so add two for a pair. People often give wings as a sign of protection or in memory of someone; our guide has [more on what they mean](/guides/angel-wing-necklace-meaning).",
    ],
    guides: ["angel-wing-necklace-meaning", "lab-grown-vs-natural-diamonds"],
  },
} satisfies Record<string, CategoryCopy>;
