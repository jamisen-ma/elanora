import Image from "next/image";
import Link from "next/link";
import ProductCarousel from "./ProductCarousel";

// Collection strip (user, 2026-12-12, after a Casa Celeste reference): a sideways-scrolling row of
// 4:5 photo tiles, each a doorway to a collection page, with its name in small capitals below.
// Four tiles fill the desktop screen and the fifth peeks in; two per screen on phones. The first
// four are the busiest entrances; the rest follow (Engagement Rings moved into the third slot and the Necklaces tile removed, user 2026-12-14; the Tennis tile keeps the black-top tennis bracelet photo). The Ring Stacks section leads (user, 2026-12-14: it replaced
// the Best Sellers tile).
// Images: the Moissanite tile was generated for this strip and the Engagement Rings tile is the user's ring-box
// photo (2026-12-14); the others are product photos already on the site.
const TILES = [
  { label: "Ring Stacks", href: "/stacks", light: true, src: "/images/stacks/aurelia/01-sku.webp", alt: "Three yellow gold rings nested as a stack: a chevron pavé band, an oval diamond ring and a marquise leaf crown band" },
  { label: "Moissanite", href: "/moissanite", src: "/images/home/collections/moissanite.webp", alt: "A silver moissanite tennis necklace and tennis bracelet in a blush velvet jewelry tray" },
  { label: "Engagement Rings", href: "/engagement", bright: true, src: "/images/home/collections/engagement-rings-v2.webp", alt: "A yellow gold marquise diamond ring with pink trillion side stones in a cream velvet ring box, held in sunlight" },
  { label: "Tennis", href: "/bracelets", src: "/images/catalog/round-diamond-tennis-bracelet/05-on-body-01.webp", alt: "A diamond tennis bracelet worn with a black top" },
  { label: "In Color", href: "/in-color", src: "/images/catalog/pink-diamond-angel-wing-necklace/05-on-body-v2.webp", alt: "A pink diamond angel wing necklace worn with a pink top" },
  { label: "Wings of Light", href: "/wings-of-light", src: "/images/catalog/blue-diamond-angel-wing-drop-earrings/05-on-ear-v3.webp", alt: "A blue diamond angel wing drop earring on an ear" },
];

export default function CollectionStrip() {
  return (
    <section aria-label="Collections" className="bg-[#faf9f7] px-6 py-14 text-[#1d1d1f] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px]">
        <ProductCarousel label="Collections" cardClass="w-[calc((100%-1rem)/2.2)] sm:w-[31%] lg:w-[20.5%]">
          {TILES.map((t) => (
            <Link key={t.href} href={t.href} className="group relative block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e7e5e2]">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 31vw, 300px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              {/* Phones: the name sits on the photo (user, 2026-12-14); white-backdrop shots take dark type and no shade */}
              {!t.light && <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent sm:hidden ${t.bright ? "h-1/2 from-black/70 via-black/40" : "h-2/5 from-black/55"}`}
                />}
              <p
                className={`absolute inset-x-0 bottom-0 px-2 pb-4 text-center text-[11px] font-medium uppercase leading-[1.4] tracking-[0.2em] sm:static sm:mt-5 sm:px-0 sm:pb-0 sm:text-[13px] sm:leading-normal sm:text-[#1d1d1f]/80 sm:transition-colors sm:group-hover:text-[#1d1d1f] ${
                  t.light ? "text-[#1d1d1f]/80" : "text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.55)] sm:[text-shadow:none]"
                }`}
              >
                {t.label}
              </p>
            </Link>
          ))}
        </ProductCarousel>
      </div>
    </section>
  );
}
