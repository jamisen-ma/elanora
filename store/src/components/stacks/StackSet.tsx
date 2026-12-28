"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatUSD, optionPrice, productHref, productionWeeks, setOptionPrice, type CatalogItem } from "@/data/catalog";
import { setPriceApplies } from "@/data/setPricing";
import { useCart } from "@/context/CartContext";
import { trackEvent } from "@/components/Analytics";
import { PixelViewContent } from "@/components/PixelEvents";
import type { RingStack } from "@/data/stacks";

// The stack configurator, shown on a set product's page (after a Pride Diamonds reference, user 2026-12-14): one row per ring with a tick
// box, its SKU thumbnail, name, a short spec line, the price and a "Customize" link to its own page;
// then one Metal and one Ring Size shared by every ring, and "Add N rings to bag · $total". Each ticked
// ring goes into the bag as its own line, with the same line id its product page would give it, so
// a ring added here and the same ring added from its page merge into one line.

const metalLabel = (m: string) => m.replace(/^(\d+)k\b/i, (_, n) => `${n}K`);

export default function StackSet({ stack, rings }: { stack: RingStack; rings: CatalogItem[] }) {
  const { addItem } = useCart();
  // Metals every ring in the stack is made in, in the first ring's order.
  const metals = rings[0]?.metals.filter((m) => rings.every((r) => r.metals.includes(m))) ?? [];
  const sizes = rings[0]?.sizes ?? [];
  const [metal, setMetal] = useState(metals[0] ?? "");
  const [size, setSize] = useState("");
  const [ticked, setTicked] = useState<Record<string, boolean>>(Object.fromEntries(rings.map((r) => [r.slug, true])));
  const [added, setAdded] = useState(false);

  const chosen = rings.filter((r) => ticked[r.slug]);
  const chosenSlugs = chosen.map((r) => r.slug);
  // Each ring at the chosen metal, its first carat (the engagement ring's 1 ct) and the chosen size:
  // the list price (what the bag line carries; the bag prices it itself the same way) and the price shown here —
  // the ring's set price when the main ring and a band are both ticked (data/setPricing.ts), else its list price.
  const listPriceOf = (r: CatalogItem) => optionPrice(r, metal, r.carats?.[0] ?? "", size);
  const setPriceOf = (r: CatalogItem) => (setPriceApplies(r.slug, chosenSlugs) ? setOptionPrice(r, metal, r.carats?.[0] ?? "") : null);
  const priceOf = (r: CatalogItem) => {
    const list = listPriceOf(r);
    if (list === null) return null;
    return setPriceOf(r) ?? list;
  };
  const hasSetPrices = rings.some((r) => r.setPrices);
  // The set takes as long as its slowest ring (moissanite rings 1–2 weeks, diamond rings 2–8).
  const setWeeks = rings.map(productionWeeks).reduce((a, b) => (b[1] > a[1] ? b : a), productionWeeks(rings[0] ?? { stoneGroup: "Diamond" }));
  const total = chosen.reduce((sum, r) => sum + (priceOf(r) ?? 0), 0);
  const ready = chosen.length > 0 && !!metal && !!size;

  const addAll = () => {
    if (!ready) return;
    for (const r of chosen) {
      const carat = r.carats?.[0] ?? "";
      const unit = listPriceOf(r); // list price: the bag applies the set price itself (data/setPricing.ts)
      if (unit === null) continue;
      const variant = [metal, carat, size].filter(Boolean).join(" / ");
      addItem({
        id: `${r.slug}||${metal}|${carat}|${size}`,
        slug: r.slug,
        name: `${r.name} — ${variant}`,
        price: unit * 100,
        description: "",
        details: [],
        category: r.type,
        imageFolder: "",
        images: r.images.map((i) => i.src),
        featured: false,
        stripePriceId: "",
      });
    }
    trackEvent("add_to_bag", { product: `stack:${stack.slug}`, value: total, option: `${chosen.length} rings / ${metal} / ${size}` });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-6 border-t border-[#1d1d1f]/15">
      <PixelViewContent slug={stack.slug} name={`${stack.slug} ring stack`} price={null} />
      <ul>
        {rings.map((r) => {
          const on = !!ticked[r.slug];
          const price = priceOf(r);
          const list = listPriceOf(r);
          const atSetPrice = on && setPriceOf(r) !== null && list !== null && list !== price;
          const spec = [r.carats?.[0] && `${r.carats[0]} lab-grown ${r.shape?.toLowerCase() ?? ""} diamond`.replace(/\s+/g, " "), metalLabel(metal), r.details.find((d) => d.startsWith("Band width"))?.replace("Band width: about ", "")]
            .filter(Boolean)
            .join(" · ");
          return (
            <li key={r.slug} className="flex items-center gap-4 border-b border-[#1d1d1f]/15 py-4">
              <input
                id={`tick-${r.slug}`}
                type="checkbox"
                checked={on}
                onChange={(e) => setTicked((t) => ({ ...t, [r.slug]: e.target.checked }))}
                className="h-5 w-5 shrink-0 cursor-pointer accent-[#1d1d1f]"
                aria-label={`Include the ${r.name}`}
              />
              <Link href={productHref(r)} className="relative h-[72px] w-[72px] shrink-0 overflow-hidden bg-white">
                {r.images[0] && <Image src={r.images[0].src} alt="" fill sizes="72px" className="object-contain p-1" />}
              </Link>
              <div className={`min-w-0 flex-1 transition-opacity ${on ? "" : "opacity-45"}`}>
                <label htmlFor={`tick-${r.slug}`} className="block cursor-pointer text-[16px] leading-snug">{r.name}</label>
                <p className="mt-1 text-[13px] leading-snug text-[#6e6e73]">{spec}</p>
                <Link
                  href={`${productHref(r)}?metal=${encodeURIComponent(metal)}`}
                  className="mt-1.5 inline-block text-[13px] underline underline-offset-[4px] hover:text-[#1d1d1f]/70"
                >
                  Customize
                </Link>
              </div>
              <p className={`shrink-0 text-right font-sans text-[16px] ${on ? "" : "opacity-45"}`}>
                {price === null ? "—" : formatUSD(price)}
                {atSetPrice && <span className="ml-1.5 text-[13px] text-[#6e6e73] line-through">{formatUSD(list!)}</span>}
              </p>
            </li>
          );
        })}
      </ul>

      {metals.length > 1 && (
        <div className="border-b border-[#1d1d1f]/15 py-4">
          <p className="text-[13px] font-medium uppercase tracking-[0.18em]">Metal</p>
          <div role="radiogroup" aria-label="Metal" className="mt-2.5 flex flex-wrap gap-2">
            {metals.map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={metal === m}
                onClick={() => setMetal(m)}
                className={`border px-3.5 py-2 text-[14px] transition-colors ${metal === m ? "border-[#1d1d1f] bg-[#faf9f7]" : "border-[#1d1d1f]/15 hover:border-[#1d1d1f]/60"}`}
              >
                {metalLabel(m)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 border-b border-[#1d1d1f]/15 py-4">
        <label htmlFor="stack-size" className="shrink-0 text-[13px] font-medium uppercase tracking-[0.18em]">Ring size</label>
        <select
          id="stack-size"
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="h-11 flex-1 border border-[#1d1d1f]/30 bg-white px-3 text-[15px] focus:border-[#1d1d1f] focus:outline-none"
        >
          <option value="">Choose</option>
          {sizes.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <Link href="/size-guide" className="shrink-0 text-[13px] underline underline-offset-[4px] hover:text-[#1d1d1f]/70">Size Guide</Link>
      </div>

      <p className="mt-3 text-[13px] text-[#6e6e73]">Every ring in the set is made in the same metal and size. Open a ring to choose it differently.</p>
      {hasSetPrices && (
        <p className="mt-1.5 text-[13px] text-[#6e6e73]">Set prices apply when the {rings[0]?.name ?? "main ring"} is bought with any band of the set; on its own each ring is its regular price.</p>
      )}

      <button
        type="button"
        onClick={addAll}
        disabled={!ready}
        className="mt-5 flex h-14 w-full items-center justify-center bg-[#1d1d1f] px-4 text-[13px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#333] disabled:cursor-not-allowed disabled:bg-[#1d1d1f]/35"
      >
        {added
          ? "Added to bag"
          : chosen.length === 0
            ? "Choose a ring"
            : !size
              ? "Choose a ring size"
              : `Add ${chosen.length} ${chosen.length === 1 ? "ring" : "rings"} to bag · ${formatUSD(total)}`}
      </button>
      <p className="mt-3 text-center text-[13px] leading-relaxed text-[#6e6e73]">Made to order. Production time: {setWeeks.join("–")} weeks.</p>
    </div>
  );
}
