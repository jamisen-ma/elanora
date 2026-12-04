import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// robots.txt: let search engines crawl the shop, keep them out of the admin area, the API,
// checkout and order tracking, and point them to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/checkout", "/track-order"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
