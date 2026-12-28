import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { byType } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Lab-Grown Diamond Rings",
  description:
    "Shop lab-grown diamond rings: solitaire, halo, pavé and three-stone styles in 14K gold and platinum, 1 to 4.5 carats. Made to order in your ring size.",
  alternates: { canonical: "/rings" },
  openGraph: { title: "Lab-Grown Diamond Rings | Wells Diamonds", description: "Shop lab-grown diamond rings: solitaire, halo, pavé and three-stone styles in 14K gold and platinum, 1 to 4.5 carats. Made to order in your ring size.", url: "/rings", images: [SHARE_IMAGE] },
};

// First screen (user, 2026-11-11): a classic staple, a piece with a distinctive design, an easier price
// point and a visually striking piece, in that order; the rest follow newest first.
const LEAD = [
  // the new yellow-gold engagement rings first (user, 2026-12-14)
  "marquise-twist-pave-diamond-ring",
  "marquise-bloom-diamond-ring",
  "marquise-graduated-diamond-ring",
  "round-ivy-vine-diamond-ring",
  "marquise-hand-engraved-diamond-ring",
  "marquise-vine-diamond-ring",
  "oval-hand-engraved-diamond-ring",
  "marquise-pink-trillion-diamond-ring",
  "oval-solitaire-diamond-ring", // yellow gold 4 ct oval card (user, 2026-12-10; was the radiant)
  "snowflake-cluster-diamond-ring",
  "pearl-chevron-diamond-ring",
  "yellow-pear-halo-diamond-ring",
];

export default function RingsPage() {
  return (
    <>
      <CategoryCollection
        label="Rings"
        noun="rings"
        tagline="Every ring made to order. Choose your metal and size and you're done."
        // the ring-style tile strip (Solitaire / Halo / Pavé …) was removed from this page (user, 2026-12-14)
        items={byType("Rings").map((i) => ({ ...i, rank: LEAD.includes(i.slug) ? -10000 + LEAD.indexOf(i.slug) : i.addedRank }))}
      />
      <CategoryAbout copy={CATEGORY_COPY.rings} />
    </>
  );
}
