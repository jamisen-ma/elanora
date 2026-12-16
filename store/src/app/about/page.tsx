import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "Our Story",
  description:
    "Diamonds, on your own terms: why Wells Diamonds makes custom lab-grown diamond jewelry with transparent pricing, for the milestones and the ordinary days.",
};

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"] });

// Our Story: the brand story the user wrote (2026-12-16) — from "a diamond is forever" and the blood diamond
// crisis to lab-grown diamonds, and why a woman shouldn't need a proposal (or a reason) to wear them. The
// pull quote is set large in the serif; the rest reads as plain paragraphs beside the portrait, which stays
// in view while the text scrolls. The portrait's white backdrop is tinted to the page colour (#faf7f3).

const PULL_QUOTE = "You don't need a reason to wear diamonds. You just need to love them.";

const STORY: (string | { quote: string })[] = [
  "For generations, diamonds have been sold as a symbol of forever. A diamond is forever. Their rarity became a symbol of pure, everlasting love, and diamonds became deeply tied to marriage and engagement.",
  "But the story of diamonds isn't quite as perfect as we once imagined.",
  "The blood diamond crisis exposed the human cost behind some of the world's most coveted stones — conflict, exploitation, and suffering hidden behind their sparkle.",
  "Then came another turning point: the creation of lab-grown diamonds. For the first time, diamonds could be grown above ground, no longer limited to what nature had buried beneath it.",
  "As the industry evolved, so did the way we see diamonds.",
  "Does love really need a diamond worth three months' salary to prove itself? And why should a woman's most meaningful jewelry moments depend on a proposal?",
  "We believe there's more to diamonds than that.",
  "Maybe it's a graduation. A Friday night out with your girls. A special outfit. A new chapter in life. Or maybe there's no occasion at all. Maybe you just love beautiful things.",
  { quote: PULL_QUOTE },
  "That's why we created Wells Diamonds.",
  "Working with experienced jewelry makers in Zhengzhou, one of China's leading lab-grown diamond manufacturing hubs, we bring you custom diamond jewelry with transparent pricing and more accessible choices.",
  "As a brand built between China and the US, we want to make it easier for women like us — women who love fashion, love getting dressed up, and want a little more sparkle in everyday life — to make diamonds part of their own style.",
  "For the big milestones, the Friday night plans, and all the ordinary days worth dressing up for.",
];

export default function AboutPage() {
  return (
    <div className="bg-[#faf7f3] text-[#1d1d1f]">
      <section className="px-6 pb-12 pt-16 text-center sm:pb-16 sm:pt-20 lg:pt-24">
        <p className="text-[13px] font-medium uppercase tracking-[0.32em] text-[#1d1d1f]/65">Our Story</p>
        <h1 className={`${serif.className} mt-5 text-balance text-[2.75rem] font-normal leading-[1.05] sm:text-[4rem] lg:text-[4.75rem]`}>
          Diamonds, on your own terms.
        </h1>
      </section>

      <section className="mx-auto grid max-w-[1200px] items-start justify-center gap-10 px-6 pb-16 sm:px-10 lg:grid-cols-[400px_30rem] lg:gap-16 lg:px-14 lg:pb-24">
        {/* the portrait stays in view while the longer story scrolls beside it */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden lg:sticky lg:top-24">
          <Image
            src="/images/story/pear-necklace-portrait.webp"
            alt="A woman with blonde waves in a cream satin dress wearing a Wells Diamonds graduated pear diamond necklace"
            fill
            unoptimized
            sizes="400px"
            className="object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
        </div>
        <div className="mx-auto max-w-[30rem] space-y-5 text-[17px] leading-[1.8] text-[#1d1d1f]/75 lg:mx-0">
          {STORY.map((p, i) =>
            typeof p === "string" ? (
              <p key={i}>{p}</p>
            ) : (
              <p key={i} className={`${serif.className} py-2 text-[1.6rem] leading-[1.35] text-[#1d1d1f] sm:text-[1.8rem]`}>
                {p.quote}
              </p>
            ),
          )}
        </div>
      </section>

      <section className="px-6 pb-20 pt-4 text-center sm:pb-24 sm:pt-6">
        <p className={`${serif.className} mx-auto max-w-3xl text-balance text-[1.9rem] leading-[1.2] sm:text-[2.5rem]`}>
          {/* one phrase per line on phones, flowing on wider screens */}
          <span className="block sm:inline">Wells Diamonds.</span>{" "}
          <span className="block sm:inline">Diamonds, on your own terms.</span>
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/shop" className="inline-flex min-h-11 items-center justify-center bg-[#1d1d1f] px-7 text-[13px] font-medium uppercase tracking-[0.2em] text-white transition-opacity hover:opacity-85">
            Explore the collection
          </Link>
          <Link href="/custom" className="inline-flex min-h-11 items-center justify-center border border-[#1d1d1f]/35 px-7 text-[13px] font-medium uppercase tracking-[0.2em] transition-colors hover:border-[#1d1d1f]">
            Create a custom piece
          </Link>
        </div>
      </section>
    </div>
  );
}
