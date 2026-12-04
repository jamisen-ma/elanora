import type { Metadata } from "next";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Shop All Lab-Grown Diamond Jewelry",
  description:
    "Shop all Wells Diamonds jewelry: lab-grown diamond necklaces, rings, earrings and tennis bracelets in 14K and 18K gold, made to order.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop All Lab-Grown Diamond Jewelry | Wells Diamonds", description: "Shop all Wells Diamonds jewelry: lab-grown diamond necklaces, rings, earrings and tennis bracelets in 14K and 18K gold, made to order.", url: "/shop" },
};

// Newest products first (Featured sort follows the order products were added).
export default function ShopPage() {
  return (
    <CategoryCollection
      label="All Jewelry"
      items={catalog.map((i) => ({ ...i, rank: i.addedRank }))}
      showTypeFilter
    />
  );
}
