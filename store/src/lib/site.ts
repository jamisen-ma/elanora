// The site's public address, used for canonical URLs, the sitemap, robots.txt and structured data.
// www.wellsdiamond.com redirects here, so this is the one address search engines should index.
export const SITE_URL = "https://wellsdiamond.com";

export const SITE_NAME = "Wells Diamonds";

export const SITE_TITLE = "Wells Diamonds | Lab-Grown Diamond Jewelry, Made to Order";
export const SITE_DESCRIPTION =
  "Lab-grown diamond necklaces, rings, earrings and tennis bracelets in 9K, 14K and 18K gold, made to order. " +
  "Pink, yellow and blue diamonds, angel wing pendants and custom fine jewelry.";

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

// Default image for link previews (social shares, messages, AI answers). Pages that set their own
// `openGraph` must list it too: a page's openGraph replaces the layout's, image included.
export const SHARE_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Wells Diamonds lab-grown diamond ring and tennis bracelet, worn with a champagne coupe",
};

export const CONTACT_EMAIL = "wellsdiamond2025@gmail.com";

// Countries checkout ships to (Stripe's allowed_countries in the checkout route) and the
// flat standard shipping rate in USD, free for members. Used in structured data for Google.
export const SHIP_COUNTRIES = ["US", "CA", "GB", "AU"];
export const STANDARD_SHIPPING_USD = 9.99;

export const INSTAGRAM_URL = "https://www.instagram.com/elanorajewelry_2024/";
// Meta (Facebook) Pixel "Wells Diamond Pixel", ad account 1132004762987575. Public: it is in every page's code.
export const META_PIXEL_ID = "2455679875187813";

export const TIKTOK_URL = "https://www.tiktok.com/@wellsdiamond";
