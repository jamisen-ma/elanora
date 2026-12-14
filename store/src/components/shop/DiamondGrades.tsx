"use client";

import { useState } from "react";
import { DEFAULT_GRADE, DIAMOND_GRADES, formatUSD, gradeSpec, gradeSurcharge, optionPrice, type CatalogItem } from "@/data/catalog";
import { percentOffFor, salePrice } from "@/data/promo";

// CHOOSE YOUR DIAMOND (user, 2026-12-14, after a Grown Brilliance-style reference): on every
// lab-grown diamond piece whose main stone is 0.5 ct or more, the centre stone's colour / clarity
// grade. The first two grades are cards (Signature, recommended, and Premium); "More color and
// clarity options" opens the whole list with a caption under each. Prices are the full price of
// the chosen metal / carat / size at that grade, at the sale price like every other option.
export default function DiamondGrades({
  item,
  metal,
  carat,
  size,
  grade,
  onChange,
}: {
  item: CatalogItem;
  metal: string;
  carat: string;
  size: string;
  grade: string; // "" = the included grade
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = grade || DEFAULT_GRADE;
  const base = optionPrice(item, metal, carat, size);
  const priceAt = (id: string) => (base === null ? null : salePrice(base + gradeSurcharge(item, carat, id), percentOffFor(item, carat)));
  // "1ct" / "1.0ct each" from the carat option, or the fixed main-stone weight on pieces without carat options
  const caratWord = carat ? carat.replace(/^Approx\.\s*/i, "").replace(/\s*ct\b/i, "ct") : item.centerCarat ? `${item.centerCarat}ct` : "";
  const cards = DIAMOND_GRADES.slice(0, 2);

  return (
    <div className="border-b border-[#1d1d1f]/15 py-3">
      <p className="text-[13px] font-medium uppercase leading-tight tracking-[0.18em]">Choose Your Diamond</p>
      <div role="radiogroup" aria-label="Center diamond grade" className="mt-2.5 space-y-2">
        {cards.map((g) => {
          const on = current === g.id;
          const price = priceAt(g.id);
          return (
            <button
              key={g.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(g.id)}
              className={`flex w-full items-center gap-3 border px-3 py-2.5 text-left transition-colors ${
                on ? "border-[#1d1d1f] bg-[#faf9f7]" : "border-[#1d1d1f]/15 hover:border-[#1d1d1f]/60"
              }`}
            >
              <Radio on={on} />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-[16px] font-medium leading-tight">{g.name}</span>
                  {g.recommended && (
                    <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9a4a2b]">Recommended</span>
                  )}
                </span>
                <span className="mt-0.5 block text-[14px] leading-tight text-[#1d1d1f]/70">
                  {[caratWord, gradeSpec(item, g)].filter(Boolean).join(" · ")}
                </span>
              </span>
              {price !== null && <span className="shrink-0 text-[16px] font-medium leading-tight">{formatUSD(price)}</span>}
            </button>
          );
        })}

        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={`flex w-full items-center justify-between border px-3 py-2.5 text-left text-[12px] font-medium uppercase tracking-[0.18em] transition-colors ${
            open ? "border-[#1d1d1f]" : "border-[#1d1d1f]/15 hover:border-[#1d1d1f]/60"
          }`}
        >
          More color and clarity options ({DIAMOND_GRADES.length})
          <span aria-hidden className="text-[16px] font-light leading-none">{open ? "−" : "+"}</span>
        </button>

        {open &&
          DIAMOND_GRADES.map((g) => {
            const on = current === g.id;
            const price = priceAt(g.id);
            return (
              <button
                key={g.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange(g.id)}
                className={`flex w-full items-center justify-between gap-3 border px-3 py-2.5 text-left transition-colors ${
                  on ? "border-[#1d1d1f] bg-[#faf9f7]" : "border-[#1d1d1f]/15 hover:border-[#1d1d1f]/60"
                }`}
              >
                <span>
                  <span className="block text-[15px] leading-tight">{gradeSpec(item, g).replace(" · ", " color · ")} clarity</span>
                  <span className="mt-0.5 block text-[13px] leading-tight text-[#1d1d1f]/60">{g.note}</span>
                </span>
                {price !== null && <span className="shrink-0 text-[16px] font-medium leading-tight">{formatUSD(price)}</span>}
              </button>
            );
          })}
      </div>
    </div>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border ${on ? "border-[#1d1d1f]" : "border-[#1d1d1f]/40"}`}
    >
      {on && <span className="block h-[10px] w-[10px] rounded-full bg-[#1d1d1f]" />}
    </span>
  );
}
