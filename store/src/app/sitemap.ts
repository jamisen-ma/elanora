import type { MetadataRoute } from "next";
import { catalog, productHref } from "@/data/catalog";
import { GUIDES, GUIDES_HREF, guideHref } from "@/data/guides";
import { SERIES } from "@/data/series";
import { absoluteUrl } from "@/lib/site";

// sitemap.xml: the pages search engines should index — home, the jewelry categories and
// collections, every catalogue product page, the buying guides and the information pages.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" | "yearly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });

  const categories = ["/necklaces", "/rings", "/earrings", "/bracelets", "/shop", "/moissanite", "/engagement", "/bands", "/stacks", "/engraving"];
  // Not listed: /in-color, /new-arrivals, /made-yours, /collections, /archive and /product redirect
  // to /shop for now (next.config.ts), and a sitemap should only list pages that load.
  const collections = ["/wings-of-light", "/series", "/custom", "/engagement/design", "/the-edit"];
  const info = ["/about", "/faq", "/size-guide", "/care-instructions", "/shipping-returns", "/wells-care"];
  const series = SERIES.map((s) => s.href).filter((h) => h.startsWith("/series/"));

  return [
    page("/", 1, "daily"),
    ...categories.map((p) => page(p, 0.9, "weekly")),
    ...[...collections, ...series].map((p) => page(p, 0.8, "weekly")),
    ...catalog.map((item) => page(productHref(item), 0.7, "weekly")),
    page(GUIDES_HREF, 0.6, "monthly"),
    ...GUIDES.map((g) => ({ ...page(guideHref(g), 0.6, "monthly"), lastModified: g.updated })),
    ...info.map((p) => page(p, 0.4, "monthly")),
    ...["/privacy", "/terms"].map((p) => page(p, 0.1, "yearly")),
  ];
}
