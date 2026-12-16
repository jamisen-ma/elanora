import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// robots.txt: let search engines crawl the shop, keep them out of the admin area, the API,
// checkout and order tracking, and point them to the sitemap.
// AI assistants' crawlers are named on their own so they are welcome to read the shop and
// recommend it: ChatGPT (GPTBot, OAI-SearchBot, ChatGPT-User), Claude (ClaudeBot, Claude-SearchBot,
// Claude-User), Perplexity, Gemini (Google-Extended), Meta AI (meta-externalagent), Apple
// Intelligence (Applebot-Extended), Amazon (Amazonbot) and Copilot (Bingbot, under "*").
const PRIVATE = ["/admin", "/api/", "/checkout", "/track-order"];

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "meta-externalagent",
  "Applebot-Extended",
  "Amazonbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
