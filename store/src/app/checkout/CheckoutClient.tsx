"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import { useEffect, useState } from "react";
import { trackEvent } from "@/components/Analytics";
import SaleDiscountLine from "@/components/SaleDiscountLine";
import { linePriceCents } from "@/data/setPricing";
import CareLine from "@/components/CareLine";
import { careLineId, isCareLine } from "@/data/wellsCare";
import { STANDARD_SHIPPING_USD } from "@/lib/site";

// How this visitor found the shop (saved by the tracker), sent along so orders can be credited
// to Instagram, Google, a campaign link, etc.
function attribution() {
  try {
    const utm = JSON.parse(sessionStorage.getItem("elanora_utm") || "{}");
    return { ...utm, referrer: sessionStorage.getItem("elanora_referrer") || undefined };
  } catch {
    return {};
  }
}

const MEMBER_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function CheckoutClient({ status }: { status: "success" | "canceled" | null }) {
  const { items, ready, subtotal, discount, total, removeItem, updateQuantity, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // Membership: joining with an email gives free shipping. The email is added to the mailing
  // list and passed to Stripe so the receipt goes to the same address.
  const [memberEmail, setMemberEmail] = useState("");
  const isMember = MEMBER_EMAIL.test(memberEmail.trim());
  // Every line at its list price, or its set price (the server prices the order the same way).
  const lineIds = items.map((i) => i.product.id);
  const linePrice = (p: { price: number; id: string }) => linePriceCents(p.id, p.price, lineIds);
  // Jewelry lines only: a Wells Care+ line is shown under the piece it protects (CareLine).
  const pieces = items.filter((i) => !isCareLine(i.product.id));
  // The Care+ line protecting a piece, for its total under the piece's price.
  const careFor = (id: string) => items.find((i) => i.product.id === careLineId(id));
  // Flat shipping, free for members: the same amount the checkout route has Stripe charge.
  const shipping = isMember ? 0 : Math.round(STANDARD_SHIPPING_USD * 100);
  // After a paid order Stripe sends the customer back with ?success=true: empty the bag, once the
  // saved one has loaded (it would otherwise come straight back).
  useEffect(() => {
    if (status === "success" && ready) clearCart();
  }, [status, ready, clearCart]);

  const handleCheckout = async () => {
    setLoading(true);
    setError("");
    trackEvent("checkout_started", {
      items: items.reduce((n, i) => n + i.quantity, 0),
      value: total / 100,
    });

    try {
      if (isMember) {
        // Join the mailing list (welcome email); checkout goes ahead even if this fails.
        await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: memberEmail.trim() }),
        }).catch(() => {});
      }
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            id: item.product.id,
            quantity: item.quantity,
          })),
          attribution: attribution(),
          memberEmail: isMember ? memberEmail.trim() : null,
        }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Unable to connect to payment server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "success") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-light mb-3">Thank you for your order</h1>
        <p className="text-warm-gray text-sm mb-4">
          Your payment went through. A confirmation email will be sent to you within 24 hours, and we&apos;ll be in touch when your piece ships.
        </p>
        <p className="text-warm-gray text-sm mb-6">
          Didn&apos;t get it within 24 hours? Contact us at{" "}
          <a href="mailto:wellsdiamond2025@gmail.com" className="text-foreground underline underline-offset-2 hover:text-gold">
            wellsdiamond2025@gmail.com
          </a>
          .
        </p>
        <Link
          href="/shop"
          className="inline-block bg-foreground text-white text-sm tracking-[0.2em] uppercase px-8 py-3 rounded-sm hover:bg-gold transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24" className="mx-auto text-cream-dark mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        <h1 className="text-2xl font-light mb-3">Your bag is empty</h1>
        <p className="text-warm-gray text-sm mb-6">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-foreground text-white text-sm tracking-[0.2em] uppercase px-8 py-3 rounded-sm hover:bg-gold transition-colors"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <h1 className="text-2xl sm:text-3xl font-light mb-10 text-center">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Cart items */}
        <div className="lg:col-span-3">
          <h2 className="text-xs tracking-[0.2em] uppercase text-warm-gray mb-4">
            Order Summary
          </h2>
          <ul className="divide-y divide-cream-dark">
            {pieces.map((item) => (
              <li key={item.product.id} className="flex gap-4 py-5">
                <Link
                  href={`/shop/${item.product.slug}`}
                  className="relative w-24 h-24 flex-shrink-0 bg-cream rounded-sm overflow-hidden"
                >
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/shop/${item.product.slug}`}
                    className="text-sm font-medium hover:text-gold transition-colors"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-warm-gray mt-1">
                    {linePrice(item.product) < item.product.price && <s className="mr-2 opacity-60">{formatPrice(item.product.price)}</s>}
                    {formatPrice(linePrice(item.product))}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-cream-dark rounded-sm">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="px-2.5 py-1.5 text-xs text-warm-gray hover:text-foreground disabled:opacity-30"
                      >
                        &minus;
                      </button>
                      <span className="px-3 py-1.5 text-xs min-w-[28px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 text-xs text-warm-gray hover:text-foreground"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-xs text-warm-gray-light hover:text-red-500 transition-colors underline"
                    >
                      Remove
                    </button>
                  </div>
                  <CareLine productId={item.product.id} priceCents={item.product.price} quantity={item.quantity} />
                </div>
                <p className="text-sm font-medium hidden sm:block whitespace-nowrap text-right">
                  {formatPrice(linePrice(item.product) * item.quantity)}
                  {careFor(item.product.id) && (
                    <span className="mt-1 block text-xs font-normal text-warm-gray">
                      + {formatPrice(careFor(item.product.id)!.product.price * careFor(item.product.id)!.quantity)} Care+
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Order total & checkout */}
        <div className="lg:col-span-2">
          <div className="bg-cream rounded-sm p-6 sticky top-24">
            <h2 className="text-xs tracking-[0.2em] uppercase text-warm-gray mb-4">
              Total
            </h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <SaleDiscountLine />
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Shipping</span>
                <span className="text-warm-gray-light">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="pt-2">
                <label htmlFor="member-email" className="text-[13px] text-warm-gray">
                  Join Wells Diamonds with your email for <span className="text-foreground">free US shipping</span>
                </label>
                <input
                  id="member-email"
                  type="email"
                  autoComplete="email"
                  value={memberEmail}
                  onChange={(e) => setMemberEmail(e.target.value)}
                  placeholder="Your email address"
                  className="mt-1.5 h-10 w-full rounded-sm border border-cream-dark bg-white px-3 text-sm placeholder:text-warm-gray-light focus:border-foreground focus:outline-none"
                />
                {isMember && <p className="mt-1.5 text-[12px] text-warm-gray">You&apos;re in — shipping is free.</p>}
              </div>
            </div>
            <div className="border-t border-cream-dark pt-4 mb-6">
              <div className="flex justify-between font-medium">
                <span>{discount > 0 ? "Total after discount" : "Total"}</span>
                <span>{formatPrice(total + shipping)}</span>
              </div>
            </div>

            {status === "canceled" && !error && (
              <p className="text-sm text-warm-gray mb-4">Checkout was canceled — your bag is saved.</p>
            )}

            {error && (
              <p className="text-sm text-red-600 mb-4">{error}</p>
            )}

            {/* Stripe's own blue (#635BFF), so the button reads as the familiar "pay with Stripe". */}
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#635BFF] py-3.5 text-[15px] font-medium text-white shadow-sm transition-colors hover:bg-[#5851E6] active:bg-[#4F47D6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#635BFF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}
            >
              {loading ? (
                "Redirecting to Stripe…"
              ) : (
                <>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  <span>Pay with</span>
                  <StripeWordmark className="h-[22px] w-auto -mb-px" />
                  <span className="sr-only">Stripe</span>
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[13px] text-warm-gray-light">
              Secure checkout by Stripe. Cards, Apple Pay and Google Pay accepted.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Stripe wordmark (from Stripe's press kit), drawn in the current text colour.
function StripeWordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 25" className={className} fill="currentColor" aria-hidden="true">
      <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.12.87V5.57h3.76l.08 1.02a4.7 4.7 0 0 1 3.23-1.29c2.9 0 5.62 2.6 5.62 7.4 0 5.23-2.7 7.6-5.65 7.6zM40 9.95c-.95 0-1.54.34-1.97.81l.02 6.12c.4.44.98.78 1.95.78 1.52 0 2.54-1.65 2.54-3.87 0-2.15-1.04-3.84-2.54-3.84zM28.24 5.57h4.13v14.44h-4.13V5.57zm0-4.7L32.37 0v3.36l-4.13.88V.88zm-4.32 9.35v9.79H19.8V5.57h3.7l.12 1.22c1-1.77 3.07-1.41 3.62-1.22v3.79c-.52-.17-2.29-.43-3.32.86zm-8.55 4.72c0 2.43 2.6 1.68 3.12 1.46v3.36c-.55.3-1.54.54-2.89.54a4.15 4.15 0 0 1-4.27-4.24l.01-13.17 4.02-.86v3.54h3.14V9.1h-3.13v5.85zm-4.91.7c0 2.97-2.31 4.66-5.73 4.66a11.2 11.2 0 0 1-4.46-.93v-3.93c1.38.75 3.1 1.31 4.46 1.31.92 0 1.53-.24 1.53-1C6.26 13.77 0 14.51 0 9.95 0 7.04 2.28 5.3 5.62 5.3c1.36 0 2.72.2 4.09.75v3.88a9.23 9.23 0 0 0-4.1-1.06c-.86 0-1.44.25-1.44.9 0 1.85 6.29.97 6.29 5.88z" />
    </svg>
  );
}
