import Stripe from "stripe";
import { NextResponse } from "next/server";
import { diamondGrade, getCatalogItem, gradeSpec, gradeSurcharge, gradeableCarats, optionPrice, variantForOptions, priceOnRequest } from "@/data/catalog";
import { getAllProducts } from "@/data/products";
import { settingForSlug } from "@/data/ringDesign";
import { setPriceCentsForLine } from "@/data/setPricing";
import { countPieces, multiBuyPercent, multiBuyUnitCents } from "@/data/multiBuy";
import { careEligible, careLineName, careTierCents, isCareLine, protectedLineId } from "@/data/wellsCare";
import { sourceOf, visitorIdFrom } from "@/lib/visitor";

// Stripe Checkout. The browser sends only bag line ids and quantities; every price is worked out
// here from the catalogue, so a tampered bag can never change what the customer is charged.
// Set prices (a ring stack's main ring with a band) and the multi-buy discount (10% off two pieces, 15% off
// three or more; data/multiBuy.ts) are applied to every line here, for every order. A Wells Care+ line
// ("care+|<line id>", data/wellsCare.ts) is priced by the tier of the piece's list price, sold only with the
// lab-grown diamond line it protects and never in more units than it; it neither counts for nor gets the
// multi-buy discount.
// Line items use inline `price_data`, so no products or prices need to be created in Stripe.

const SHIPPING_RATE = 999; // cents — "$9.99"; free for members (customers who join with their email)
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_QTY = 10;

interface CheckoutItem {
  id: string;
  quantity: number;
}

interface PricedLine {
  id: string;
  name: string;
  unitAmount: number; // cents
  image?: string;
}

const metalLabel = (m: string) => m.replace(/^(\d+)k\b/i, (_, n) => `${n}K`);
const has = (list: string[] | undefined, v: string) => !list?.length ? v === "" : list.includes(v);

// Resolve one bag line id (as built in ProductPurchase / AddToCartButton) to its name and price.
function priceLine(id: string): PricedLine | null {
  // Wells Care+ for one jewelry line: the plan tier for the piece's list price, named after the piece (which
  // must itself be sellable and be lab-grown diamond jewelry).
  const protectedId = protectedLineId(id);
  if (protectedId !== null) {
    if (!careEligible(protectedId)) return null;
    const piece = priceLine(protectedId);
    const unitAmount = piece ? careTierCents(piece.unitAmount) : null;
    return piece && unitAmount !== null ? { id, name: careLineName(piece.name), unitAmount, image: piece.image } : null;
  }

  const parts = id.split("|");
  const item = getCatalogItem(parts[0]);

  if (!item) {
    // Older storefront products (src/data/products.ts), keyed by their plain id.
    const p = getAllProducts().find((x) => x.id === id && !x.soldOut);
    return p ? { id, name: p.name, unitAmount: p.price, image: p.images[0] } : null;
  }

  // Engagement settings and personalised pieces are quoted, never sold through the bag. A setting
  // with its own prices (the solitaires, by metal and carat) is sold directly, as on its product page.
  const sold = !!(item.metalCaratPrices || item.caratPrices);
  if (priceOnRequest(item) || (!sold && settingForSlug(item.slug)) || item.price === null) return null;
  const image = item.images[0]?.src;

  // Pendant chain add-on: slug|chain|<metal>|<length>
  if (parts[1] === "chain" && parts.length === 4) {
    const chain = item.chainAddOn;
    const [, , chainMetal, length] = parts;
    const chainMetals = new Set([...item.metals, ...Object.values(chain?.metalFor ?? {})]);
    if (!chain || !chain.lengths.includes(length) || !chainMetals.has(chainMetal)) return null;
    return { id, name: `${metalLabel(chainMetal)} Chain, ${length} — for the ${item.name}`, unitAmount: chain.price * 100, image };
  }

  // One piece of a set: slug|<piece name>
  if (parts.length === 2) {
    const piece = Object.values(item.sizePieces ?? {}).flat().find((p) => p.name === parts[1]);
    return piece ? { id, name: `${item.name} — ${piece.name}`, unitAmount: piece.price * 100, image } : null;
  }

  // Standard piece: slug|<initial>|<metal>|<carat>|<size>[|<grade>] — the sixth part is an upgraded
  // Choose Your Diamond grade (DIAMOND_GRADES) on pieces with a gradeable main stone.
  if (parts.length !== 5 && parts.length !== 6) return null;
  const [, initial, metal, carat, size, gradeId] = parts;
  // A piece sold with a choice of stone: the metal / carat / size say which stone the line is.
  const v = variantForOptions(item, metal, carat, size);
  if (!has(v.initials, initial) || !has(v.metals, metal) || !has(v.sizes, size)) return null;
  if (v.carats?.length ? !v.carats.includes(carat) : carat !== "") return null;
  const grade = gradeId ? diamondGrade(gradeId) : undefined;
  if (gradeId && (!grade || gradeableCarats(v, carat) === null)) return null;
  const price = optionPrice(v, metal, carat, size);
  if (price === null) return null;
  const upgrade = grade ? gradeSurcharge(v, carat, grade.id) : 0;
  const variant = [initial && `Initial ${initial}`, metal, carat, size, grade && gradeSpec(v, grade), v.priceUnit].filter(Boolean).join(" / ");
  return { id, name: variant ? `${v.name} — ${variant}` : v.name, unitAmount: (price + upgrade) * 100, image };
}

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        { error: "Payments are not set up yet. Add STRIPE_SECRET_KEY to the environment." },
        { status: 500 }
      );
    }

    const { items, attribution, memberEmail } = (await request.json()) as {
      items?: CheckoutItem[];
      attribution?: Record<string, unknown>;
      memberEmail?: string | null;
    };
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }

    const lines: { line: PricedLine; quantity: number }[] = [];
    for (const it of items) {
      const quantity = Math.floor(Number(it?.quantity));
      const line = typeof it?.id === "string" ? priceLine(it.id) : null;
      if (!line || !(quantity >= 1 && quantity <= MAX_QTY)) {
        return NextResponse.json(
          { error: "One of the pieces in your bag is no longer available as chosen. Please remove it and add it again." },
          { status: 400 }
        );
      }
      lines.push({ line, quantity });
    }
    // Set price per line, knowing every line in the order (a set price needs the stack's main ring and a band
    // together), then the multi-buy percentage on every piece not already at a set price.
    const lineIds = lines.map((l) => l.line.id);
    const percent = multiBuyPercent(countPieces(lines.map((l) => ({ id: l.line.id, quantity: l.quantity }))));
    for (const l of lines) {
      const setCents = setPriceCentsForLine(l.line.id, lineIds);
      l.line = { ...l.line, unitAmount: multiBuyUnitCents(l.line.id, setCents ?? l.line.unitAmount, setCents !== null, percent) };
    }

    // A chain add-on is sold only with its pendant: never more chains than pendants of that piece.
    const count = (pred: (id: string) => boolean) =>
      lines.filter((l) => pred(l.line.id)).reduce((n, l) => n + l.quantity, 0);
    for (const slug of new Set(lines.map((l) => l.line.id.split("|")[0]))) {
      const chains = count((id) => id.startsWith(`${slug}|chain|`));
      const pendants = count((id) => id.startsWith(`${slug}|`) && !id.startsWith(`${slug}|chain|`));
      if (chains > pendants) {
        return NextResponse.json({ error: "A chain in your bag needs its pendant. Please add the pendant again." }, { status: 400 });
      }
    }

    // Wells Care+ is sold only with the piece it protects, one plan per unit of that piece.
    for (const l of lines) {
      const protectedId = protectedLineId(l.line.id);
      if (protectedId === null) continue;
      const piece = lines.find((x) => x.line.id === protectedId);
      if (!piece || l.quantity > piece.quantity) {
        return NextResponse.json({ error: "Wells Care+ in your bag needs the piece it covers. Please add the piece again." }, { status: 400 });
      }
    }
    const careUnits = lines.filter((l) => isCareLine(l.line.id)).reduce((n, l) => n + l.quantity, 0);

    // Members (customers who join with their email at checkout) ship free.
    const member = typeof memberEmail === "string" && EMAIL.test(memberEmail.trim()) ? memberEmail.trim().toLowerCase() : null;
    const origin = process.env.NEXT_PUBLIC_SITE_URL || request.headers.get("origin") || "http://localhost:3000";
    const publicOrigin = origin.startsWith("https://") ? origin : null; // Stripe can only show images it can reach

    // Kept on the Stripe session so the order can be credited to how the buyer found the shop.
    const a = attribution && typeof attribution === "object" ? attribution : {};
    const s = (k: string) => (typeof a[k] === "string" ? (a[k] as string).slice(0, 100) : "");
    const metadata: Record<string, string> = {
      source: sourceOf(s("utm_source"), s("referrer")),
      utm_campaign: s("utm_campaign"),
      utm_medium: s("utm_medium"),
      visitor_id: (await visitorIdFrom(request.headers)) ?? "",
      member: member ? "yes" : "",
      multi_buy: percent ? `${percent}% off` : "", // the multi-buy discount this order earned (data/multiBuy.ts)
      wells_care: careUnits ? `${careUnits}` : "", // how many pieces in this order carry Wells Care+ (data/wellsCare.ts)
    };

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      ...(member ? { customer_email: member } : {}),
      metadata,
      line_items: lines.map(({ line, quantity }) => ({
        quantity,
        price_data: {
          currency: "usd",
          unit_amount: line.unitAmount, // list or set price, after the multi-buy discount
          product_data: {
            name: line.name,
            metadata: { line_id: line.id },
            ...(publicOrigin && line.image ? { images: [new URL(line.image, publicOrigin).toString()] } : {}),
          },
        },
      })),
      shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "AU"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: member ? "Free shipping (member)" : "Standard shipping",
            fixed_amount: { amount: member ? 0 : SHIPPING_RATE, currency: "usd" },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      // No promotion codes: every price is final.
      // Turn on once Stripe Tax is activated in the Dashboard (Settings → Tax).
      automatic_tax: { enabled: process.env.STRIPE_AUTOMATIC_TAX === "true" },
      success_url: `${origin}/checkout?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json({ error: "We couldn't start checkout. Please try again." }, { status: 500 });
  }
}
