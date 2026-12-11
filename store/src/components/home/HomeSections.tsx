import { type ReactNode } from "react";
import { FromSalePrice } from "@/components/SalePrice";
import Image from "next/image";
import Link from "next/link";
import { colorImage, type ICColor } from "@/data/inColor";
import { catalog, productHref, onBodyImage } from "@/data/catalog";
import ProductFrame from "@/components/shop/ProductFrame";
import AboutLetter from "./AboutLetter";
import ProductCarousel from "./ProductCarousel";
import EditVideoCard from "@/components/edit/EditVideoCard";
import { editVideosNewestFirst } from "@/data/theEdit";
import { SIGNATURE_PIECES } from "@/data/signaturePieces";
import { cormorant as serif, productSerif } from "@/lib/fonts";

// Homepage sections after the hero:
// Signature pieces → popular styles (shop by category) → custom idea → The Edit videos → About. (Gemstones is kept
// below but not shown on the homepage for now.)
// Copy is deliberately short and literal. Palette: white / warm ivory / charcoal;
// the only color comes from the gemstone photography.

/* ---------- shared bits ---------- */

function Label({ children, as: Tag = "p" }: { children: ReactNode; as?: "p" | "h2" }) {
  return (
    <Tag className="text-[13px] font-medium uppercase tracking-[0.32em] text-[#1d1d1f]/70">{children}</Tag>
  );
}

function Headline({ children }: { children: ReactNode }) {
  return (
    <p
      className={`${serif.className} mt-5 text-balance text-[2rem] leading-[1.12] tracking-[-0.01em] sm:text-[2.5rem] lg:text-[2.75rem]`}
    >
      {children}
    </p>
  );
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative inline-block pb-1.5 text-[13px] font-medium uppercase tracking-[0.22em] text-[#1d1d1f]"
    >
      {children}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-[#1d1d1f]/25" />
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#1d1d1f] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
    </Link>
  );
}

/* ---------- 02 — Shop by category ---------- */

// One card per jewelry category, each with a representative piece's photo (on-body photo on
// hover) and a link to the category page. Change `slug` to show a different piece.
const CATEGORY_CARDS = [
  { label: "Necklaces", href: "/necklaces", slug: "pink-diamond-angel-wing-necklace" }, // pink angel wing (user, 2026-12-11)
  { label: "Rings", href: "/rings", slug: "snowflake-cluster-diamond-ring" },
  { label: "Earrings", href: "/earrings", slug: "blue-diamond-angel-wing-drop-earrings" },
  { label: "Bracelets", href: "/bracelets", slug: "round-diamond-tennis-bracelet" },
];

export function PopularStyles() {
  const cards = CATEGORY_CARDS.map((c) => ({ ...c, item: catalog.find((p) => p.slug === c.slug) }));

  return (
    <section id="popular-styles" aria-labelledby="popular-styles-heading" className="scroll-mt-16 bg-white px-6 pb-16 pt-10 text-[#1d1d1f] sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <Label as="h2"><span id="popular-styles-heading">Shop by Category</span></Label>
        </div>

        {/* phones and tablets: a 2 × 2 grid; desktop: one row of four */}
        <ul className="mx-auto mt-8 grid max-w-[1200px] grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 md:grid-cols-4 md:gap-y-0">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="group block">
                <ProductFrame
                  src={c.item?.images[0]?.src}
                  alt={c.label}
                  hoverSrc={c.item ? onBodyImage(c.item) : undefined}
                  sizes="(max-width: 767px) 50vw, 25vw"
                />
                <div className="mt-3 text-center sm:mt-5">
                  <h3 className={`${productSerif.className} text-[17px] font-normal leading-snug tracking-[-0.01em] sm:text-[20px]`}>{c.label}</h3>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#6e6e73] transition-colors group-hover:text-[#1d1d1f] sm:mt-1.5 sm:text-[12px] sm:tracking-[0.2em]">
                    Shop {c.label} &rarr;
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 03 — Start with your own idea ---------- */

export function CustomIdea() {
  return (
    <section aria-labelledby="custom-idea-heading" className="bg-[#faf7f3] px-6 py-16 text-[#1d1d1f] sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 md:grid-cols-[1fr_1fr] md:gap-14 lg:gap-20">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden md:order-2 md:aspect-[5/4]">
          <Image
            src="/images/made-yours/products/editorial-your-way.webp"
            alt="Loose diamonds and a ring setting ready to inspire a custom design"
            fill
            unoptimized
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="text-center md:order-1 md:text-left">
          <Label as="h2"><span id="custom-idea-heading">Lab-Grown Diamond Custom Design</span></Label>
          <p className={`${serif.className} mt-5 text-balance text-[2rem] leading-[1.12] tracking-[-0.01em] sm:text-[2.5rem] lg:text-[2.75rem]`}>
            Dream it. We’ll make it.
          </p>
          <p className="mx-auto mt-4 max-w-md text-[16px] leading-[1.75] text-[#1d1d1f]/70 md:mx-0">
            Choose your lab-grown diamond, your metal and your design. We’ll craft a piece made only for you.
          </p>
          <div className="mt-7">
            <Link href="/custom" className="inline-flex min-h-11 items-center bg-[#1d1d1f] px-7 text-[13px] font-medium uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-85">
              Design Your Jewelry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 — Gemstones ---------- */

const GEM_COLORS: ICColor[] = ["Pink", "Blue", "Green", "Yellow"];

export function Gemstones() {
  return (
    <section aria-labelledby="gemstones-heading" className="bg-[#faf7f3] pb-24 text-center text-[#1d1d1f] sm:pb-28 lg:pb-32">
      {/* Existing IN COLOR photography; its warm white matches the section. */}
      <div className="relative mx-auto max-w-[1120px]">
        <Image
          src="/images/in-color/in-color-mobile.webp"
          alt="A blue pear-cut gemstone necklace above a yellow oval gemstone ring and a pink pear-cut gemstone ring"
          width={1000}
          height={1040}
          unoptimized
          sizes="100vw"
          className="block h-auto w-full lg:hidden"
        />
        <Image
          src="/images/in-color/in-color-desktop.webp"
          alt="A blue pear-cut gemstone necklace between a yellow oval gemstone ring and a pink pear-cut gemstone ring"
          width={1677}
          height={725}
          unoptimized
          sizes="100vw"
          className="hidden h-auto w-full lg:block [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent),linear-gradient(to_bottom,transparent,#000_10%,#000_84%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
        />
      </div>

      <div className="px-6 pt-6 lg:pt-2">
        <Label as="h2">
          <span id="gemstones-heading">Gemstones</span>
        </Label>
        <Headline>Choose your favorite color.</Headline>

        <ul className="mx-auto mt-12 grid max-w-[560px] grid-cols-4 gap-2 sm:mt-14 sm:gap-6">
          {GEM_COLORS.map((c) => (
            <li key={c}>
              <Link href={`/in-color?color=${c.toLowerCase()}`} className="group block">
                <div className="relative mx-auto aspect-square w-full max-w-[110px]">
                  {/* Stone shot is on pure white; multiply melts it into the ivory. */}
                  <Image
                    src={colorImage(c)}
                    alt=""
                    fill
                    unoptimized
                    sizes="110px"
                    className="object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <span className="mt-2 inline-block border-b border-transparent pb-1 text-[13px] font-medium uppercase tracking-[0.24em] transition-colors group-hover:border-[#1d1d1f]/30">
                  {c}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <TextLink href="/in-color">Shop Gemstones &rarr;</TextLink>
        </div>
      </div>
    </section>
  );
}

/* ---------- 02 — Most Loved (second screen, right under the hero) ---------- */

// A sideways-scrolling row of product cards. The products and their order come from
// src/data/signaturePieces.ts (changed from TikTok results); any number of pieces works.
export function SignaturePieces() {
  const items = SIGNATURE_PIECES.map((slug) => catalog.find((p) => p.slug === slug)).filter((p) => p !== undefined);
  if (!items.length) return null;
  return (
    <section aria-labelledby="signature-heading" className="bg-[#faf7f3] py-14 text-[#1d1d1f] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 id="signature-heading" className={`${serif.className} text-[1.9rem] uppercase leading-none tracking-[0.12em] sm:text-[2.4rem]`}>
              Most Loved
            </h2>
            <p className="mt-3 text-[15px] text-[#6e6e73]">Everyone’s favorites, right now.</p>
          </div>
          <Link
            href="/shop"
            className="hidden min-h-11 shrink-0 items-center border border-[#1d1d1f] px-7 text-[13px] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-[#1d1d1f] hover:text-white sm:inline-flex"
          >
            Shop All
          </Link>
        </div>

        <div className="mt-8 sm:mt-10">
          <ProductCarousel label="Most loved pieces">
            {items.map((p, i) => (
              <Link key={p.slug} href={productHref(p)} className="group block">
                <ProductFrame
                  src={p.images[0]?.src}
                  alt={p.name}
                  hoverSrc={onBodyImage(p)}
                  priority={i < 5}
                  sizes="(max-width: 640px) 66vw, (max-width: 1024px) 38vw, 22vw"
                />
                <div className="mt-4">
                  <h3 className={`${productSerif.className} text-[16px] font-normal leading-snug tracking-[-0.01em] sm:text-[17px]`}>{p.name}</h3>
                  <p className="mt-1.5 text-[15px] text-[#6e6e73] [&>span]:justify-start"><FromSalePrice item={p} /></p>
                </div>
              </Link>
            ))}
          </ProductCarousel>
        </div>

        <div className="mt-8 sm:hidden">
          <TextLink href="/shop">Shop All &rarr;</TextLink>
        </div>
      </div>
    </section>
  );
}

/* ---------- 05 — THE EDIT: newest videos ---------- */

// Newest four videos from src/data/theEdit.ts; the section hides itself until there is one.
export function TheEdit() {
  const videos = editVideosNewestFirst().slice(0, 4);
  if (!videos.length) return null;
  return (
    <section aria-labelledby="the-edit-heading" className="bg-white px-6 py-14 text-[#1d1d1f] sm:py-16 md:px-10 lg:py-20">
      <div className="text-center">
        <Label as="h2">
          <span id="the-edit-heading">The Edit</span>
        </Label>
        <Headline>Jewelry, up close.</Headline>
        <div className="mt-6">
          <TextLink href="/the-edit">View All &rarr;</TextLink>
        </div>
      </div>

      <ul className="mx-auto mt-8 grid max-w-[1280px] grid-cols-2 gap-x-4 gap-y-10 sm:mt-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {/* phones: the newest two only; four from tablet up */}
        {videos.map((v, i) => (
          <li key={v.id} className={i >= 2 ? "hidden md:block" : undefined}>
            <EditVideoCard video={v} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 06 — About ---------- */

export function AboutWellsDiamonds() {
  // Brand story as a sealed letter that opens on scroll (see AboutLetter).
  return <AboutLetter />;
}
