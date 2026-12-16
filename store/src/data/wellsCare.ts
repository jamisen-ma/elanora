// Wells Care+ (user, 2026-12-16): the shop's only paid after-sales plan, sold as an add-on line bound to one
// jewelry line in the bag. Price tiers, term and the three core services live here; the policy page, the product
// page card, the bag, the checkout page and the Stripe route all read them, so the wording stays in one place.
// There is no manufacturing warranty on the site: Wells Care+ is optional and paid.
//
// Price (user, 2026-12-16): tiered by the jewelry's selling price — $49 up to $599, $69 to $999, $89 to $1,499,
// $119 to $2,499, $159 to $3,999. Above $3,999 Care+ is not priced yet (user, 2026-12-16), so such pieces get no offer.
// Only lab-grown diamond jewelry (catalog stoneGroup "Diamond") is eligible: moissanite and pearl pieces are not.
//
// Bag line id: "care+|<jewelry line id>" — one Care+ line per jewelry line, never more units than the piece
// it protects, gone when that piece leaves the bag (CartContext / the Stripe route both enforce this). It is
// an accessory for the multi-buy maths (data/multiBuy.ts): it neither counts as a piece nor gets the discount.

import { getCatalogItem, variantForOptions } from "./catalog";

export const WELLS_CARE = {
  name: "Wells Care+",
  term: "1 year from delivery",
  /** Plan price by the jewelry's price, in USD: the first tier whose `upTo` the jewelry price does not exceed. */
  tiers: [
    { upTo: 599, price: 49 },
    { upTo: 999, price: 69 },
    { upTo: 1499, price: 89 },
    { upTo: 2499, price: 119 },
    { upTo: 3999, price: 159 },
  ],
  eligibility: "Available on lab-grown diamond jewelry.",
  /** The announcement bar line (AnnouncementBar), in rotation with the multi-buy offer: the plan's key points. */
  banner: "Wells Care+ · Free minor repairs · Extra repairs quoted · One-time recycle & replace · From $49",
  href: "/wells-care",
  /** The three core services, one line each (the product card, the bag and the policy overview). */
  benefits: [
    { title: "Complimentary Minor Repairs", short: "Prong tightening and eligible small accent diamonds replaced at no repair charge." },
    { title: "Additional Repairs", short: "Bigger repairs quoted individually; work starts only after you approve the quote." },
    { title: "Recycling & Replacement", short: "One approved recycle-and-remake per piece: reusable materials are credited, labor from $100 plus any new materials." },
  ],
} as const;

/** The tier rows for the policy page: "$0 – $599" → "$49". */
export const WELLS_CARE_TIER_ROWS = WELLS_CARE.tiers.map((t, i) => ({
  range: `$${i === 0 ? 0 : (WELLS_CARE.tiers[i - 1].upTo + 1).toLocaleString("en-US")} – $${t.upTo.toLocaleString("en-US")}`,
  price: `$${t.price}`,
}));

const CARE_PREFIX = "care+|";

/** The plan price in cents for a piece of jewelry sold at this price (cents); null when no tier covers it. */
export function careTierCents(jewelryCents: number): number | null {
  const usd = jewelryCents / 100;
  const tier = WELLS_CARE.tiers.find((t) => usd <= t.upTo);
  return tier && usd > 0 ? tier.price * 100 : null;
}

/** The lowest plan price, in USD ("from $49"). */
export const WELLS_CARE_FROM_USD = WELLS_CARE.tiers[0].price;

/** Whether a bag line id is a piece of lab-grown diamond jewelry, the only kind Wells Care+ covers. */
export function careEligible(lineId: string): boolean {
  if (isCareLine(lineId) || lineId.includes("|chain|")) return false;
  const parts = lineId.split("|");
  const item = getCatalogItem(parts[0]);
  if (!item) return false; // older storefront products carry no stone information
  // A piece sold with a choice of stone: the metal / carat / size say which stone the line is.
  const v = parts.length >= 5 ? variantForOptions(item, parts[2], parts[3], parts[4]) : item;
  return v.stoneGroup === "Diamond";
}

/** Whether a bag line id is a Wells Care+ line. */
export const isCareLine = (lineId: string) => lineId.startsWith(CARE_PREFIX);

/** The Care+ line id that protects this jewelry line. */
export const careLineId = (jewelryLineId: string) => `${CARE_PREFIX}${jewelryLineId}`;

/** The jewelry line a Care+ line protects (null for any other line). */
export const protectedLineId = (careId: string): string | null => (isCareLine(careId) ? careId.slice(CARE_PREFIX.length) : null);

/** The bag / Stripe name of a Care+ line, after the piece it protects. */
export const careLineName = (jewelryName: string) => `${WELLS_CARE.name} — ${jewelryName}`;

// ---------------------------------------------------------------------------------------------------------
// After-Sales Policy & Wells Care+ Terms, verbatim (user, 2026-12-16). Shown in full on /wells-care.

export type TermsBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "note"; text: string };

export interface TermsSection {
  id: string;
  title: string;
  blocks: TermsBlock[];
}

const p = (text: string): TermsBlock => ({ kind: "p", text });
const h = (text: string): TermsBlock => ({ kind: "h", text });
const ul = (...items: string[]): TermsBlock => ({ kind: "ul", items });
const ol = (...items: string[]): TermsBlock => ({ kind: "ol", items });
const note = (text: string): TermsBlock => ({ kind: "note", text });

export const CARE_TERMS_INTRO = [
  "At Wells Diamond, we believe great jewelry deserves thoughtful care. Our Wells Care+ program offers additional repair, maintenance, and recycling services for eligible jewelry.",
  "Please review the following terms carefully before purchasing Wells Care+.",
];

export const CARE_TERMS: TermsSection[] = [
  {
    id: "quality-check",
    title: "Pre-Shipment Quality Check",
    blocks: [
      p("Every piece of Wells Diamond jewelry undergoes a final quality inspection before shipment."),
      ul(
        "We inspect the overall appearance, craftsmanship, and setting.",
        "Actual product photos and videos may be provided for customer review before shipment.",
        "Orders are shipped after the customer confirms the finished piece.",
      ),
      p("Customer approval of pre-shipment photos and videos confirms acceptance of the presented appearance at that time. It does not waive any consumer rights that cannot legally be waived."),
    ],
  },
  {
    id: "protection-plan",
    title: "Wells Care+ Protection Plan",
    blocks: [
      p("Wells Care+ is an optional, paid after-sales service designed to provide eligible jewelry with additional repair and recycling support."),
      h("Purchase & Coverage Terms"),
      ul(
        "Wells Care+ must be purchased together with the eligible jewelry.",
        "It is available only at the time of the original purchase and cannot be added after the order has been placed.",
        "Each eligible jewelry item may be enrolled only once.",
        "Coverage begins on the date the jewelry is delivered and remains valid for one year.",
        "Wells Care+ is non-transferable and applies only to the original purchaser and the enrolled jewelry item.",
        "All service requests are subject to inspection, verification, and approval by Wells Diamond.",
      ),
      note("Wells Care+ is a service plan, not an insurance policy or a guarantee of free replacement."),
    ],
  },
  {
    id: "minor-repairs",
    title: "Complimentary Minor Repairs",
    blocks: [
      p("During the coverage period, Wells Care+ includes the following eligible minor repairs at no additional repair charge:"),
      h("A. Prong Tightening"),
      ul("Tightening of eligible setting prongs to help maintain stone security."),
      h("B. Eligible Accent Diamond Replacement"),
      ul(
        "Replacement of eligible small decorative accent diamonds.",
        "No fixed limit on the number of eligible accent diamonds that may be replaced during the coverage period, subject to inspection and approval.",
      ),
      h("Important:"),
      ul(
        "Center stones and larger accent stones are excluded from complimentary replacement.",
        "Wells Diamond determines whether a stone qualifies as an eligible small accent diamond based on its size, position, design, and replacement requirements.",
        "Replacement is subject to the availability of suitable stones and technical feasibility.",
        "Free minor repair coverage does not include extensive reconstruction, structural redesign, or replacement of the entire jewelry piece.",
      ),
    ],
  },
  {
    id: "additional-repairs",
    title: "Additional Repairs — Individual Quotation",
    blocks: [
      p("Repairs beyond the complimentary minor repair scope may be available at an additional cost."),
      p("Examples include:"),
      ul(
        "Bent or deformed ring bands.",
        "Localized precious metal damage.",
        "Broken structural components.",
        "Complex setting repairs.",
        "Other repairs requiring substantial labor or additional materials.",
      ),
      p("Each item must be inspected before a repair decision is made. Wells Diamond will provide a quotation based on the condition of the jewelry, labor requirements, and materials needed."),
      note("No chargeable repair will begin without the customer's approval."),
      p("Wells Diamond reserves the right to decline repairs that are technically unsafe, impractical, or beyond our available repair capabilities."),
    ],
  },
  {
    id: "recycling-replacement",
    title: "Recycling & Replacement — One-Time Benefit",
    blocks: [
      p("Wells Care+ includes one approved Recycling & Replacement service per enrolled jewelry item during the one-year coverage period."),
      p("This service may be requested in the following circumstances:"),
      ul(
        "The original jewelry cannot be safely or practically repaired.",
        "The center stone has been lost, while the remaining jewelry or recoverable materials are available for inspection.",
      ),
      h("How It Works"),
      h("Step 1 — Return the Original Jewelry"),
      p("The original jewelry must be returned to Wells Diamond for inspection. In the event of center stone loss, all remaining components must be returned where available."),
      h("Step 2 — Material Inspection"),
      p("Wells Diamond will inspect the returned jewelry and determine which diamonds and precious metals can be safely recovered and reused."),
      p("Materials that are damaged, unsuitable, unsafe, or technically impractical to reuse may be excluded."),
      h("Step 3 — Material Value Credit"),
      p("The value of eligible reusable materials will be assessed by Wells Diamond based on their actual recoverable condition, quality, quantity, and material value."),
      p("This credit:"),
      ul(
        "Is based on the inspected reusable materials, not the original retail price of the jewelry.",
        "Is not a cash refund or cash redemption.",
        "Can only be applied toward an approved replacement or newly crafted Wells Diamond piece.",
        "Cannot be transferred, exchanged for cash, or used separately from the approved replacement transaction.",
      ),
      h("Step 4 — New Jewelry Quotation"),
      p("The replacement or redesign quotation may include:"),
      ul(
        "A base labor fee of $100 for standard designs.",
        "Additional labor fees for complex or highly customized designs.",
        "The cost of any additional diamonds, center stones, precious metals, or other materials.",
        "Any other necessary production costs disclosed in the quotation.",
      ),
      p("The final amount payable by the customer will be calculated after eligible material credits have been applied."),
      h("Step 5 — Customer Approval & Production"),
      p("Wells Diamond will provide a detailed quotation before production begins. Production will only proceed after the customer approves the design, specifications, and final price."),
      h("Important Replacement Limitations"),
      ul(
        "The service is limited to one approved Recycling & Replacement transaction per enrolled jewelry item during the coverage period.",
        "One replacement means one complete approved redesign or remanufacturing transaction, not multiple separate replacements.",
        "A lost center stone may qualify for this service, but the replacement center stone is not provided free of charge.",
        "Any new center stone or additional materials will be quoted separately.",
        "The service is not a free upgrade, free exchange, or unconditional replacement with a new item of equal retail value.",
        "If the original jewelry has been completely lost or stolen and cannot be returned for inspection, this service is not available.",
        "Any remaining materials must pass inspection before they can be credited or reused.",
      ),
      p("If the customer declines the quotation, no replacement production will begin. The return of the submitted jewelry will be handled according to the arrangements confirmed with the customer."),
    ],
  },
  {
    id: "exclusions",
    title: "Exclusions & Service Limitations",
    blocks: [
      p("Wells Care+ does not cover:"),
      ul(
        "Complete loss or theft of the entire jewelry item.",
        "Intentional damage, deliberate misuse, or fraudulent claims.",
        "Damage caused by unauthorized third-party repairs, modifications, or alterations.",
        "Requests involving materials that cannot be safely recovered or reused.",
        "Services or replacement benefits that have already been fully used.",
        "Claims involving an item that cannot be verified as the jewelry originally enrolled in Wells Care+.",
      ),
      p("Wells Diamond may request order records, photographs, videos, or additional information to verify a claim."),
      p("All service benefits are subject to the original jewelry's condition, technical feasibility, and inspection results."),
      p("Wells Diamond reserves the right to investigate unusually frequent claims or suspected misuse and to decline requests that do not meet the terms of this plan."),
    ],
  },
  {
    id: "service-request",
    title: "Service Request Procedure",
    blocks: [
      p("To request service:"),
      ol(
        "Contact Wells Diamond through our official customer service channel.",
        "Provide your order number and proof of Wells Care+ enrollment.",
        "Submit clear photos or videos showing the jewelry and the issue.",
        "Wait for preliminary review and return instructions, if an inspection is required.",
        "Send the jewelry only after receiving authorization and instructions from Wells Diamond.",
        "After inspection, Wells Diamond will confirm the applicable service and provide a quotation if additional charges apply.",
        "Work will begin only after the customer approves the proposed solution and any applicable charges.",
      ),
      note("Customers should not send jewelry to Wells Diamond without prior authorization."),
      p("For damage or missing items discovered upon delivery, customers should contact us promptly and provide clear evidence, including an uninterrupted unboxing video starting from the unopened shipping package whenever available."),
    ],
  },
  {
    id: "custom-orders-returns",
    title: "Custom Orders & Returns",
    blocks: [
      p("Many Wells Diamond pieces are made to order or customized according to the customer's selected design, stone specifications, metal type, and other preferences."),
      p("Custom-made and made-to-order items are generally not eligible for returns or exchanges for reasons unrelated to product quality, except where required by applicable law."),
      p("If an item arrives damaged, differs materially from the confirmed order specifications, or raises a quality concern, please contact Wells Diamond for review."),
    ],
  },
  {
    id: "general-terms",
    title: "General Terms",
    blocks: [
      ul(
        "Wells Care+ applies only to the specific jewelry item enrolled at the time of purchase.",
        "Service benefits cannot be transferred to another item or another person.",
        "Unused benefits have no cash value and cannot be refunded or exchanged for cash.",
        "All repairs and replacement services require prior authorization from Wells Diamond.",
        "Any modifications or repairs performed without Wells Diamond's prior approval may affect eligibility for further Care+ services to the extent permitted by law.",
        "Wells Diamond will assess each request based on the actual condition of the jewelry and the terms of the plan.",
        "These terms do not exclude or limit any consumer rights or remedies that cannot legally be excluded under applicable law.",
      ),
      p("For questions about Wells Care+, please contact our customer service team."),
      p("Wells Diamond reserves the right to update these terms prospectively. Any changes will not retroactively reduce benefits already purchased, except where required by applicable law."),
    ],
  },
];
