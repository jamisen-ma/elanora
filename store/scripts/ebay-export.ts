// Builds an eBay Seller Hub bulk-upload file (Reports → Uploads) from the website catalogue,
// so every eBay listing has the same name, description, options, photos and prices as the site.
//
//   npx tsx scripts/ebay-export.ts
//
// Writes to ../outputs/ebay/:
//   wells-diamonds-ebay-listings.csv  the upload file (one parent row per listing + one row per option)
//   listings-summary.csv              one line per listing, for checking before you upload
//
// Prices are the website's regular prices (no launch discount). Re-run after changing the catalogue.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { catalog, optionPrice, type CatalogItem } from "../src/data/catalog";

// ── UPDATE these before uploading ────────────────────────────────────────────────────────
const SITE = "https://elanora-beta.vercel.app"; // where the product photos are hosted
const LOCATION = "UPDATE-ZIP-CODE"; // the ZIP code you ship from (eBay requires it)
const QUANTITY = 1; // per option; every piece is made to order
const HANDLING_DAYS = 30; // longest handling time eBay allows
// Jewelry types to list on eBay (earrings are left off for now).
const LIST_TYPES: CatalogItem["type"][] = ["Rings", "Bracelets", "Necklaces"];
// eBay "Fine Jewelry" leaf categories that the lab-grown diamond listings on eBay use.
const CATEGORY: Record<CatalogItem["type"], number> = {
  Rings: 261994,
  Necklaces: 261993,
  Earrings: 261990,
  Bracelets: 261988,
};
// ────────────────────────────────────────────────────────────────────────────────────────

const MAX_VARIATIONS = 250; // eBay's limit per listing
const MAX_PICTURES = 12; // eBay allows 24; 12 keeps uploads quick
const OUT = join(__dirname, "..", "..", "outputs", "ebay");

type Dim = { name: string; values: string[] };

const stripPlaceholders = (s: string) => s.replace(/\s*\[[^\]]*\]\s*/g, " ").replace(/\s+([.,;])/g, "$1").trim();
const clean = (lines: string[]) => lines.map(stripPlaceholders).filter((l) => l.replace(/[^a-z]/gi, "").length > 2);
const hasPlaceholder = (i: CatalogItem) => /\[[^\]]+\]/.test([i.name, i.stone, ...i.details, ...i.materials].join(" "));
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// "|", ";" and "=" separate values in eBay's option columns.
const safe = (s: string) => s.replace(/[|;=]/g, "-");

const sizeDimName = (i: CatalogItem) =>
  i.sizeLabel === "Necklace" ? "Style" : i.type === "Rings" ? "Ring Size" : i.sizePieces ? "Style" : "Length";
const caratDimName = (i: CatalogItem) => (i.caratLabel ? i.caratLabel.replace(/\s*\(.*\)/, "") : "Carat");

function dims(i: CatalogItem): Dim[] {
  const d: Dim[] = [];
  const carats = i.carats ?? Object.keys(i.caratPrices ?? {});
  if (carats.length > 1) d.push({ name: caratDimName(i), values: carats });
  if (i.metals.length > 1) d.push({ name: "Metal", values: i.metals });
  if (i.sizes && i.sizes.length > 1) d.push({ name: sizeDimName(i), values: i.sizes });
  if (i.initials && i.initials.length > 1) d.push({ name: "Initial", values: i.initials });
  if (i.chainAddOn) d.push({ name: "Chain", values: ["Pendant only", ...i.chainAddOn.lengths.map((l) => `With ${l} chain`)] });
  return d;
}

const combos = (ds: Dim[]): Record<string, string>[] =>
  ds.reduce<Record<string, string>[]>((acc, d) => acc.flatMap((c) => d.values.map((v) => ({ ...c, [d.name]: v }))), [{}]);

function priceOf(i: CatalogItem, opt: Record<string, string>): number | null {
  const carats = i.carats ?? Object.keys(i.caratPrices ?? {});
  const metal = opt.Metal ?? i.metals[0] ?? "";
  const carat = opt[caratDimName(i)] ?? carats[0] ?? "";
  const size = opt[sizeDimName(i)] ?? i.sizes?.[0] ?? "";
  if (i.sizePieces?.[size]) return i.sizePieces[size].reduce((s, p) => s + p.price, 0);
  const base = optionPrice(i, metal, carat, size);
  if (base === null) return null;
  const chain = opt.Chain && opt.Chain !== "Pendant only" ? (i.chainAddOn?.price ?? 0) : 0;
  return base + chain;
}

function pictures(i: CatalogItem): string[] {
  const sets = [i.images, ...Object.values(i.metalImages ?? {})];
  const urls = sets.flat().filter((g) => g.kind !== "video").map((g) => g.src);
  return [...new Set(urls)].slice(0, MAX_PICTURES).map((src) => SITE + encodeURI(src));
}

const metalSpecifics = (metals: string[]) => {
  const tones = [...new Set(metals.map((m) => (/silver/i.test(m) && !/over/i.test(m) ? "Sterling Silver" : /yellow/i.test(m) ? "Yellow Gold" : /rose/i.test(m) ? "Rose Gold" : "White Gold")))];
  const purity = [...new Set(metals.map((m) => (/14k/i.test(m) ? "14k" : /18k/i.test(m) ? "18k" : /silver/i.test(m) ? "925" : "")))];
  return { Metal: tones.length === 1 ? tones[0] : metals.every((m) => /gold/i.test(m) && !/over/i.test(m)) ? "Multi-Tone Gold" : "", "Metal Purity": purity.length === 1 ? purity[0] : "" };
};

function description(i: CatalogItem, fixed: Record<string, string>): string {
  const lab = /lab-grown/i.test(i.stone + i.details.join(" "));
  const bullets = (xs: string[]) => `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const fixedLines = Object.entries(fixed).map(([k, v]) => `${k}: ${v}`);
  return [
    `<div style="font-family:Georgia,serif;max-width:800px;color:#1d1d1f;line-height:1.6">`,
    `<h2 style="font-weight:normal;letter-spacing:.04em">${esc(i.name)}</h2>`,
    `<p style="background:#f5f3ef;padding:12px 16px"><b>Made to order.</b> Each piece is made for you after you order. Production takes 2–8 weeks (made-to-order diamond rings 8–10 weeks); more detailed pieces can take longer. We'll message you with any update.</p>`,
    i.priceUnit ? `<p><b>Price is for one ${esc(i.priceUnit)}.</b></p>` : "",
    fixedLines.length ? bullets(fixedLines) : "",
    `<h3 style="font-weight:normal">The stones</h3><p>${esc(stripPlaceholders(i.stone))}</p>`,
    `<h3 style="font-weight:normal">Details</h3>${bullets(clean(i.details))}`,
    `<h3 style="font-weight:normal">Materials</h3>${bullets(clean(i.materials))}`,
    i.chainAddOn ? `<p>Chain: choose "Pendant only" or add a matching ${i.chainAddOn.lengths.join(" / ")} chain.</p>` : "",
    lab ? `<p>All diamonds are lab-grown: physically, chemically and optically the same as mined diamonds.</p>` : "",
    `<h3 style="font-weight:normal">Good to know</h3>${bullets([
      "Because every piece is made to order for you, we can't accept returns or exchanges. Please check your size, metal and options before ordering.",
      "Ships fully insured in a Wells Diamonds gift box.",
      "Questions about sizing or options? Send us a message before you buy.",
    ])}`,
    `</div>`,
  ].join("");
}

function title(i: CatalogItem, fixed: Record<string, string>): string {
  const extra = Object.entries(fixed)
    .filter(([k]) => k !== "Metal")
    .map(([, v]) => v);
  const lab = /lab-grown/i.test(i.stone) && !/lab/i.test(i.name) ? "Lab Grown" : "";
  const metal = fixed.Metal ?? (i.metals.every((m) => /14k|18k/i.test(m)) ? "14K/18K Gold" : i.metals.length === 1 ? i.metals[0] : "");
  const parts = [i.name, ...extra, lab, metal, i.priceUnit ? "(Single)" : ""].filter(Boolean);
  let t = parts.join(" ").replace(/\s+/g, " ");
  // eBay titles are 80 characters at most: drop the least important parts first.
  for (const drop of ["(Single)", metal, lab]) if (t.length > 80 && drop) t = t.replace(` ${drop}`, "");
  return t.slice(0, 80).trim();
}

const HEADER = [
  "*Action(SiteID=US|Country=US|Currency=USD|Version=1193|CC=UTF-8)",
  "CustomLabel", "*Category", "*Title", "*ConditionID", "PicURL", "*Description", "*Format", "*Duration",
  "*StartPrice", "*Quantity", "*Location", "Relationship", "RelationshipDetails", "DispatchTimeMax",
  "ShippingType", "ShippingService-1:Option", "ShippingService-1:Cost", "ShippingService-1:FreeShipping",
  "ReturnsAcceptedOption", "BestOfferEnabled",
  "C:Brand", "C:Type", "C:Department", "C:Main Stone", "C:Main Stone Creation", "C:Main Stone Shape",
  "C:Metal", "C:Metal Purity", "C:Style", "C:Setting Style",
];
type Row = Partial<Record<(typeof HEADER)[number], string | number>>;

const rows: Row[] = [];
const summary: string[][] = [["Listing", "SKU", "Options", "Price range (USD)", "Needs info", "Category"]];
const skipped: string[] = [];

for (const item of catalog) {
  if (!LIST_TYPES.includes(item.type)) continue;
  const all = dims(item);
  if (item.customName || item.price === null) {
    skipped.push(`${item.name} (price on request, made from the buyer's name)`);
    continue;
  }
  // Split into several listings (one per carat, then per metal…) until each fits eBay's limit.
  const split: Dim[] = [];
  let rest = [...all];
  while (rest.length && rest.reduce((n, d) => n * d.values.length, 1) > MAX_VARIATIONS) split.push(rest.shift()!);

  for (const fixed of combos(split)) {
    const opts = combos(rest);
    const priced = opts.map((o) => ({ o, p: priceOf(item, { ...fixed, ...o }) })).filter((x): x is { o: Record<string, string>; p: number } => x.p !== null);
    if (!priced.length) continue;
    const t = title(item, fixed);
    const sku = [item.slug, ...Object.values(fixed)].join("-").toLowerCase().replace(/[^a-z0-9.]+/g, "-");
    const ms = metalSpecifics(fixed.Metal ? [fixed.Metal] : item.metals);
    const lab = /lab-grown/i.test(item.stone + item.details.join(" "));
    const parent: Row = {
      [HEADER[0]]: "Add",
      CustomLabel: sku,
      "*Category": CATEGORY[item.type],
      "*Title": t,
      "*ConditionID": 1000,
      PicURL: pictures(item).join("|"),
      "*Description": description(item, fixed),
      "*Format": "FixedPrice",
      "*Duration": "GTC",
      "*Location": LOCATION,
      DispatchTimeMax: HANDLING_DAYS,
      ShippingType: "Flat",
      "ShippingService-1:Option": "USPSPriority",
      "ShippingService-1:Cost": 0,
      "ShippingService-1:FreeShipping": 1,
      ReturnsAcceptedOption: "ReturnsNotAccepted",
      BestOfferEnabled: 0,
      "C:Brand": "Wells Diamonds",
      "C:Type": { Rings: "Ring", Necklaces: "Necklace", Earrings: "Earrings", Bracelets: "Bracelet" }[item.type],
      "C:Department": "Women",
      "C:Main Stone": item.stoneGroup === "Gold" ? "No Stone" : item.stoneGroup,
      "C:Main Stone Creation": lab ? "Lab-Created" : "",
      "C:Main Stone Shape": item.shape ?? "",
      "C:Metal": ms.Metal,
      "C:Metal Purity": ms["Metal Purity"],
      "C:Style": item.ringStyle ?? "",
      "C:Setting Style": item.ringStyle === "Halo" ? "Halo" : item.ringStyle === "Solitaire" ? "Prong" : "",
    };
    if (rest.length === 0) {
      parent["*StartPrice"] = priced[0].p;
      parent["*Quantity"] = QUANTITY;
      rows.push(parent);
    } else {
      parent.RelationshipDetails = rest.map((d) => `${safe(d.name)}=${d.values.map(safe).join(";")}`).join("|");
      rows.push(parent);
      for (const { o, p } of priced)
        rows.push({
          CustomLabel: `${sku}-${Object.values(o).join("-")}`.toLowerCase().replace(/[^a-z0-9.]+/g, "-"),
          Relationship: "Variation",
          RelationshipDetails: Object.entries(o).map(([k, v]) => `${safe(k)}=${safe(v)}`).join("|"),
          "*StartPrice": p,
          "*Quantity": QUANTITY,
        });
    }
    const ps = priced.map((x) => x.p);
    summary.push([
      t, sku, String(rest.length ? priced.length : 1),
      Math.min(...ps) === Math.max(...ps) ? `${Math.min(...ps)}` : `${Math.min(...ps)}–${Math.max(...ps)}`,
      hasPlaceholder(item) ? "yes: some stone/size details not provided yet (left out of the description)" : "",
      item.type,
    ]);
  }
}

const csvCell = (v: unknown) => {
  const s = v === undefined || v === null ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
mkdirSync(OUT, { recursive: true });
writeFileSync(
  join(OUT, "wells-diamonds-ebay-listings.csv"),
  "﻿" + [HEADER.join(","), ...rows.map((r) => HEADER.map((h) => csvCell(r[h])).join(","))].join("\r\n") + "\r\n",
);
writeFileSync(join(OUT, "listings-summary.csv"), "﻿" + summary.map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n");

const listings = summary.length - 1;
console.log(`${listings} eBay listings from ${catalog.filter((i) => LIST_TYPES.includes(i.type)).length - skipped.length} products, ${rows.length} rows → ${OUT}`);
if (skipped.length) console.log("Left out:", skipped.join("; "));
