import HeroSlides from "@/components/home/HeroSlides";
import {
  AboutWellsDiamonds,
  CustomIdea,
  PopularStyles,
  SignaturePieces,
  TheEdit,
} from "@/components/home/HomeSections";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* ============================================ */}
      {/* HERO — Campaign image                        */}
      {/* ============================================ */}
      {/* Full-bleed first screen: the image fills everything below the announcement
          bar (phones: 100lvh − --promo-h, so it also fills the space under the browser's floating
          toolbar; desktop: 100svh − --promo-h) and the transparent header floats over it.
          Desktop (lg+): copy sits in the empty wall on the left, just below the visual centre
          and clear of the header. Mobile/tablet: each slide's headline sits over the photo
          at the bottom left, with a progress line. Each slide has its own headline and line,
          cross-fading with its photo, and Explore leads to Shop by Category. */}
      <section className="relative bg-white">
        <div data-hero-frame data-hero-tone="light" className="relative h-[calc(100lvh-var(--promo-h))] overflow-hidden bg-[#e7e5e2] lg:h-[calc(100svh-var(--promo-h))]">
          {/* Campaign images, cross-fading in a loop (parallax on scroll). Below lg each slide
              carries its own headline over the photo, Graff-style. */}
          <h1 className="sr-only">Modern Jewelry, Made for You</h1>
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
      {/* 02 — MOST LOVED, the second screen           */}
      {/* ============================================ */}
      {/* Products and order: src/data/signaturePieces.ts (adjusted from TikTok results). */}
      <SignaturePieces />

      {/* ============================================ */}
      {/* 03 — SHOP BY CATEGORY                        */}
      {/* ============================================ */}
      <PopularStyles />

      {/* "The Collections" window (SeriesEntry, links to /series) removed from the homepage on
          2026-12-10 at the user's request; the component and the /series page are kept. */}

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
