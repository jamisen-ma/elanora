"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MULTI_BUY } from "@/data/multiBuy";
import { WELLS_CARE } from "@/data/wellsCare";

// Announcement bar above the header (user, 2026-12-16): the multi-buy offer, applied automatically in the bag,
// and Wells Care+ with its key points, one at a time in rotation (user, later that day), fading between them.
const MESSAGES = [
  { text: MULTI_BUY.banner, href: "/shop" },
  { text: WELLS_CARE.banner, href: WELLS_CARE.href },
] as const;
const SHOW_MS = 5000;
const FADE_MS = 350;

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let swap: ReturnType<typeof setTimeout>;
    const cycle = setInterval(() => {
      setVisible(false);
      swap = setTimeout(() => {
        setCurrent((c) => (c + 1) % MESSAGES.length);
        setVisible(true);
      }, FADE_MS);
    }, SHOW_MS);
    return () => {
      clearInterval(cycle);
      clearTimeout(swap);
    };
  }, []);

  if (dismissed) return null;
  const m = MESSAGES[current];
  return (
    <div className="relative bg-foreground py-2 pl-4 pr-9 text-center text-white">
      <p
        className={`text-[11px] uppercase tracking-[0.13em] transition-opacity sm:text-xs sm:tracking-[0.15em] ${visible ? "opacity-100" : "opacity-0"}`}
        style={{ transitionDuration: `${FADE_MS}ms` }}
        aria-live="polite"
      >
        <Link href={m.href} className="underline-offset-4 hover:underline">
          {m.text}
        </Link>
      </p>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-white"
        aria-label="Dismiss"
      >
        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
