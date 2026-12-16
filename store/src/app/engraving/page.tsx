import CategoryCollection from "@/components/shop/CategoryCollection";
import { getCatalogItem, type CatalogItem } from "@/data/catalog";

// Engraving (user, 2026-12-16, "篆刻分类"): the pieces made with the customer's own letters or hand-engraved
// detail — the initial and name necklaces and the hand-engraved rings. Listed by slug, in this order.
const SLUGS = [
  "initial-r-layered-diamond-necklace",
  "diamond-initial-necklace",
  "elanora-name-necklace",
  "oval-hand-engraved-diamond-ring",
  "marquise-hand-engraved-diamond-ring",
];

export const metadata = {
  title: "Engraving",
  description: "Engraved and personalized lab-grown diamond jewelry: initial and name necklaces and hand-engraved rings, made to order with your letters.",
  alternates: { canonical: "/engraving" },
  openGraph: { title: "Engraving | Wells Diamonds", description: "Engraved and personalized lab-grown diamond jewelry: initial and name necklaces and hand-engraved rings, made to order.", url: "/engraving" },
};

export default function EngravingPage() {
  const items = SLUGS.map(getCatalogItem).filter((i): i is CatalogItem => !!i).map((i, n) => ({ ...i, rank: n }));
  return (
    <CategoryCollection
      label="Engraving"
      noun="pieces"
      tagline="Your initials, your name, your details. Engraved to order."
      items={items}
    />
  );
}
