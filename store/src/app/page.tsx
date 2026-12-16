import HeroSlides from "@/components/home/HeroSlides";
import {
  AboutWellsDiamonds,
  BrandAesthetic,
  CustomIdea,
  SignaturePieces,
  TheEdit,
} from "@/components/home/HomeSections";
import CollectionStrip from "@/components/home/CollectionStrip";
import type { Metadata } from "next";
import { SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    images: [SHARE_IMAGE],
  },
};

export default function HomePage() {
  return (
    <>
      {/* ============================================ */}
      {/* HERO — Campaign image                        */}
      {/* ============================================ */}
      {/* Desktop (lg+): the photo fills everything below the announcement bar (100svh − --promo-h)
          and the transparent header floats over it. Phones and tablets (user, 2026-12-11, after a
          Casa Celeste reference): a shorter 4:5 photo, so the Most Loved title block and the first
          product cards show on the first scroll instead of a full-screen image. No copy on the photo. */}
      <section className="relative bg-white">
        <div data-hero-frame data-hero-tone="light" className="relative aspect-[4/5] overflow-hidden bg-[#e7e5e2] lg:aspect-auto lg:h-[calc(100svh-var(--promo-h))]">
          {/* Campaign images, cross-fading in a loop (parallax on scroll). Below lg each slide
              carries its own headline over the photo, Graff-style. */}
          <h1 className="sr-only">Wells Diamonds: Lab-Grown Diamond Jewelry, Made to Order</h1>
          <HeroSlides
            fades={false}
            slides={[
              {
                src: "/images/hero/hero-coupe-white.webp",
                alt: "A woman in an ivory satin slip dress holding a champagne coupe against a white backdrop, wearing a Wells Diamonds oval lab-grown diamond ring stack and a diamond tennis bracelet",
                mobilePosition: "50% 50%",
                desktopPosition: "50% 50%",
              },
            ]}
          />

        </div>

      </section>

      {/* ============================================ */}
      {/* 02 — COLLECTIONS (sideways row of tiles)     */}
      {/* ============================================ */}
      {/* Swapped with Most Loved (user, 2026-12-15): the collection doorways come right under the hero. */}
      <CollectionStrip />

      {/* ============================================ */}
      {/* BRAND AESTHETIC — mosaic + text window       */}
      {/* ============================================ */}
      <BrandAesthetic />

      {/* "Shop by Category" (PopularStyles, four category cards) removed from the homepage on
          2026-12-12 at the user's request; the component is kept in HomeSections. */}

      {/* "The Collections" window (SeriesEntry, links to /series) removed from the homepage on
          2026-12-10 at the user's request; the component and the /series page are kept. */}

      {/* ============================================ */}
      {/* 03 — THE CLASSICS                            */}
      {/* ============================================ */}
      {/* Products and order: src/data/signaturePieces.ts (the classic staples; was Most Loved). */}
      <SignaturePieces />

      {/* ============================================ */}
      {/* 04 — CUSTOM DESIGN ("Design your jewelry")   */}
      {/* ============================================ */}
      <CustomIdea />

      {/* "Our favorite pieces" became the Most Loved section above (2026-12-10). */}

      {/* ============================================ */}
      {/* 05 — GEMSTONES                               */}
      {/* ============================================ */}
      {/* Gemstones (coloured stones) section hidden for now — <Gemstones /> from HomeSections, add back when needed */}

      {/* ============================================ */}
      {/* 06 — MADE TO ORDER                           */}
      {/* ============================================ */}

      {/* ============================================ */}
      {/* THE EDIT — newest videos (src/data/theEdit.ts) */}
      {/* ============================================ */}
      <TheEdit />

      {/* ============================================ */}
      {/* 07 — ABOUT Wells Diamonds                           */}
      {/* ============================================ */}
      <AboutWellsDiamonds />
    </>
  );
}
