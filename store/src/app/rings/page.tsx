import CategoryCollection from "@/components/shop/CategoryCollection";
import { byType } from "@/data/catalog";

export const metadata = {
  title: "Lab-Grown Diamond Rings",
  description:
    "Shop lab-grown diamond rings: solitaire, halo, pavé and three-stone styles in 14K gold and platinum, 1 to 4.5 carats. Made to order in your ring size.",
  alternates: { canonical: "/rings" },
  openGraph: { title: "Lab-Grown Diamond Rings | Wells Diamonds", description: "Shop lab-grown diamond rings: solitaire, halo, pavé and three-stone styles in 14K gold and platinum, 1 to 4.5 carats. Made to order in your ring size.", url: "/rings" },
};

// First screen (user, 2026-11-11): a classic staple, a piece with a distinctive design, an easier price
// point and a visually striking piece, in that order; the rest follow newest first.
const LEAD = [
  "oval-solitaire-diamond-ring", // yellow gold 4 ct oval card (user, 2026-12-10; was the radiant)
  "snowflake-cluster-diamond-ring",
  "pearl-chevron-diamond-ring",
  "yellow-pear-halo-diamond-ring",
];

export default function RingsPage() {
  return (
    <CategoryCollection
      label="Rings"
      showStyleTiles
      items={byType("Rings").map((i) => ({ ...i, rank: LEAD.includes(i.slug) ? -10000 + LEAD.indexOf(i.slug) : i.addedRank }))}
    />
  );
}
