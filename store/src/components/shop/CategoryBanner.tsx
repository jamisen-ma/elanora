import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import type { JewelryType } from "@/data/catalog";

// Category banner at the top of a shop page, laid out like the TYC Fine Jewellers reference the user
// sent on 2026-12-12: one pale champagne band, the title, one line and a row of translucent category tiles
// centred on the full width, and an editorial photo pinned to the right edge whose left side fades into
// the band. Below lg the photo sits on top and the copy and tiles follow. A tile with a `type` filters the
// grid below to that jewelry type (picking it again shows everything); a tile with an `href` links to that
// category page. The tiles carry every category the old text tab row had (user, 2026-12-14: keep the pink
// banner as the only category strip and add the missing categories to it), so the row shrinks to fit them
// in one line beside the photo.

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"] });
// Champagne white-gold band (user, 2026-12-15: "横幅背景变成香槟白金色"); it was the pale pink #f4e4e3 before.
const BAND = "#f1e9db";

export interface CategoryBannerProps {
  title: string;
  subline: string;
  photo: { src: string; alt: string };
  tiles: ({ label?: string; image: string } & ({ type: JewelryType; href?: undefined } | { href: string; type?: undefined }))[];
}

export default function CategoryBanner({
  title,
  subline,
  photo,
  tiles,
  active,
  onPick,
}: CategoryBannerProps & { active: string[]; onPick: (type: JewelryType) => void }) {
  return (
    <section aria-label={`${title}: shop by category`} className="relative overflow-hidden text-[#1d1d1f]" style={{ backgroundColor: BAND }}>
      {/* Photo: a block on top below lg; pinned to the right edge from lg, fading into the band on its left */}
      <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[34%]">
        <Image src={photo.src} alt={photo.alt} fill unoptimized priority sizes="(max-width: 1023px) 100vw, 34vw" className="object-cover object-[50%_30%]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[45%] lg:block"
          style={{ background: `linear-gradient(to right, ${BAND} 0%, ${BAND}cc 35%, transparent 100%)` }}
        />
      </div>

      <div className="relative px-6 py-12 text-center sm:px-10 lg:flex lg:h-[560px] lg:w-[68%] lg:flex-col lg:items-center lg:justify-center lg:px-8 lg:py-0">
        <h1 className={`${serif.className} text-[2.4rem] uppercase leading-none tracking-[0.14em] sm:text-[3rem] lg:text-[3.4rem]`}>{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#1d1d1f]/70 sm:text-[16px]">{subline}</p>

        <ul
          className="-mx-6 mt-9 flex w-[calc(100%+3rem)] snap-x scroll-px-6 gap-3 overflow-x-auto px-6 pb-1 sm:mx-0 sm:w-full sm:justify-center sm:gap-4 sm:overflow-visible sm:px-0 [scrollbar-width:none]"
          style={{ "--tile": `min(168px, calc((100% - ${(tiles.length - 1) * 16}px) / ${tiles.length}))` } as React.CSSProperties}
        >
          {tiles.map((t) => {
            const label = t.label ?? t.type;
            const on = t.type !== undefined && active.includes(t.type);
            // Phones: a borderless 4:5 photo with the name set straight onto it (user, 2026-12-14). From sm: the framed tile.
            const face = `group relative flex aspect-[4/5] w-full flex-col overflow-hidden rounded-[2px] border text-center transition-colors sm:aspect-square sm:rounded-[3px] sm:bg-[#1d1d1f]/[0.05] ${
              on ? "border-[#8a7358] sm:bg-[#1d1d1f]/[0.09]" : "border-transparent sm:border-[#1d1d1f]/[0.06] sm:hover:bg-[#1d1d1f]/[0.08]"
            }`;
            const inner = (
              <>
                <span className="relative block flex-1 overflow-hidden">
                  <picture>
                    {/* -tall is the same photo with its backdrop continued downward, leaving room for the name */}
                    <source media="(max-width: 639px)" srcSet={t.image.replace(/\.webp$/, "-tall.webp")} />
                    <img src={t.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  </picture>
                </span>
                <span className="absolute inset-x-0 bottom-0 flex min-h-[3.6em] items-center justify-center px-2 pb-1.5 text-[10.5px] uppercase leading-[1.35] tracking-[0.18em] sm:static sm:min-h-[2.9em] sm:px-1 sm:py-1.5 sm:text-[12px] sm:leading-[1.25] sm:tracking-[0.14em]">{label}</span>
              </>
            );
            return (
              <li key={label} className="w-[38%] shrink-0 snap-start sm:w-[var(--tile)]">
                {t.href !== undefined ? (
                  <Link href={t.href} className={face}>
                    {inner}
                  </Link>
                ) : (
                  <button type="button" onClick={() => onPick(t.type)} aria-pressed={on} className={face}>
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
