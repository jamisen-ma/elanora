import Stripe from "stripe";
import { PixelPurchase, type PixelOrder } from "@/components/PixelEvents";
import CheckoutClient from "./CheckoutClient";

// The paid order behind a Stripe return link, for the Meta Pixel's Purchase event. Asked from Stripe,
// so opening /checkout?success=true by hand never counts as a sale. Null if anything is off: the
// thank-you page shows either way.
async function paidOrder(sessionId: string): Promise<PixelOrder | null> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !sessionId.startsWith("cs_")) return null;
  try {
    const stripe = new Stripe(key, { timeout: 5000, maxNetworkRetries: 0 });
    const session = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["line_items.data.price.product"] });
    if (!session.livemode || session.payment_status !== "paid") return null;
    const slugs = (session.line_items?.data ?? []).flatMap((li) => {
      const product = li.price?.product;
      const lineId = product && typeof product === "object" && "metadata" in product ? product.metadata?.line_id : undefined;
      // "<slug>|…" for a piece; Wells Care+ lines ("care+|…") are not products.
      return lineId && !lineId.startsWith("care+|") ? [lineId.split("|")[0]] : [];
    });
    return { id: session.id, value: (session.amount_total ?? 0) / 100, slugs: [...new Set(slugs)] };
  } catch (err) {
    console.error("Checkout: could not read the paid session:", err);
    return null;
  }
}

// Stripe returns the customer here with ?success=true or ?canceled=true.
export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const status = params.success ? "success" : params.canceled ? "canceled" : null;
  const order = status === "success" && typeof params.session_id === "string" ? await paidOrder(params.session_id) : null;
  return (
    <>
      {order && <PixelPurchase order={order} />}
      <CheckoutClient status={status} />
    </>
  );
}
