// The site's public address, used for canonical URLs, the sitemap, robots.txt and structured data.
// NEXT_PUBLIC_SITE_URL wins when it is set to a real address; otherwise Vercel's production
// domain (it follows a custom domain once one is added); otherwise the current Vercel address.
const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  fromEnv && !fromEnv.includes("localhost")
    ? fromEnv
    : vercelProd
      ? `https://${vercelProd}`
      : "https://elanora-beta.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Wells Diamonds";

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
