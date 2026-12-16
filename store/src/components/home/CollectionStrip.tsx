import Image from "next/image";
import Link from "next/link";
import ProductCarousel from "./ProductCarousel";
import { Cormorant_Garamond } from "next/font/google";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"] });

// Collection strip (user, 2026-12-12, after a Casa Celeste reference): a sideways-scrolling row of
// 4:5 photo tiles, each a doorway to a collection page, with its name in small capitals below.
// Bigger tiles (user, 2026-12-15, "图片再大一些", web and phone): three and a bit more than half fill the desktop screen
// (user, 2026-12-15, "显示三个多半"); one and a bit per screen on phones. The first
// four are the busiest entrances; the rest follow (Engagement Rings moved into the third slot and the Necklaces tile removed, user 2026-12-14; the Tennis tile keeps the black-top tennis bracelet photo). The Ring Stacks section leads (user, 2026-12-14: it replaced
// the Best Sellers tile). The In Color and Wings of Light tiles were dropped for an Engraving tile (user, 2026-12-16: the layered
// initial necklace worn, from the user's photo, cropped to 4:5; it opens /engraving).
// Images: the Moissanite tile (tennis necklace and moissanite rings worn, Pinterest phone-photo style, 2026-12-15; v2 (2026-12-16, the user's pick) = the original photo lightly graded toward their black-dress reference: skin slightly less orange, softer contrast, diamonds and gold untouched; a v3 composite with the reference's model was made and set aside) the Tennis tile (the user's seven-bracelet carat photo, labels removed and restored at 2k), and the Ring Stacks tile (the Aurelia stack worn on-hand, Pinterest phone-photo style, 2026-12-15,
// generated from the set's SKU shot and a Pinterest hand-shot reference; the grey pavement behind the hand was swapped for a
// cream carpet on 2026-12-16, user's request, Sunburst edit of the same photo) were made for this strip; the Engagement
// Rings tile is the user's ring-box photo (2026-12-14); the others are product photos already on the site.
// `light`: a white-backdrop shot (dark label on phones, no shade); `bright`: a pale photo that needs a deeper shade.
const TILES: { label: string; href: string; src: string; alt: string; light?: boolean; bright?: boolean }[] = [
  { label: "Ring Stacks", href: "/stacks", src: "/images/home/collections/ring-stacks-carpet.webp", alt: "A hand in a cream knit sweater over a cream carpet, wearing the Aurelia ring stack on the ring finger and two diamond bands on the middle finger" },
  { label: "Moissanite", href: "/moissanite", src: "/images/home/collections/moissanite-brown-satin-v2.webp", alt: "A hand resting on a chocolate-brown satin skirt in afternoon sun, wearing an oval solitaire ring and a pear-stone tennis bracelet" }, // the user's own photo, restored (2026-12-16)
  { label: "Engagement Rings", href: "/engagement", bright: true, src: "/images/home/collections/engagement-rings-v4.webp", alt: "A yellow gold marquise diamond ring with pink trillion side stones in a cream velvet ring box, held in sunlight" },
  { label: "Tennis", href: "/bracelets", src: "/images/home/collections/tennis-ctw.webp", alt: "Seven silver tennis bracelets of increasing carat weight worn side by side on a forearm" },
  { label: "Engraving", href: "/engraving", src: "/images/home/collections/initials-onbody.webp", alt: "A woman in a pale blue ribbed tank top wearing a layered initial necklace with a diamond R and a diamond drop chain" },
];

// Title block (user, 2026-12-15, when the strip moved up to the second screen): the same shape as
// Most Loved's — small-caps title, one line under it — so the two sections read as a pair.
export default function CollectionStrip() {
  return (
    <section aria-labelledby="collections-heading" className="bg-[#faf9f7] px-6 py-14 text-[#1d1d1f] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 text-center sm:mb-10 sm:text-left">
          <h2 id="collections-heading" className={`${serif.className} text-[1.9rem] uppercase leading-none tracking-[0.12em] sm:text-[2.4rem]`}>
            Shop by Collection
          </h2>
          <p className="mt-3 text-[15px] text-[#6e6e73]">Ring stacks, moissanite, engagement rings and more. Start where you like.</p>
        </div>
        <ProductCarousel label="Collections" cardClass="w-[78%] sm:w-[46%] lg:w-[calc((100%-6rem)/3.6)]">
          {TILES.map((t) => (
            <Link key={t.href} href={t.href} className="group relative block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e7e5e2]">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(max-width: 639px) 78vw, (max-width: 1023px) 46vw, 380px"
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
