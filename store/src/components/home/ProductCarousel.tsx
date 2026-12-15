"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

// A sideways-scrolling row of product cards (homepage "Most Loved"): about 4½ cards on desktop,
// 2½ on tablets and phones (user, 2026-12-12), so the cut-off card shows there is more. Swipe or scroll it,
// or use the arrows; the dots show and jump between pages. Arrows and dots hide when every card
// already fits.
export default function ProductCarousel({
  children,
  label,
  // Width of each card; the default shows about 4½ product cards on desktop, 2½ on phones.
  cardClass = "w-[calc((100%-2rem)/2.5)] sm:w-[38%] lg:w-[21.5%]",
}: {
  children: ReactNode;
  label: string;
  cardClass?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const n = max > 4 ? Math.ceil(el.scrollWidth / el.clientWidth - 0.05) : 1;
    setPages(n);
    setPage(max > 4 ? Math.round((el.scrollLeft / max) * (n - 1)) : 0);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const cardW = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    // Move by the number of whole cards that fit, so the next card lands at the left edge.
    const cards = Math.max(1, Math.floor((el.clientWidth + gap) / cardW));
    el.scrollBy({ left: dir * cards * cardW, behavior: "smooth" });
  };

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * i) / Math.max(1, pages - 1), behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={track}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] sm:gap-6 lg:gap-8 [&::-webkit-scrollbar]:hidden"
      >
        {/* `relative`: the cards' screen-reader-only price labels are absolutely positioned; without a positioned
            ancestor inside the scroller they escaped its clipping and made the whole page scroll sideways (2026-12-15). */}
        {Children.map(children, (child) => (
          <li className={`relative shrink-0 snap-start ${cardClass}`}>{child}</li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to page ${i + 1} of ${pages}`}
                aria-current={i === page ? "true" : undefined}
                onClick={() => goTo(i)}
                className="grid h-6 w-4 place-items-center"
              >
                <span
                  className={`block h-[7px] w-[7px] rounded-full transition-colors ${i === page ? "bg-[#1d1d1f]" : "bg-[#1d1d1f]/25"}`}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => step(-1)}
              disabled={atStart}
              className="grid h-11 w-11 place-items-center text-[#1d1d1f] transition-opacity disabled:opacity-25"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => step(1)}
              disabled={atEnd}
              className="grid h-11 w-11 place-items-center text-[#1d1d1f] transition-opacity disabled:opacity-25"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
