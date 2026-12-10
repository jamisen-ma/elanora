import Stripe from "stripe";
import { NextResponse } from "next/server";
import { ensureSchema, getSql } from "@/lib/db";
import { recordOrder, recordRefund, type OrderRecord } from "@/lib/orders";
import { getAllProducts } from "@/data/products";
import { orderConfirmationEmail, type OrderCustomer } from "@/lib/orderEmail";
import { isMailConfigured, sendMail, STORE_EMAIL } from "@/lib/mail";

// Stripe calls this when an order is paid or refunded (set up in Stripe → Developers → Webhooks,
// sending checkout.session.completed, checkout.session.async_payment_succeeded and
// charge.refunded to https://elanorajewelry.com/api/stripe/webhook). Every request is checked
// against STRIPE_WEBHOOK_SECRET, so nobody else can post fake orders.
//
// A newly paid order is saved, then the customer gets an order confirmation email (with a copy to
// the store inbox). The email is sent only the first time an order is seen, so Stripe retrying
// the event never sends it twice.

const str = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : null);

// Bag line id -> product slug ("<slug>|…" for catalogue pieces, a plain id for older products).
function slugFor(lineId: string | null) {
  if (!lineId) return null;
  if (lineId.includes("|")) return lineId.split("|")[0];
  return getAllProducts().find((p) => p.id === lineId)?.slug ?? null;
}

async function toOrder(stripe: Stripe, session: Stripe.Checkout.Session, at: number): Promise<OrderRecord> {
  const items = await stripe.checkout.sessions.listLineItems(session.id, {
    limit: 100,
    expand: ["data.price.product"],
  });
  const address =
    session.collected_information?.shipping_details?.address ?? session.customer_details?.address ?? null;
  const meta = session.metadata ?? {};
  return {
    sessionId: session.id,
    ts: new Date(at * 1000),
    livemode: session.livemode,
    currency: session.currency ?? "usd",
    amountTotal: session.amount_total ?? 0,
    amountSubtotal: session.amount_subtotal ?? 0,
    amountShipping: session.total_details?.amount_shipping ?? 0,
    amountDiscount: session.total_details?.amount_discount ?? 0,
    amountTax: session.total_details?.amount_tax ?? 0,
    paymentIntent:
      typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null,
    country: str(address?.country),
    region: str(address?.state),
    city: str(address?.city),
    source: str(meta.source),
    utmCampaign: str(meta.utm_campaign),
    utmMedium: str(meta.utm_medium),
    visitorId: str(meta.visitor_id),
    items: items.data.map((li) => {
      const product = li.price?.product;
      const lineId = product && typeof product === "object" && !("deleted" in product && product.deleted)
        ? str((product as Stripe.Product).metadata?.line_id)
        : null;
      return {
        lineId,
        slug: slugFor(lineId),
        name: li.description ?? "Item",
        quantity: li.quantity ?? 1,
        unitAmount: li.price?.unit_amount ?? 0,
        amountTotal: li.amount_total,
      };
    }),
  };
}

// The buyer's email, name and shipping address from the Checkout session.
function customerOf(session: Stripe.Checkout.Session): OrderCustomer | null {
  const email = str(session.customer_details?.email) ?? str(session.customer_email);
  if (!email) return null;
  const shipping = session.collected_information?.shipping_details ?? null;
  const a = shipping?.address ?? null;
  return {
    email,
    name: str(session.customer_details?.name) ?? str(shipping?.name),
    shipping: a
      ? {
          name: str(shipping?.name),
          line1: str(a.line1),
          line2: str(a.line2),
          city: str(a.city),
          state: str(a.state),
          postalCode: str(a.postal_code),
          country: str(a.country),
        }
      : null,
  };
}

// Emails the order confirmation. Problems are logged and never fail the webhook: the order is
// already saved, and a retry would not send the email anyway (the order is no longer new).
async function sendConfirmation(order: OrderRecord, session: Stripe.Checkout.Session) {
  if (!isMailConfigured()) {
    console.log(`Stripe webhook: GMAIL_APP_PASSWORD not set — no confirmation email for ${order.sessionId}`);
    return;
  }
  const customer = customerOf(session);
  if (!customer) {
    console.error(`Stripe webhook: no customer email on session ${order.sessionId}`);
    return;
  }
  try {
    const mail = orderConfirmationEmail(order, customer);
    await sendMail({ to: customer.email, bcc: STORE_EMAIL || undefined, replyTo: STORE_EMAIL || undefined, ...mail });
  } catch (err) {
    console.error(`Stripe webhook: confirmation email failed for ${order.sessionId}:`, err);
  }
}

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!secret || !key) {
    console.error("Stripe webhook: STRIPE_WEBHOOK_SECRET or STRIPE_SECRET_KEY is missing.");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const stripe = new Stripe(key);
  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, request.headers.get("stripe-signature") ?? "", secret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const handled = ["checkout.session.completed", "checkout.session.async_payment_succeeded", "charge.refunded"];
  if (!handled.includes(event.type)) return NextResponse.json({ received: true, ignored: event.type });

  const sql = getSql();
  if (!sql) {
    console.error("Stripe webhook: no database connected.");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }
  const run = (text: string, values: unknown[]) => sql.query(text, values) as Promise<Record<string, unknown>[]>;

  try {
    await ensureSchema();
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object;
        // Bank transfers and some pay-later methods complete first and are paid later
        // (async_payment_succeeded): only count the order once the money is in.
        if (session.payment_status === "unpaid") break;
        const order = await toOrder(stripe, session, event.created);
        const isNew = await recordOrder(run, order);
        if (isNew) await sendConfirmation(order, session);
        break;
      }
      case "charge.refunded": {
        const charge = event.data.object;
        const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
        if (pi) await recordRefund(run, pi, charge.amount_refunded);
        break;
      }
    }
    return NextResponse.json({ received: true });
  } catch (err) {
    // A 500 makes Stripe try again later, so a brief database hiccup doesn't lose an order.
    console.error("Stripe webhook error:", err);
    return NextResponse.json({ error: "Could not save" }, { status: 500 });
  }
}
