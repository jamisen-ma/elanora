import type { OrderRecord } from "@/lib/orders";
import { SALE_POLICY } from "@/data/customOrderPolicy";
import { INSTAGRAM_URL, SITE_NAME, SITE_URL, TIKTOK_URL } from "@/lib/site";
import { STORE_EMAIL } from "@/lib/mail";

// The order confirmation a customer receives right after paying: what they bought, what they
// paid, where it ships and what happens next (made to order, 2–8 weeks, photos before shipping).

export interface OrderCustomer {
  email: string;
  name: string | null;
  shipping: {
    name: string | null;
    line1: string | null;
    line2: string | null;
    city: string | null;
    state: string | null;
    postalCode: string | null;
    country: string | null;
  } | null;
}

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const money = (cents: number, currency: string) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);

// Short reference the customer can quote, e.g. WD-7K2Q9M1A (from the Stripe session id).
export const orderNumber = (sessionId: string) =>
  `WD-${sessionId.replace(/^cs_(test|live)_/, "").slice(-8).toUpperCase()}`;

const firstName = (name: string | null) => name?.trim().split(/\s+/)[0] ?? "";

function addressLines(c: OrderCustomer): string[] {
  const a = c.shipping;
  if (!a) return [];
  const cityLine = [a.city, a.state].filter(Boolean).join(", ");
  return [a.name, a.line1, a.line2, [cityLine, a.postalCode].filter(Boolean).join(" "), a.country].filter(
    (l): l is string => Boolean(l && l.trim())
  );
}

export function orderConfirmationEmail(order: OrderRecord, customer: OrderCustomer) {
  const number = orderNumber(order.sessionId);
  const cur = order.currency;
  const greeting = firstName(customer.name) ? `Thank you, ${firstName(customer.name)}.` : "Thank you for your order.";
  const address = addressLines(customer);
  const date = order.ts.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const row = (label: string, value: string, strong = false) =>
    `<tr><td style="padding:6px 0;font-size:14px;color:${strong ? "#1a1a1a" : "#6b6360"};${strong ? "font-weight:600;" : ""}">${label}</td><td align="right" style="padding:6px 0;font-size:14px;color:#1a1a1a;${strong ? "font-weight:600;" : ""}">${value}</td></tr>`;

  const itemRows = order.items
    .map(
      (i) => `<tr>
        <td style="padding:14px 0;border-bottom:1px solid #f0ece4;font-size:14px;line-height:1.5;color:#1a1a1a;">
          ${escape(i.name)}${i.quantity > 1 ? `<span style="color:#6b6360;"> &times; ${i.quantity}</span>` : ""}
        </td>
        <td align="right" style="padding:14px 0 14px 16px;border-bottom:1px solid #f0ece4;font-size:14px;color:#1a1a1a;white-space:nowrap;vertical-align:top;">
          ${money(i.amountTotal, cur)}
        </td>
      </tr>`
    )
    .join("");

  const totals = [
    row("Subtotal", money(order.amountSubtotal, cur)),
    order.amountDiscount > 0 ? row("Discount", `&minus;${money(order.amountDiscount, cur)}`) : "",
    row("Shipping", order.amountShipping === 0 ? "Free" : money(order.amountShipping, cur)),
    order.amountTax > 0 ? row("Tax", money(order.amountTax, cur)) : "",
    row("Total paid", money(order.amountTotal, cur), true),
  ].join("");

  const steps = [
    ["Made for you", SALE_POLICY.production],
    ["Final inspection", SALE_POLICY.preview],
    ["Shipped", "We email you a tracking number as soon as your piece ships."],
  ];
  const stepRows = steps
    .map(
      ([title, text], i) => `<tr>
        <td style="width:28px;vertical-align:top;padding:12px 12px 12px 0;font-size:13px;color:#b8976b;">${i + 1}.</td>
        <td style="padding:12px 0;font-size:14px;line-height:1.5;color:#6b6360;${i < steps.length - 1 ? "border-bottom:1px solid #f0ece4;" : ""}">
          <strong style="color:#1a1a1a;">${title}</strong> &mdash; ${escape(text)}
        </td>
      </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your ${SITE_NAME} order ${number}</title>
</head>
<body style="margin:0;padding:0;background-color:#faf9f7;font-family:Georgia,'Times New Roman',serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#faf9f7;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;max-width:600px;">

          <tr>
            <td style="padding:40px 40px 30px;text-align:center;border-bottom:1px solid #f0ece4;">
              <h1 style="margin:0;font-size:26px;font-weight:300;letter-spacing:0.15em;color:#1a1a1a;">
                W E L L S &nbsp; D I A M O N D S
              </h1>
              <p style="margin:8px 0 0;font-size:10px;letter-spacing:0.3em;color:#b8976b;text-transform:uppercase;">
                Fine Jewelry
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:40px 40px 20px;text-align:center;">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.3em;color:#b8976b;text-transform:uppercase;">
                Order confirmed
              </p>
              <h2 style="margin:0;font-size:24px;font-weight:300;color:#1a1a1a;line-height:1.4;">
                ${escape(greeting)}
              </h2>
              <p style="margin:16px 0 0;font-size:15px;line-height:1.7;color:#6b6360;">
                We&rsquo;ve received your order and are preparing to make your piece.
                Your order number is <strong style="color:#1a1a1a;">${number}</strong>, placed ${date}.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 40px 0;">
              <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.25em;color:#b8976b;text-transform:uppercase;">
                Your order
              </p>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${itemRows}
              </table>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px;">
                ${totals}
              </table>
            </td>
          </tr>

          ${
            address.length
              ? `<tr>
            <td style="padding:30px 40px 0;">
              <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.25em;color:#b8976b;text-transform:uppercase;">
                Shipping to
              </p>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#1a1a1a;">
                ${address.map(escape).join("<br>")}
              </p>
              <p style="margin:10px 0 0;font-size:12px;line-height:1.6;color:#a09890;">
                If anything here is wrong, reply to this email right away so we can correct it before your piece ships.
              </p>
            </td>
          </tr>`
              : ""
          }

          <tr>
            <td style="padding:30px 40px 10px;">
              <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.25em;color:#b8976b;text-transform:uppercase;">
                What happens next
              </p>
              <table width="100%" cellpadding="0" cellspacing="0">
                ${stepRows}
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 40px 40px;text-align:center;">
              <p style="margin:0 0 20px;font-size:13px;line-height:1.7;color:#6b6360;">
                ${escape(SALE_POLICY.noReturns)} Questions? Just reply to this email.
              </p>
              <a href="${SITE_URL}/track-order" style="display:inline-block;background-color:#1a1a1a;color:#ffffff;text-decoration:none;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;padding:14px 32px;">
                Track your order
              </a>
            </td>
          </tr>

          <tr>
            <td style="padding:30px 40px;text-align:center;border-top:1px solid #f0ece4;background-color:#faf9f7;">
              <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.15em;color:#1a1a1a;">
                W E L L S &nbsp; D I A M O N D S
              </p>
              <p style="margin:0 0 12px;font-size:11px;color:#6b6360;">
                <a href="${SITE_URL}" style="color:#6b6360;text-decoration:none;">${SITE_URL.replace(/^https?:\/\//, "")}</a>
                ${STORE_EMAIL ? ` &middot; <a href="mailto:${STORE_EMAIL}" style="color:#6b6360;text-decoration:none;">${STORE_EMAIL}</a>` : ""}
              </p>
              <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.15em;text-transform:uppercase;">
                <a href="${INSTAGRAM_URL}" style="color:#b8976b;text-decoration:none;">Instagram</a>
                &nbsp;&middot;&nbsp;
                <a href="${TIKTOK_URL}" style="color:#b8976b;text-decoration:none;">TikTok</a>
              </p>
              <p style="margin:0;font-size:10px;color:#a09890;">
                &copy; ${new Date().getFullYear()} ${SITE_NAME}. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `${SITE_NAME} — Order confirmed`,
    "",
    greeting,
    `We've received your order and are preparing to make your piece. Order number ${number}, placed ${date}.`,
    "",
    "Your order",
    ...order.items.map((i) => `  ${i.name}${i.quantity > 1 ? ` × ${i.quantity}` : ""}  ${money(i.amountTotal, cur)}`),
    `  Subtotal  ${money(order.amountSubtotal, cur)}`,
    order.amountDiscount > 0 ? `  Discount  −${money(order.amountDiscount, cur)}` : null,
    `  Shipping  ${order.amountShipping === 0 ? "Free" : money(order.amountShipping, cur)}`,
    order.amountTax > 0 ? `  Tax  ${money(order.amountTax, cur)}` : null,
    `  Total paid  ${money(order.amountTotal, cur)}`,
    "",
    ...(address.length ? ["Shipping to", ...address.map((l) => `  ${l}`), ""] : []),
    "What happens next",
    ...steps.map(([t, d], i) => `  ${i + 1}. ${t} — ${d}`),
    "",
    SALE_POLICY.noReturns,
    `Questions? Just reply to this email. Track your order: ${SITE_URL}/track-order`,
    `Instagram: ${INSTAGRAM_URL} · TikTok: ${TIKTOK_URL}`,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  return { subject: `Your ${SITE_NAME} order ${number} is confirmed`, html, text };
}
