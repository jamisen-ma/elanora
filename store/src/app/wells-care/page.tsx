import type { Metadata } from "next";
import Link from "next/link";
import { CARE_TERMS, CARE_TERMS_INTRO, WELLS_CARE, WELLS_CARE_FROM_USD, WELLS_CARE_TIER_ROWS, type TermsBlock } from "@/data/wellsCare";

export const metadata: Metadata = {
  title: "After-Sales Policy & Wells Care+",
  description:
    "Wells Diamond after-sales policy and Wells Care+ terms: complimentary minor repairs, individually quoted additional repairs, and a one-time recycling & replacement benefit for enrolled jewelry.",
};

// After-Sales Policy & Wells Care+ Terms (user, 2026-12-16). A three-card overview on top so a customer sees in
// seconds what is free, what is quoted and what the one-time benefit is; the full terms, unchanged, in numbered
// sections below. The policy text itself lives in data/wellsCare.ts.

const Diamond = () => <span className="mt-[7px] text-[7px] text-gold" aria-hidden>&#9670;</span>;

function Block({ block }: { block: TermsBlock }) {
  switch (block.kind) {
    case "h":
      return <h3 className="pt-2 text-sm font-medium text-foreground">{block.text}</h3>;
    case "note":
      return <p className="border-l-2 border-gold/60 pl-3 text-sm font-medium text-foreground">{block.text}</p>;
    case "ul":
      return (
        <ul className="list-none space-y-2">
          {block.items.map((li) => (
            <li key={li} className="flex items-start gap-2.5">
              <Diamond />
              <span>{li}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-none space-y-2.5">
          {block.items.map((li, i) => (
            <li key={li} className="flex items-start gap-3">
              <span className="mt-px flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-gold/50 text-[11px] text-gold">{i + 1}</span>
              <span>{li}</span>
            </li>
          ))}
        </ol>
      );
    default:
      return <p>{block.text}</p>;
  }
}

const OVERVIEW = [
  {
    label: "Included",
    title: "Complimentary Minor Repairs",
    text: "Prong tightening and eligible small accent diamond replacement, at no repair charge, during the coverage year.",
    href: "#minor-repairs",
  },
  {
    label: "Quoted first",
    title: "Additional Repairs",
    text: "Bent bands, metal damage, broken parts and complex settings are inspected and quoted. Nothing is charged until you approve.",
    href: "#additional-repairs",
  },
  {
    label: "Once per piece",
    title: "Recycling & Replacement",
    text: "One approved remake per enrolled piece. Reusable materials are credited at their inspected value; labor from $100, new stones and materials quoted separately.",
    href: "#recycling-replacement",
  },
] as const;

export default function WellsCarePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center sm:mb-12">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold">Wells Diamond</p>
        <h1 className="text-3xl font-light sm:text-4xl">After-Sales Policy &amp; Wells Care+ Terms</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-warm-gray">{CARE_TERMS_INTRO[0]}</p>
      </div>

      {/* At a glance */}
      <section aria-labelledby="at-a-glance" className="mb-14">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="at-a-glance" className="text-xs uppercase tracking-[0.2em] text-warm-gray">
            Wells Care+ at a glance
          </h2>
          <p className="text-sm text-warm-gray">
            From <span className="font-medium text-foreground">${WELLS_CARE_FROM_USD}</span> per piece · {WELLS_CARE.term} · added with your jewelry at checkout
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {OVERVIEW.map((o) => (
            <a key={o.title} href={o.href} className="group flex flex-col border border-cream-dark bg-cream/60 p-5 transition-colors hover:border-gold/60">
              <span className="text-[11px] uppercase tracking-[0.2em] text-gold">{o.label}</span>
              <span className="mt-2 text-[15px] font-medium leading-snug text-foreground">{o.title}</span>
              <span className="mt-2 text-sm leading-relaxed text-warm-gray">{o.text}</span>
              <span className="mt-4 text-xs uppercase tracking-[0.15em] text-warm-gray-light transition-colors group-hover:text-gold">Read the terms</span>
            </a>
          ))}
        </div>
        {/* Price by the jewelry's price */}
        <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-warm-gray">Price</p>
            <p className="mt-1.5 text-sm leading-relaxed text-warm-gray">
              Priced by the jewelry it covers and shown with each piece. {WELLS_CARE.eligibility}
            </p>
          </div>
          <table className="w-full text-sm sm:w-auto">
            <tbody className="divide-y divide-cream-dark">
              {WELLS_CARE_TIER_ROWS.map((r) => (
                <tr key={r.range}>
                  <td className="py-1.5 pr-8 text-warm-gray">Jewelry {r.range}</td>
                  <td className="py-1.5 text-right font-medium tabular-nums text-foreground">{r.price}</td>
                </tr>
              ))}
              <tr>
                <td className="py-1.5 pr-8 text-warm-gray">Jewelry $4,000 and above</td>
                <td className="py-1.5 text-right text-warm-gray-light">Not yet available</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-warm-gray">
          Wells Care+ is an optional, paid service plan, not an insurance policy or a guarantee of free replacement. Every repair and replacement is
          inspected and approved by Wells Diamond first, and any chargeable work is quoted for your approval before it begins.
        </p>
      </section>

      {/* Full terms */}
      <section aria-labelledby="full-terms">
        <div className="mb-6 flex flex-col gap-1.5 border-b border-cream-dark pb-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h2 id="full-terms" className="text-xs uppercase tracking-[0.2em] text-warm-gray">
            Full terms
          </h2>
          <p className="text-xs text-warm-gray-light">{CARE_TERMS_INTRO[1]}</p>
        </div>
        <div className="divide-y divide-cream-dark border-b border-cream-dark">
          {CARE_TERMS.map((s, i) => (
            <details key={s.id} id={s.id} className="group scroll-mt-24" open={i === 1}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left [&::-webkit-details-marker]:hidden">
                <span className="flex items-baseline gap-3">
                  <span className="w-6 flex-shrink-0 text-xs tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] font-medium uppercase tracking-[0.08em] text-foreground sm:text-sm sm:tracking-[0.12em]">{s.title}</span>
                </span>
                <svg width="14" height="14" viewBox="0 0 16 9" fill="none" aria-hidden className="flex-shrink-0 text-warm-gray transition-transform group-open:rotate-180">
                  <path d="M1 1l7 7 7-7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="space-y-3 pb-6 pl-9 text-sm leading-relaxed text-warm-gray">
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <div className="mt-14 rounded-sm bg-cream p-8 text-center">
        <h3 className="mb-2 text-sm font-medium">Questions about Wells Care+?</h3>
        <p className="mb-5 text-sm text-warm-gray">
          Email us at <span className="text-foreground">wellsdiamond2025@gmail.com</span> with your order number.
        </p>
        <Link
          href="/shop"
          className="border-b border-gold pb-0.5 text-sm uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-dark"
        >
          Back to Shopping
        </Link>
      </div>
    </div>
  );
}
