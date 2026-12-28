import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Lab-Grown Diamond Necklaces & Pendants",
  description:
    "Shop lab-grown diamond necklaces and pendants: angel wing, pink diamond, solitaire, teardrop and perfume bottle designs in 14K gold and sterling silver. Made to order.",
  alternates: { canonical: "/necklaces" },
  openGraph: { title: "Lab-Grown Diamond Necklaces & Pendants | Wells Diamonds", description: "Shop lab-grown diamond necklaces and pendants: angel wing, pink diamond, solitaire, teardrop and perfume bottle designs in 14K gold and sterling silver. Made to order.", url: "/necklaces", images: [SHARE_IMAGE] },
};

// First screen (user, 2026-11-11): a classic staple, a piece with a distinctive design, an easier price
// point and a visually striking piece, in that order; the rest follow newest first.
// Angel wing necklaces led the page from 2026-12-03; since 2026-12-10 the round solitaire pendant comes
// first, then the yellow gold pear solitaire, then the angel wings (user).
const LEAD = [
  "round-solitaire-diamond-necklace",
  "pear-solitaire-diamond-necklace",
  "pink-diamond-angel-wing-necklace",
  "yellow-diamond-angel-wing-necklace",
  "blue-diamond-angel-wing-necklace",
  "pink-perfume-bottle-diamond-necklace",
  "pink-teardrop-diamond-necklace",
  "blue-lagoon-diamond-necklace",
];

export default function NecklacesPage() {
  return (
    <>
      <CategoryCollection
        label="Necklaces"
        items={catalog
          .filter((i) => i.type === "Necklaces")
          .map((i) => ({ ...i, rank: LEAD.includes(i.slug) ? -10000 + LEAD.indexOf(i.slug) : i.addedRank }))}
      />
      <CategoryAbout copy={CATEGORY_COPY.necklaces} />
    </>
  );
}
