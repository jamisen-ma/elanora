import type { Metadata } from "next";
import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog, stoneVariantsOf } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Moissanite Jewelry",
  description:
    "Shop Wells Diamonds moissanite jewelry: tennis necklaces, tennis bracelets, solitaire rings and ring sets with the same fire and sparkle as diamond, at a fraction of the price.",
  alternates: { canonical: "/moissanite" },
  openGraph: { title: "Moissanite Jewelry | Wells Diamonds", description: "Shop Wells Diamonds moissanite jewelry: tennis necklaces, tennis bracelets, solitaire rings and ring sets with the same fire and sparkle as diamond, at a fraction of the price.", url: "/moissanite", images: [SHARE_IMAGE] },
};

// Every piece sold in moissanite: the moissanite-only pieces plus the moissanite variant of each design
// that offers it as a Stone option (the oval solitaire, the classic tennis bracelet). Newest first.
const moissanite = catalog
  .flatMap((i) => stoneVariantsOf(i))
  .filter((i) => i.stoneGroup === "Moissanite")
  .map((i) => ({ ...i, rank: i.addedRank }));

export default function MoissanitePage() {
  return (
    <>
      <CategoryCollection
        label="Moissanite"
        items={moissanite}
        showTypeFilter
        banner={{
          title: "Moissanite",
          subline: "The same fire and sparkle as diamond, at a fraction of the price.",
          photo: { src: "/images/shop/banner/moissanite-champagne.webp", alt: "A woman in a black strapless dress and white fur stole wearing a diamond necklace, holding a glass of champagne" },
          tiles: [
            { type: "Rings", image: "/images/shop/tiles/moissanite-rings.webp" },
            { type: "Necklaces", image: "/images/shop/tiles/moissanite-necklaces.webp" },
            { type: "Bracelets", image: "/images/shop/tiles/moissanite-bracelets.webp" },
          ],
        }}
      />
      <CategoryAbout copy={CATEGORY_COPY.moissanite} />
    </>
  );
}
