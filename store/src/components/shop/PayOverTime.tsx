"use client";

import { useEffect, useRef } from "react";
import { loadStripe, type Stripe, type StripePaymentMethodMessagingElement } from "@stripe/stripe-js";
import type { CatalogItem } from "@/data/catalog";
import { salePrice } from "@/data/promo";
import { useShownPrice } from "./ProductPrice";

// "Pay in 4 interest-free payments of $… / as low as $…/mo" under the product page price, from
// Stripe's Payment Method Messaging Element. Stripe works out which of Affirm, Klarna and Afterpay
// to offer for the amount (each has its own minimum and maximum), writes their required wording and
// opens their "Learn more" window, so nothing here makes a lending claim of its own. The amount is
// the sale price for the current choices, so the line follows the price as the customer picks options.
//
// The publishable key is public by design (it only identifies the Stripe account to the browser);
// NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY overrides it, e.g. for a test account.
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_live_51UmWKuGTaT09XkoK63uXFRQFBHe5eD9iHvDCMPthMeUhYB6DZ16qgdoqpN3Al9ByIPhjtmKcPeeq8DmlV1Jo0Vnt00KFkhbA3b";

let stripePromise: Promise<Stripe | null> | null = null;
const getStripe = () => (stripePromise ??= loadStripe(PUBLISHABLE_KEY));

export default function PayOverTime({ item, className = "" }: { item: CatalogItem; className?: string }) {
  const shown = useShownPrice(item);
  const cents = shown ? salePrice(shown.usd, shown.percentOff) * 100 : 0;
  const box = useRef<HTMLDivElement>(null);
  const element = useRef<StripePaymentMethodMessagingElement | null>(null);
  const latest = useRef(cents);

  useEffect(() => {
    latest.current = cents;
    if (!cents) return;
    if (element.current) {
      element.current.update({ amount: cents });
      return;
    }
    let cancelled = false;
    getStripe()
      .then((stripe) => {
        if (cancelled || !stripe || !box.current || element.current) return;
        element.current = stripe.elements().create("paymentMethodMessaging", {
          amount: latest.current,
          currency: "USD",
          countryCode: "US",
          paymentMethodTypes: ["affirm", "klarna", "afterpay_clearpay"],
          logoColor: "black",
        });
        element.current.mount(box.current);
      })
      .catch(() => {}); // Stripe.js blocked or offline: the line is simply left out.
    return () => {
      cancelled = true;
    };
  }, [cents]);

  useEffect(
    () => () => {
      element.current?.destroy();
      element.current = null;
    },
    []
  );

  return <div ref={box} className={cents ? className : "hidden"} />;
}
