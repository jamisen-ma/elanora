import CategoryCollection from "@/components/shop/CategoryCollection";
import { inCollection } from "@/data/catalog";
import DesignSteps from "@/components/shop/DesignSteps";

// Engagement & Bridal is a collection, not a jewelry category: it lists every product
// tagged "engagement-bridal" (rings today; bands, earrings etc. later), using the same
// product records the category pages use.

export const metadata = {
  title: "Lab-Grown Diamond Engagement Rings",
  description:
    "Lab-grown diamond engagement rings and bridal jewelry: solitaire, halo, pavé and three-stone settings in 14K gold and platinum. Design your own ring, made to order.",
  alternates: { canonical: "/engagement" },
  openGraph: { title: "Lab-Grown Diamond Engagement Rings | Wells Diamonds", description: "Lab-grown diamond engagement rings and bridal jewelry: solitaire, halo, pavé and three-stone settings in 14K gold and platinum. Design your own ring, made to order.", url: "/engagement" },
};

export default function EngagementPage() {
  return (
    <CategoryCollection
      label="Engagement & Bridal"
      items={inCollection("engagement-bridal").map((i) => ({ ...i, rank: i.addedRank }))} // newest first
      showTypeFilter
      hero={{
        src: "/images/heroes/engagement-bridal-v5.webp",
        alt: "A bride in an ivory silk dress with a small bow at the waist, holding a bouquet of white roses and wearing a Wells Diamonds round diamond engagement ring",
        headline: "Engagement & Bridal Rings.",
        subline: "Lab-grown diamonds. Made to order.",
        desktopPosition: "60% 50%",
        mobilePosition: "64% 62%",
        // no hero button: the Design Your Ring steps right below carry it (avoids two in a row)
      }}
      intro={<DesignSteps />}
    />
  );
}
