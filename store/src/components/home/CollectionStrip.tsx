import Image from "next/image";
import Link from "next/link";
import ProductCarousel from "./ProductCarousel";

// Collection strip (user, 2026-12-12, after a Casa Celeste reference): a sideways-scrolling row of
// 4:5 photo tiles, each a doorway to a collection page, with its name in small capitals below.
// Four tiles fill the desktop screen and the fifth peeks in; two per screen on phones. The first
// four are the busiest entrances (best sellers, moissanite, necklaces, tennis); the rest follow.
// Images: the first two were generated for this strip; the others are product photos already on the site.
const TILES = [
  { label: "Best Sellers", href: "/shop", src: "/images/home/collections/best-sellers.webp", alt: "Diamond stud earrings, a solitaire pendant and a slim band ring scattered over a pink anthurium flower on ivory silk" },
  { label: "Moissanite", href: "/moissanite", src: "/images/home/collections/moissanite.webp", alt: "A silver moissanite tennis necklace and tennis bracelet in a blush velvet jewelry tray" },
  { label: "Necklaces", href: "/necklaces", src: "/images/catalog/classic-moissanite-tennis-necklace/06-on-body-layered-v4.webp", alt: "Three tennis necklaces layered on a neckline" },
  { label: "Tennis", href: "/bracelets", src: "/images/catalog/round-diamond-tennis-bracelet/05-on-body-01.webp", alt: "A diamond tennis bracelet worn with a black top" },
  { label: "Engagement & Bridal", href: "/engagement", src: "/images/catalog/oval-solitaire-diamond-ring/05-on-hand-lux.webp", alt: "An oval solitaire engagement ring on a hand resting on a cream knit" },
  { label: "In Color", href: "/in-color", src: "/images/catalog/pink-diamond-angel-wing-necklace/05-on-body-v2.webp", alt: "A pink diamond angel wing necklace worn with a pink top" },
  { label: "Wings of Light", href: "/wings-of-light", src: "/images/catalog/blue-diamond-angel-wing-drop-earrings/05-on-ear-v3.webp", alt: "A blue diamond angel wing drop earring on an ear" },
];

export default function CollectionStrip() {
  return (
    <section aria-label="Collections" className="bg-[#faf9f7] px-6 py-14 text-[#1d1d1f] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px]">
        <ProductCarousel label="Collections" cardClass="w-[calc((100%-1rem)/2.2)] sm:w-[31%] lg:w-[20.5%]">
          {TILES.map((t) => (
            <Link key={t.href} href={t.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e7e5e2]">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 31vw, 300px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 text-center text-[12px] font-medium uppercase tracking-[0.2em] text-[#1d1d1f]/80 transition-colors group-hover:text-[#1d1d1f] sm:mt-5 sm:text-[13px]">
                {t.label}
              </p>
            </Link>
          ))}
        </ProductCarousel>
      </div>
    </section>
  );
}
