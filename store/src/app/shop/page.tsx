import type { Metadata } from "next";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog } from "@/data/catalog";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop All Lab-Grown Diamond Jewelry",
  description:
    "Shop all Wells Diamonds jewelry: lab-grown diamond necklaces, rings, earrings and tennis bracelets in 9K, 14K and 18K gold, made to order.",
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop All Lab-Grown Diamond Jewelry | Wells Diamonds", description: "Shop all Wells Diamonds jewelry: lab-grown diamond necklaces, rings, earrings and tennis bracelets in 9K, 14K and 18K gold, made to order.", url: "/shop", images: [SHARE_IMAGE] },
};

// The lab-grown diamond shop: every piece except the moissanite-only ones, which live on /moissanite
// (user, 2026-12-12). Newest products first (Featured sort follows the order products were added).
export default function ShopPage() {
  return (
    <CategoryCollection
      label="All Jewelry"
      items={catalog.filter((i) => i.stoneGroup !== "Moissanite").map((i) => ({ ...i, rank: i.addedRank }))}
      showTypeFilter
      banner={{
        title: "Lab-Grown Diamonds",
        subline: "Lab-grown diamond jewelry in 9K, 14K and 18K gold, made to order for the life you live.",
        photo: { src: "/images/shop/banner/tennis-layers.webp", alt: "Three layered diamond tennis necklaces worn with a white satin slip dress" },
        // Every category of the site in one row (user, 2026-12-14): the type tiles filter this grid, the
        // other three link to their own pages.
        tiles: [
          { type: "Rings", image: "/images/shop/tiles/lab-grown-rings.webp" },
          { label: "Engagement Rings", href: "/engagement", image: "/images/shop/tiles/lab-grown-engagement-rings.webp" },
          { label: "Wedding Bands", href: "/bands", image: "/images/shop/tiles/lab-grown-wedding-bands.webp" },
          { label: "Ring Stacks", href: "/stacks", image: "/images/shop/tiles/lab-grown-ring-stacks.webp" },
          { type: "Necklaces", image: "/images/shop/tiles/lab-grown-necklaces.webp" },
          { type: "Earrings", image: "/images/shop/tiles/lab-grown-earrings.webp" },
          { type: "Bracelets", image: "/images/shop/tiles/lab-grown-bracelets.webp" },
        ],
      }}
    />
  );
}
