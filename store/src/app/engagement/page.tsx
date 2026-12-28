import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { inCollection } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

// Engagement Rings (user, 2026-12-14): the old Engagement & Bridal page with its editorial hero is gone; this is
// one of the category tabs in the Pride-style layout. It lists the engagement rings tagged "engagement-bridal",
// without the bands (they have their own tab, /bands) and the ring-stack sets (/stacks). It is a plain shop page:
// the Design Your Ring steps live on the custom page (/custom) only (user, 2026-12-14).

export const metadata = {
  title: "Lab-Grown Diamond Engagement Rings",
  description:
    "Lab-grown diamond engagement rings: solitaire, halo, pavé and three-stone settings in 14K gold and platinum. Design your own ring, made to order.",
  alternates: { canonical: "/engagement" },
  openGraph: { title: "Lab-Grown Diamond Engagement Rings | Wells Diamonds", description: "Lab-grown diamond engagement rings: solitaire, halo, pavé and three-stone settings in 14K gold and platinum. Design your own ring, made to order.", url: "/engagement", images: [SHARE_IMAGE] },
};

export default function EngagementPage() {
  return (
    <>
      <CategoryCollection
        label="Engagement Rings"
        noun="rings"
        tagline="Lab-grown diamonds, made to order. Choose your metal, carat and size and you're done."
        items={inCollection("engagement-bridal")
          .filter((i) => i.type === "Rings" && !i.stack && !/\bBand$/.test(i.name))
          .map((i) => ({ ...i, rank: i.addedRank }))} // newest first
      />
      <CategoryAbout copy={CATEGORY_COPY.engagement} />
    </>
  );
}
