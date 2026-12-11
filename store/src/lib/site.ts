// The site's public address, used for canonical URLs, the sitemap, robots.txt and structured data.
// www.wellsdiamond.com redirects here, so this is the one address search engines should index.
export const SITE_URL = "https://wellsdiamond.com";

export const SITE_NAME = "Wells Diamonds";

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const INSTAGRAM_URL = "https://www.instagram.com/elanorajewelry_2024/";
export const TIKTOK_URL = "https://www.tiktok.com/@wellsdiamond";
