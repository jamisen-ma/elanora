import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { byType } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

// Wedding Bands (user, 2026-12-14, one of the category tabs): every ring whose name ends in "Band" — the
// stacking bands sold on their own. A band belongs here by its name, so a new band needs no extra flag.

export const metadata = {
  title: "Wedding Bands",
  description: "Lab-grown diamond wedding and stacking bands: chevron, pavé, lace and crown bands made to sit with an engagement ring, in 9K, 14K or 18K gold.",
  alternates: { canonical: "/bands" },
  openGraph: { title: "Wedding Bands | Wells Diamonds", description: "Lab-grown diamond wedding and stacking bands made to sit with an engagement ring, in 9K, 14K or 18K gold.", url: "/bands", images: [SHARE_IMAGE] },
};

export default function BandsPage() {
  return (
    <>
      <CategoryCollection
        label="Wedding Bands"
        noun="bands"
        tagline="Bands shaped to sit flush with your engagement ring. Choose your size and you're done."
        items={byType("Rings")
          .filter((i) => /\bBand$/.test(i.name) && i.stoneGroup !== "Moissanite") // lab-grown diamond bands only
          .map((i) => ({ ...i, rank: i.addedRank }))} // newest first
      />
      <CategoryAbout copy={CATEGORY_COPY.bands} />
    </>
  );
}
