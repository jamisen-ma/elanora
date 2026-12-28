import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES, GUIDES_HREF, guideHref } from "@/data/guides";
import { cormorant } from "@/lib/fonts";
import { SHARE_IMAGE } from "@/lib/site";

const title = "Diamond & Jewelry Guides";
const description = "Plain answers to common questions: lab-grown vs natural diamonds, moissanite, diamond shapes, tennis bracelets and what angel wing necklaces mean.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: GUIDES_HREF },
  openGraph: { title: `${title} | Wells Diamonds`, description, url: GUIDES_HREF, images: [SHARE_IMAGE] },
};

export default function GuidesPage() {
  return (
    <div className="bg-white px-6 pb-24 pt-10 text-[#1d1d1f] sm:pt-16">
      <div className="mx-auto max-w-[44rem]">
        <h1 className={`${cormorant.className} text-[2.75rem] leading-[1.05] sm:text-[3.5rem]`}>Guides</h1>
        <p className="mt-4 text-[17px] leading-[1.7] text-[#1d1d1f]/75">Plain answers to the questions we hear most, so you can buy the right piece the first time.</p>
        <ul className="mt-10 divide-y divide-[#ececec] border-y border-[#ececec]">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={guideHref(g)} className="group block py-6">
                <h2 className={`${cormorant.className} text-[1.6rem] leading-[1.2] underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#1d1d1f]/40`}>{g.title}</h2>
                <p className="mt-2 text-[16px] leading-[1.65] text-[#6e6e73]">{g.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
