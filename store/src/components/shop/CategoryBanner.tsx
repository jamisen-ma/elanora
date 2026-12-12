import Image from "next/image";
import { Cormorant_Garamond } from "next/font/google";
import type { JewelryType } from "@/data/catalog";

// Category banner at the top of a shop page, laid out like the TYC Fine Jewellers reference the user
// sent on 2026-12-12: one pale pink band, the title, one line and a row of translucent category tiles
// centred on the full width, and an editorial photo pinned to the right edge whose left side fades into
// the band. Below lg the photo sits on top and the copy and tiles follow. Picking a tile filters the
// grid below to that jewelry type; picking it again shows everything.

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"] });
const BAND = "#f4e4e3";

export interface CategoryBannerProps {
  title: string;
  subline: string;
  photo: { src: string; alt: string };
  tiles: { type: JewelryType; image: string }[];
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

      <div className="relative px-6 py-12 text-center sm:px-10 lg:flex lg:h-[560px] lg:flex-col lg:items-center lg:justify-center lg:py-0">
        <h1 className={`${serif.className} text-[2.4rem] uppercase leading-none tracking-[0.14em] sm:text-[3rem] lg:text-[3.4rem]`}>{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#1d1d1f]/70 sm:text-[16px]">{subline}</p>

        <ul className="-mx-6 mt-9 flex snap-x gap-3 overflow-x-auto px-6 pb-1 sm:mx-0 sm:justify-center sm:gap-5 sm:overflow-visible sm:px-0 [scrollbar-width:none]">
          {tiles.map((t) => {
            const on = active.includes(t.type);
            return (
              <li key={t.type} className="w-[34%] shrink-0 snap-start sm:w-[168px]">
                <button
                  type="button"
                  onClick={() => onPick(t.type)}
                  aria-pressed={on}
                  className={`group flex aspect-square w-full flex-col overflow-hidden rounded-[3px] border bg-[#1d1d1f]/[0.05] text-center transition-colors ${
                    on ? "border-[#8a7358] bg-[#1d1d1f]/[0.09]" : "border-[#1d1d1f]/[0.06] hover:bg-[#1d1d1f]/[0.08]"
                  }`}
                >
                  <span className="relative block flex-1 overflow-hidden">
                    <Image src={t.image} alt="" fill unoptimized loading="eager" sizes="(max-width: 640px) 34vw, 168px" className="object-cover" />
                  </span>
                  <span className="block py-2.5 text-[12px] uppercase tracking-[0.16em] sm:text-[13px] sm:tracking-[0.2em]">{t.type}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
