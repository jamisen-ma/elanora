import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RichText from "@/components/RichText";
import ShapeIcon from "@/components/shop/ShapeIcon";
import { GUIDES, GUIDES_HREF, getGuide, guideHref, type GuideBlock } from "@/data/guides";
import { faqEntities } from "@/lib/faqSeo";
import { cormorant } from "@/lib/fonts";
import { SHARE_IMAGE, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

// One buying guide (data/guides.ts): short answer, sections, questions, and where to shop.

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const title = guide.metaTitle ?? guide.title;
  const url = guideHref(guide);
  return {
    title: { absolute: title }, // without the brand suffix, which would push it past what search results show
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { type: "article", title: `${title} | ${SITE_NAME}`, description: guide.description, url, images: [SHARE_IMAGE], publishedTime: guide.published, modifiedTime: guide.updated },
  };
}

const formatDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

function Block({ block }: { block: GuideBlock }) {
  if (typeof block === "string")
    return (
      <p>
        <RichText text={block} />
      </p>
    );
  if ("list" in block)
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-[#1d1d1f]/35">
        {block.list.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  const { head, rows, shapes } = block.table;
  return (
    // wide tables scroll sideways on phones instead of squeezing their columns
    <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label={head.filter(Boolean).join(", ")}>
      <table className={`w-full border-collapse text-left text-[15px] leading-[1.5] ${head.length > 3 ? "min-w-[42rem]" : ""}`}>
        <thead>
          <tr className="border-b border-[#1d1d1f]/30 text-[#1d1d1f]">
            {head.map((h, i) => (
              <th key={i} scope="col" className="py-3 pr-5 align-bottom font-medium last:pr-0">
                {h || <span className="sr-only">Compared on</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={row[0]} className="border-b border-[#ececec]">
              {row.map((cell, c) =>
                c === 0 ? (
                  <th key={c} scope="row" className="py-3 pr-5 align-top font-medium text-[#1d1d1f]">
                    <span className="flex items-center gap-2.5">
                      {shapes && <ShapeIcon shape={shapes[r]} size={24} />}
                      <span>
                        <RichText text={cell} />
                      </span>
                    </span>
                  </th>
                ) : (
                  <td key={c} className="py-3 pr-5 align-top tabular-nums last:pr-0">
                    <RichText text={cell} />
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function GuidePage({ params }: Params) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const url = absoluteUrl(guideHref(guide));
  const store = { "@type": "OnlineStore", "@id": `${SITE_URL}/#store`, name: SITE_NAME, url: SITE_URL };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        image: absoluteUrl(SHARE_IMAGE.url),
        datePublished: guide.published,
        dateModified: guide.updated,
        author: store,
        publisher: store,
        mainEntityOfPage: url,
      },
      { "@type": "FAQPage", "@id": `${url}#questions`, mainEntity: faqEntities(guide.questions) },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Guides", item: absoluteUrl(GUIDES_HREF) },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <div className="bg-white px-6 pb-24 pt-8 text-[#1d1d1f] sm:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-[44rem]">
        <nav aria-label="Breadcrumb" className="text-[14px] text-[#6e6e73]">
          <Link href="/" className="hover:text-[#1d1d1f]">
            Home
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
          <Link href={GUIDES_HREF} className="hover:text-[#1d1d1f]">
            Guides
          </Link>
        </nav>
        <h1 className={`${cormorant.className} mt-5 text-balance text-[2.6rem] leading-[1.05] sm:text-[3.5rem]`}>{guide.title}</h1>
        <p className="mt-4 text-[14px] text-[#6e6e73]">
          Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
        </p>

        <div className="mt-8 bg-[#faf7f3] px-6 py-6 sm:px-8">
          <h2 className="text-[15px] font-medium">The short answer</h2>
          <p className="mt-2 text-[17px] leading-[1.7]">{guide.shortAnswer}</p>
        </div>

        {guide.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className={`${cormorant.className} text-balance text-[1.9rem] leading-[1.15] sm:text-[2.1rem]`}>{s.heading}</h2>
            <div className="mt-4 space-y-5 text-[17px] leading-[1.75] text-[#1d1d1f]/75">
              {s.blocks.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
          </section>
        ))}

        <section className="mt-14">
          <h2 className={`${cormorant.className} text-[1.9rem] leading-[1.15] sm:text-[2.1rem]`}>Common questions</h2>
          <div className="mt-3 divide-y divide-[#ececec]">
            {guide.questions.map((q) => (
              <div key={q.question} className="py-5">
                <h3 className="text-[17px] font-medium">{q.question}</h3>
                <p className="mt-1.5 text-[17px] leading-[1.75] text-[#1d1d1f]/75">
                  <RichText text={q.answer} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="Shop" className="mt-12 flex flex-wrap gap-3">
          {guide.shop.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`inline-flex min-h-11 items-center border px-6 text-[15px] transition-colors ${
                i === 0 ? "border-[#1d1d1f] bg-[#1d1d1f] text-white hover:bg-[#1d1d1f]/85" : "border-[#1d1d1f]/30 hover:border-[#1d1d1f]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="More guides" className="mt-16 border-t border-[#ececec] pt-8">
          <h2 className="text-[15px] font-medium">More guides</h2>
          <ul className="mt-3 space-y-2.5">
            {others.map((g) => (
              <li key={g.slug}>
                <Link href={guideHref(g)} className="text-[17px] underline decoration-[#1d1d1f]/30 underline-offset-4 transition-colors hover:decoration-[#1d1d1f]">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </div>
  );
}
