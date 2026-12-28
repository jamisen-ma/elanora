import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { STACKS_HREF, stackProducts } from "@/data/stacks";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

// The Ring Stacks section (user, 2026-12-14): the set products (data/stacks.ts) in the category page layout,
// each card opening the set's product page with its stack configurator.

export const metadata = {
  title: "Ring Stacks",
  description: "Lab-grown diamond ring stacks: an engagement ring with the bands designed to sit with it. Buy the set or any ring on its own, made to order in 9K, 14K or 18K gold.",
  alternates: { canonical: STACKS_HREF },
  openGraph: { title: "Ring Stacks | Wells Diamonds", description: "Lab-grown diamond ring stacks: an engagement ring with the bands designed to sit with it. Buy the set or any ring on its own.", url: STACKS_HREF, images: [SHARE_IMAGE] },
};

export default function StacksPage() {
  return (
    <>
      <CategoryCollection
        label="Ring Stacks"
        noun="stacks"
        tagline="Every stack exactly as pictured. Choose your size and you're done."
        items={stackProducts().map((i) => ({ ...i, rank: i.addedRank }))} // newest first
      />
      <CategoryAbout copy={CATEGORY_COPY.stacks} />
    </>
  );
}
