import { notFound } from "next/navigation";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import { catalog, formatUSD, getCatalogItem, lowestSetPrice, priceOnRequest, productHref, shapeVariants, productionRange, withStone } from "@/data/catalog";
import { STACKS_HREF, getStack, stackFor, stackProduct, stackRings } from "@/data/stacks";
import StackSet from "@/components/stacks/StackSet";
import ProductGallery from "@/components/shop/ProductGallery";
import ProductPurchase from "@/components/shop/ProductPurchase";
import ProductPrice from "@/components/shop/ProductPrice";
import PayOverTime from "@/components/shop/PayOverTime";
import RatingSummary from "@/components/shop/RatingSummary";
import ProductReviews from "@/components/shop/ProductReviews";
import { MetalProvider } from "@/components/shop/MetalContext";
import { StoneEyebrow, StoneLine, StoneList, StoneName } from "@/components/shop/StoneAware";
import { PAGE_BG } from "@/components/shop/ProductFrame";
import { productSerif } from "@/lib/fonts";
import { settingForSlug } from "@/data/ringDesign";
import { productDescription, productImage, productJsonLd } from "@/lib/productSeo";
import { CUSTOM_POLICY, CUSTOM_TERMS, SALE_POLICY } from "@/data/customOrderPolicy";

// Product page: gallery left, name / price / stone / metal / size / ADD TO BAG right,
// then short information sections. Text in [BRACKETS] is still to be provided.

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"] });

const categoryHref: Record<string, string> = {
  Rings: "/rings",
  Bracelets: "/bracelets",
  Necklaces: "/necklaces",
  Earrings: "/earrings",
};

export function generateStaticParams() {
  return catalog.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCatalogItem(slug);
  if (!item) return { title: "Piece Not Found" };
  const description = productDescription(item);
  const image = productImage(item);
  const path = productHref(item);
  return {
    title: item.name,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${item.name} | Wells Diamonds`,
      description,
      url: path,
      images: image ? [{ url: image, alt: item.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.name} | Wells Diamonds`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getCatalogItem(slug);
  if (!item) notFound();


  // Engagement settings are designed in Design Your Ring and ordered as custom pieces.
  const isSetting = !!settingForSlug(item.slug);

  const sections: { title: string; body: React.ReactNode }[] = [
    // Details and materials follow the chosen stone on pieces sold with a choice of stone.
    { title: "Details", body: <StoneList item={item} field="details" /> },
    { title: "Materials", body: <StoneList item={item} field="materials" /> },
    {
      title: "Made to Order",
      // Shared by every product page (current and future). The IGI line is about diamonds, so pieces
      // with another stone (moissanite, pearl) leave it out.
      body: <p>Every Wells Diamonds piece is made to order: we start making it after you order. {SALE_POLICY.productionFor(productionRange(item))} {item.stoneGroup === "Diamond" ? `${SALE_POLICY.certificate} ` : ""}{SALE_POLICY.preview}</p>,
    },
    {
      title: "Shipping",
      body: (
        <p>
          Ships with tracking once your piece is made (production time: {productionRange(item)}), to the US, Canada, the UK and Australia.
          Free in the US when you join Wells Diamonds with your email at checkout; other countries are priced by destination.{" "}
          <Link href="/shipping-returns" className="underline underline-offset-4 hover:text-[#1d1d1f]">
            Shipping
          </Link>
        </p>
      ),
    },
    {
      title: "Returns & Order Policy",
      body: isSetting ? (
        <div className="space-y-2">
          <ul className="list-disc space-y-1 pl-4">
            {[CUSTOM_POLICY.inquiry, ...CUSTOM_TERMS].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Link href="/shipping-returns#custom-orders" className="underline underline-offset-4 hover:text-[#1d1d1f]">
            Custom order policy
          </Link>
        </div>
      ) : (
        <p>
          {SALE_POLICY.noCancel} {SALE_POLICY.noReturns}{" "}
          <Link href="/shipping-returns" className="underline underline-offset-4 hover:text-[#1d1d1f]">
            Returns &amp; Order Policy
          </Link>
        </p>
      ),
    },
  ];

  // "Round lab-grown diamond" / "Round moissanite": the stone group names the stone; diamonds always
  // say lab-grown, so they are never confused with the moissanite pieces (user, 2026-12-10).
  // The shape only leads when it is the piece's defining stone, i.e. the name says it ("Pear Solitaire…").
  // On design pieces the shape tag is an accent (the angel wings' pear drop, the snowflakes' round stones):
  // there the eyebrow and breadcrumb say the stone alone, so they don't read as "pear necklaces" (user, 2026-12-14).
  // The shape tag still drives the Diamond Shape filter.
  const shapeLabel = item.shape && new RegExp(`\\b${item.shape}\\b`, "i").test(item.name) ? item.shape : undefined;
  const shapes = shapeVariants(item).map((v) => ({ shape: v.shape!, href: productHref(v) }));
  const stack = stackFor(item); // rings sold as part of a ring stack link to its set product (data/stacks.ts)
  const setStack = item.stack ? getStack(item.stack) : undefined; // the set product itself: StackSet in place of the options

  return (
    <div className={`${PAGE_BG} text-[#1d1d1f]`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd(item, categoryHref[item.type] ?? "/shop")) }}
      />
      <MetalProvider
        initial={item.defaultMetal ?? item.metals[0] ?? ""}
        options={item.metals}
        stoneMetals={Object.fromEntries(
          (item.stoneOptions ?? []).map((o) => {
            const v = withStone(item, o.name);
            return [o.name, [...new Set([v.defaultMetal ?? "", ...v.metals])].filter(Boolean)];
          }),
        )}
      >
      <div className="grid grid-cols-1 gap-10 px-5 pb-28 pt-5 sm:px-8 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-16 lg:px-0 lg:pb-24 lg:pt-5 lg:pl-4">
        {/* Gallery: two panels side by side on desktop, one on mobile. On desktop it sticks below the header
            (sticky header is 4rem tall) while the details column scrolls, so the photos stay in view (user, 2026-12-15). */}
        <div className="min-w-0 lg:sticky lg:top-[4.25rem] lg:self-start lg:pt-1">
          <ProductGallery item={item} />
        </div>

        {/* Details */}
        <div className="lg:pr-[4vw] lg:pt-1 xl:pr-[5vw]">
          <nav className="text-[13px] uppercase tracking-[0.2em]">
            <Link
              href={categoryHref[item.type] ?? "/shop"}
              className="underline decoration-[#1d1d1f]/60 underline-offset-[5px] hover:decoration-[#1d1d1f]"
            >
              {item.type}
            </Link>
            {shapeLabel && (
              <>
                <span className="mx-2.5 text-[#1d1d1f]/60">/</span>
                <span className="underline decoration-[#1d1d1f]/60 underline-offset-[5px]">{shapeLabel}</span>
              </>
            )}
          </nav>

          <h1
            className={`${productSerif.className} mt-4 text-balance text-[1.9rem] font-normal leading-[1.1] tracking-[-0.015em] sm:text-[2.1rem] lg:text-[clamp(1.8rem,2.2vw,2.5rem)]`}
          >
            <StoneName item={item} />
            {/* Pieces sold without a chain say so in the product page title only. */}
            {item.chainAddOn && " (Pendant Only)"}
          </h1>
          <p className="mt-2 text-[13px] uppercase leading-relaxed tracking-[0.2em] text-[#8a7358]">
            <StoneEyebrow item={item} shapeLabel={shapeLabel} />
          </p>
          <RatingSummary slug={item.slug} className="mt-2" />

          <div className="mt-4 flex items-start justify-between gap-4">
            <p className={`${serif.className} min-w-0 text-[1.2rem] tracking-[-0.005em]`}><ProductPrice item={item} /></p>
            {item.sizes?.length ? (
              <Link
                href="/size-guide"
                className="mt-1 shrink-0 whitespace-nowrap text-[14px] underline underline-offset-[5px] hover:text-[#1d1d1f]/70"
              >
                Size Guide
              </Link>
            ) : null}
          </div>
          {!priceOnRequest(item) && <PayOverTime item={item} className="mt-2 min-h-[20px]" />}

          {setStack ? (
            <StackSet stack={setStack} rings={stackRings(setStack)} />
          ) : (
            <ProductPurchase item={item} shapes={shapes} />
          )}

          {stack && (
            <p className="mt-4 text-[14px] leading-relaxed text-[#1d1d1f]/80">
              Part of the {stackProduct(stack)?.name ?? "ring stack"}.
              {/* set pricing: the ring's set price when its stack's main ring and a band are bought together (data/setPricing.ts) */}
              {lowestSetPrice(item) !== null && (
                <>
                  {" "}
                  {formatUSD(lowestSetPrice(item)!)} as part of the set
                  {stackRings(stack)[0]?.slug === item.slug ? " (bought with any band of the set)" : ` (bought with the ${stackRings(stack)[0]?.name ?? "main ring"})`}.
                </>
              )}{" "}
              <Link href={stackProduct(stack) ? productHref(stackProduct(stack)!) : STACKS_HREF} className="underline underline-offset-[5px] hover:text-[#1d1d1f]/70">
                Shop the stack &rarr;
              </Link>
            </p>
          )}

          <StoneLine item={item} className="mt-5 text-[15px] leading-[1.6] text-[#1d1d1f]/80" />

          <div className="mt-5 border-t border-[#1d1d1f]/10">
            {sections.map((s) => (
              <details key={s.title} className="group border-b border-[#1d1d1f]/10">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-[13px] font-medium uppercase tracking-[0.2em] [&::-webkit-details-marker]:hidden">
                  {s.title}
                  <span aria-hidden className="text-[16px] font-light leading-none">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">&minus;</span>
                  </span>
                </summary>
                <div className="pb-6 text-[15px] leading-[1.75] text-[#6e6e73]">{s.body}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
      </MetalProvider>
      <ProductReviews slug={item.slug} name={item.name} />
    </div>
  );
}

