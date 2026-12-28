import Link from "next/link";
import RichText from "@/components/RichText";
import type { CategoryCopy } from "@/data/categoryCopy";
import { getGuide, guideHref } from "@/data/guides";
import { cormorant } from "@/lib/fonts";

// Written text below the product grid on a category page: what the pieces are, how they are sold, and
// the guides to read next. It sits under the grid so the products stay the first thing on the page.

export default function CategoryAbout({ copy }: { copy: CategoryCopy }) {
  const guides = copy.guides.map(getGuide).filter((g) => g !== undefined);
  return (
    <section aria-labelledby="category-about" className="border-t border-[#ececec] bg-white px-6 py-16 text-[#1d1d1f] md:px-10 sm:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)] lg:gap-16">
        <h2 id="category-about" className={`${cormorant.className} max-w-[18ch] text-balance text-[2rem] leading-[1.1] sm:text-[2.5rem]`}>
          {copy.heading}
        </h2>
        <div>
          <div className="space-y-5 text-[16px] leading-[1.75] text-[#1d1d1f]/75">
            {copy.paragraphs.map((p) => (
              <p key={p}>
                <RichText text={p} />
              </p>
            ))}
          </div>
          {guides.length > 0 && (
            <div className="mt-10">
              <h3 className="text-[15px] font-medium">Guides</h3>
              <ul className="mt-2 divide-y divide-[#ececec] border-y border-[#ececec]">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={guideHref(g)} className="block py-3.5 text-[16px] transition-colors hover:text-[#6e6e73]">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
