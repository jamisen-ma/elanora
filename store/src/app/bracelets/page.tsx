import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Lab-Grown Diamond Tennis Bracelets",
  description:
    "Shop lab-grown diamond tennis bracelets in round and emerald cut, plus angel wing and heart bracelets, in 9K, 14K and 18K gold. Made to order in your length.",
  alternates: { canonical: "/bracelets" },
  openGraph: { title: "Lab-Grown Diamond Tennis Bracelets | Wells Diamonds", description: "Shop lab-grown diamond tennis bracelets in round and emerald cut, plus angel wing and heart bracelets, in 9K, 14K and 18K gold. Made to order in your length.", url: "/bracelets", images: [SHARE_IMAGE] },
};

// First screen (user, 2026-11-11): a classic staple, a piece with a distinctive design, an easier price
// point and a visually striking piece, in that order; the rest follow newest first.
const LEAD = [
  "round-diamond-tennis-bracelet",
  "pink-diamond-angel-wing-bracelet",
  "pink-heart-diamond-bracelet",
  "emerald-cut-diamond-tennis-bracelet",
];

export default function BraceletsPage() {
  return (
    <>
      <CategoryCollection
        label="Bracelets"
        items={catalog
          .filter((i) => i.type === "Bracelets")
          .map((i) => ({ ...i, rank: i.addedRank }))
          .map((i) => (LEAD.includes(i.slug) ? { ...i, rank: -10000 + LEAD.indexOf(i.slug) } : i))}
      />
      <CategoryAbout copy={CATEGORY_COPY.bracelets} />
    </>
  );
}
