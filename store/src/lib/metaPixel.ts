import { META_PIXEL_ID, SITE_URL } from "@/lib/site";

// Meta Pixel: tells Meta which ads lead to product views, bags and orders (Events Manager →
// "Wells Diamond Pixel"). Events carry only product slugs, names and amounts, never a customer's
// name, email or anything typed into a form.

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

// Not tracked: the admin dashboard, browsers sending Global Privacy Control, and visitors in Europe
// and the UK, where tracking cookies need consent first and the site has no consent banner. The
// time zone stands in for the location, so pages can stay static.
function allowed(): boolean {
  if (typeof window === "undefined" || window.location.pathname.startsWith("/admin")) return false;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return false;
  return !/^(Europe|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe))/.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? "");
}

function getFbq(): Fbq {
  if (window.fbq) return window.fbq;
  // Meta's standard base code: calls wait in `queue` until fbevents.js has loaded.
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  fbq.disablePushState = true; // page changes are sent by the tracker (components/Analytics.tsx)
  window.fbq = window._fbq = fbq;
  // No automatic capture of button clicks and page contents: only the events sent from this file.
  fbq("set", "autoConfig", false, META_PIXEL_ID);
  fbq("init", META_PIXEL_ID);
  // Only the live site reports to Meta. Elsewhere (localhost, previews) events stay in `fbq.queue`.
  if (window.location.hostname === new URL(SITE_URL).hostname) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }
  return fbq;
}

export function pixelEvent(name: string, params?: Record<string, unknown>, eventID?: string) {
  try {
    if (!allowed()) return;
    getFbq()("track", name, params ?? {}, ...(eventID ? [{ eventID }] : []));
  } catch {
    // Ad tracking must never break the shop.
  }
}

/** Parameters shared by the shopping events. `value` is in dollars. */
export const pixelProducts = (slugs: string[], value?: number) => ({
  content_type: "product",
  content_ids: slugs,
  currency: "USD",
  ...(value === undefined ? {} : { value }),
});

// The shop's own events (trackEvent in components/Analytics.tsx) that Meta has a standard event for.
export function pixelFromShopEvent(name: string, data: Record<string, string | number | boolean> = {}) {
  const value = typeof data.value === "number" ? data.value : undefined;
  switch (name) {
    case "add_to_bag":
      return pixelEvent("AddToCart", pixelProducts([String(data.product).replace(/^stack:/, "")], value));
    case "checkout_started":
      return pixelEvent("InitiateCheckout", { currency: "USD", value, num_items: data.items });
    case "custom_request":
    case "ring_quote_request":
    case "edit_quote_request":
      return pixelEvent("Lead");
    case "waitlist_signup":
      return pixelEvent("CompleteRegistration");
  }
}
