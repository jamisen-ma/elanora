import CategoryAbout from "@/components/shop/CategoryAbout";
import CategoryCollection from "@/components/shop/CategoryCollection";
import { catalog } from "@/data/catalog";
import { CATEGORY_COPY } from "@/data/categoryCopy";
import { SHARE_IMAGE } from "@/lib/site";

// Wings of Light: the Angel Wing series (necklaces, earrings, bracelets in pink, blue and
// yellow), reached from the homepage theme window. Filter by jewelry type and stone color.

export const metadata = {
  title: "Angel Wing Diamond Necklaces & Jewelry",
  description:
    "The Wells Diamonds angel wing collection: pavé lab-grown diamond wings with a pink, yellow or blue pear-shaped diamond drop. Necklaces, bracelets and earrings in 14K gold.",
  alternates: { canonical: "/wings-of-light" },
  openGraph: { title: "Angel Wing Diamond Necklaces & Jewelry | Wells Diamonds", description: "The Wells Diamonds angel wing collection: pavé lab-grown diamond wings with a pink, yellow or blue pear-shaped diamond drop. Necklaces, bracelets and earrings in 14K gold.", url: "/wings-of-light", images: [SHARE_IMAGE] },
};

const COLORS = ["Pink", "Blue", "Yellow"];
const items = catalog.filter((i) => i.slug.includes("angel-wing"));
// Keyed in COLORS order, which is also the order of the Stone Color filter options.
const colorBySlug = Object.fromEntries(
  COLORS.flatMap((c) => items.filter((i) => i.slug.startsWith(c.toLowerCase())).map((i) => [i.slug, c])),
);

export default function WingsOfLightPage() {
  return (
    <>
      <CategoryCollection
        label="Wings of Light"
        items={items}
        showTypeFilter
        colorBySlug={colorBySlug}
        hero={{
          src: "/images/home/wings/wings-of-light-key-visual-v2.webp",
          alt: "A woman in a pink ribbed cami and blue jeans wearing the Wells Diamonds pink diamond angel wing necklace, drop earrings and bracelet in rose gold",
          eyebrow: "The Angel Wing Collection",
          headline: "Wings of Light",
          subline: "Pavé diamond wings, finished with a pear-shaped color drop in pink, blue, or yellow.",
          desktopPosition: "70% 30%",
          mobilePosition: "85% 30%",
        }}
      />
      <CategoryAbout copy={CATEGORY_COPY.wingsOfLight} />
    </>
  );
}
