import { catalog, productHref, type CatalogItem } from "@/data/catalog";
import { GUIDES, guideHref } from "@/data/guides";
import { SERIES } from "@/data/series";
import { SALE_POLICY } from "@/data/customOrderPolicy";
import { productPriceRange } from "@/lib/productSeo";
import { CONTACT_EMAIL, INSTAGRAM_URL, SITE_NAME, STANDARD_SHIPPING_USD, TIKTOK_URL, absoluteUrl } from "@/lib/site";

// /llms.txt (llmstxt.org): a plain-text summary of the store for AI assistants (ChatGPT, Claude,
// Gemini, Perplexity, Meta AI) — who we are, what we sell, policies and every product with its
// price range and link. Built from the catalogue at build time, so it follows product changes.

export const dynamic = "force-static";

const TYPES: CatalogItem["type"][] = ["Rings", "Necklaces", "Earrings", "Bracelets"];

const usd = (n: number) => `$${n.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

/** The stone line's first sentence, without placeholder text in [BRACKETS]. */
function stoneSummary(item: CatalogItem): string {
  const clean = item.stone.replace(/\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim();
  // A sentence ends at . ! or ? followed by a capital letter, so "approx. 0.40 ct" stays whole.
  const first = clean.split(/(?<=[.!?])\s+(?=[A-Z])/)[0] ?? "";
  return first.replace(/[\s,;:—-]+$/, "").replace(/\.?$/, ".");
}

function productLine(item: CatalogItem): string {
  const range = productPriceRange(item);
  const price = item.customName
    ? "price on request"
    : range
      ? range.low === range.high
        ? usd(range.low)
        : `${usd(range.low)}–${usd(range.high)}`
      : "price on request";
  const metals = item.metals.length ? ` Metals: ${item.metals.join(", ")}.` : "";
  return `- [${item.name}](${absoluteUrl(productHref(item))}): ${price}. ${stoneSummary(item)}${metals}`;
}

export function GET() {
  const sections = TYPES.map((type) => {
    const items = catalog.filter((i) => i.type === type && !i.name.includes("["));
    return items.length ? `### ${type}\n\n${items.map(productLine).join("\n")}` : "";
  }).filter(Boolean);

  const body = `# ${SITE_NAME}

> ${SITE_NAME} is an online fine jewelry store selling lab-grown diamond and moissanite jewelry — engagement rings, wedding bands, necklaces, earrings and tennis bracelets — in solid 9K, 14K and 18K gold and platinum. Every piece is made to order. Website: ${absoluteUrl("/")}

## Key facts

- Stones: lab-grown diamonds, moissanite, and colored lab-grown diamonds in pink, yellow and blue. ${SALE_POLICY.certificate}
- Metals: solid 9K, 14K and 18K yellow, white and rose gold; platinum for custom engagement rings (Design Your Ring). Moissanite pieces are in 925 sterling silver, with 18K gold plating on the rings. A few diamond pieces also come in sterling silver or gold over silver.
- Made to order: ${SALE_POLICY.production}
- Before shipping: ${SALE_POLICY.preview}
- Shipping: ships to the United States, Canada, the United Kingdom and Australia. Standard shipping is $${STANDARD_SHIPPING_USD.toFixed(2)}; free for customers who join with their email.
- Returns: ${SALE_POLICY.noReturns}
- Custom jewelry: customers can request a custom design or design their own engagement ring and receive a quote.
- Contact: ${CONTACT_EMAIL}
- Instagram: ${INSTAGRAM_URL}
- TikTok: ${TIKTOK_URL}

## Shop

- [Shop all jewelry](${absoluteUrl("/shop")})
- [Engagement rings](${absoluteUrl("/engagement")})
- [Design your own engagement ring](${absoluteUrl("/engagement/design")})
- [Wedding bands](${absoluteUrl("/bands")})
- [Ring stacks](${absoluteUrl("/stacks")})
- [Rings](${absoluteUrl("/rings")})
- [Necklaces](${absoluteUrl("/necklaces")})
- [Earrings](${absoluteUrl("/earrings")})
- [Bracelets](${absoluteUrl("/bracelets")})
- [Moissanite jewelry](${absoluteUrl("/moissanite")})
- [Custom jewelry](${absoluteUrl("/custom")})

## Collections

${SERIES.map((s) => `- [${s.title}](${absoluteUrl(s.href)}): ${s.line}`).join("\n")}

## Guides

${GUIDES.map((g) => `- [${g.title}](${absoluteUrl(guideHref(g))}): ${g.shortAnswer}`).join("\n")}

## Information

- [FAQ](${absoluteUrl("/faq")})
- [Shipping & returns](${absoluteUrl("/shipping-returns")})
- [Materials & care](${absoluteUrl("/care-instructions")})
- [Size guide](${absoluteUrl("/size-guide")})
- [About ${SITE_NAME}](${absoluteUrl("/about")})

## Products

Prices are in USD and are the current prices customers pay; ranges cover the carat, metal and size options.

${sections.join("\n\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
