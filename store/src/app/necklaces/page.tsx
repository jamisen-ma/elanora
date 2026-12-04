import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog } from "@/data/catalog";

export const metadata = {
  title: "Lab-Grown Diamond Necklaces & Pendants",
  description:
    "Shop lab-grown diamond necklaces and pendants: angel wing, pink diamond, solitaire, teardrop and perfume bottle designs in 14K gold and sterling silver. Made to order.",
  alternates: { canonical: "/necklaces" },
  openGraph: { title: "Lab-Grown Diamond Necklaces & Pendants | Wells Diamonds", description: "Shop lab-grown diamond necklaces and pendants: angel wing, pink diamond, solitaire, teardrop and perfume bottle designs in 14K gold and sterling silver. Made to order.", url: "/necklaces" },
};

// First screen (user, 2026-11-11): a classic staple, a piece with a distinctive design, an easier price
// point and a visually striking piece, in that order; the rest follow newest first.
// Angel wing necklaces lead the page (user, 2026-12-03), ahead of that first screen.
const LEAD = [
  "pink-diamond-angel-wing-necklace",
  "yellow-diamond-angel-wing-necklace",
  "blue-diamond-angel-wing-necklace",
  "round-solitaire-diamond-necklace",
  "pink-perfume-bottle-diamond-necklace",
  "pink-teardrop-diamond-necklace",
  "blue-lagoon-diamond-necklace",
];

export default function NecklacesPage() {
  return (
    <CategoryCollection
      label="Necklaces"
      items={catalog
        .filter((i) => i.type === "Necklaces")
        .map((i) => ({ ...i, rank: LEAD.includes(i.slug) ? -10000 + LEAD.indexOf(i.slug) : i.addedRank }))}
    />
  );
}
