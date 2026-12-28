import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Lab-Grown Diamond Earrings & Studs",
  description:
    "Shop lab-grown diamond earrings: solitaire studs, halo studs and colored diamond earrings in 9K, 14K and 18K gold. Made to order.",
  alternates: { canonical: "/earrings" },
  openGraph: { title: "Lab-Grown Diamond Earrings & Studs | Wells Diamonds", description: "Shop lab-grown diamond earrings: solitaire studs, halo studs and colored diamond earrings in 9K, 14K and 18K gold. Made to order.", url: "/earrings", images: [SHARE_IMAGE] },
};

// The halo studs added with a single image so far go last (user, 2026-11-08); the rest are newest first.
const LAST = [
  "princess-halo-diamond-stud-earrings",
  "asscher-halo-diamond-stud-earrings",
  "cushion-halo-diamond-stud-earrings",
  "radiant-halo-diamond-stud-earrings",
  "marquise-halo-diamond-stud-earrings",
];

// First screen: the pear solitaire studs lead (user, 2026-11-26), then the oval drop huggies and the
// round and oval solitaire studs (user, 2026-12-10), then (user, 2026-11-11) a piece with a distinctive
// design, an easier price point and a visually striking piece, in that order; the rest follow newest
// first. (The round halo studs that used to follow the pear studs no longer show: the halo studs are one
// card, the marquise pair.)
const LEAD = [
  "pear-solitaire-diamond-stud-earrings",
  "oval-diamond-drop-huggie-earrings",
  "round-solitaire-diamond-stud-earrings",
  "oval-solitaire-diamond-stud-earrings",
  "marquise-diamond-ear-climber",
  "pink-heart-halo-diamond-stud-earrings",
  "blue-diamond-angel-wing-drop-earrings",
];

export default function EarringsPage() {
  return (
    <>
      <CategoryCollection
        label="Earrings"
        items={catalog
          .filter((i) => i.type === "Earrings")
          .map((i) => ({ ...i, rank: LEAD.includes(i.slug) ? -10000 + LEAD.indexOf(i.slug) : LAST.includes(i.slug) ? 10000 + LAST.indexOf(i.slug) : i.addedRank }))}
      />
      <CategoryAbout copy={CATEGORY_COPY.earrings} />
    </>
  );
}
