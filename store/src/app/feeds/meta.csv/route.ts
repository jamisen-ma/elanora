import { metaFeedCsv } from "@/lib/metaFeed";

// /feeds/meta.csv: the product feed Meta fetches on a schedule for catalog ads. Built from the
// catalogue at build time, so prices and products follow the site.

export const dynamic = "force-static";

export function GET() {
  return new Response(metaFeedCsv(), { headers: { "Content-Type": "text/csv; charset=utf-8", "X-Robots-Tag": "noindex" } });
}
