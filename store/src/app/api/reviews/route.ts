import { NextResponse, after } from "next/server";
import { headers } from "next/headers";
import { getCatalogItem } from "@/data/catalog";
import { visitorIdFrom } from "@/lib/visitor";
import { isMailConfigured, sendMail, STORE_EMAIL } from "@/lib/mail";
import { absoluteUrl } from "@/lib/site";
import {
  LIMITS,
  ReviewsUnavailableError,
  approvedReviews,
  createReview,
  submissionsToday,
  summarize,
  toPublic,
} from "@/lib/reviews";

// Reviews for one piece.
// GET  /api/reviews?slug=<catalog slug> → { summary, reviews } (approved reviews only)
// POST /api/reviews { slug, rating, name, title, body, email, website? } → saved as pending until approved
//      in /admin/reviews. `website` is a hidden honeypot field: bots fill it, people never see it.

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/\s+\n/g, "\n").trim().slice(0, max) : "";

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug") ?? "";
  if (!getCatalogItem(slug)) return NextResponse.json({ error: "Unknown piece" }, { status: 404 });
  try {
    const reviews = await approvedReviews(slug);
    return NextResponse.json(
      { summary: summarize(reviews), reviews: reviews.map(toPublic) },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
    );
  } catch (err) {
    console.error("[REVIEWS READ ERROR]", err);
    return NextResponse.json({ summary: summarize([]), reviews: [] });
  }
}

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 8192) return NextResponse.json({ error: "Review is too long." }, { status: 413 });
    data = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }

  const slug = clean(data.slug, 200);
  const item = getCatalogItem(slug);
  if (!item) return NextResponse.json({ error: "Unknown piece" }, { status: 404 });

  // Honeypot: pretend it worked so bots don't learn anything.
  if (clean(data.website, 200)) return NextResponse.json({ success: true });

  const rating = Number(data.rating);
  const name = clean(data.name, LIMITS.name);
  const title = clean(data.title, LIMITS.title);
  const body = clean(data.body, LIMITS.body);
  const email = clean(data.email, LIMITS.email).toLowerCase();

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Please choose a star rating." }, { status: 400 });
  }
  if (!name) return NextResponse.json({ error: "Please add your name." }, { status: 400 });
  if (!title) return NextResponse.json({ error: "Please add a title." }, { status: 400 });
  if (body.length < LIMITS.minBody) {
    return NextResponse.json({ error: `Please write at least ${LIMITS.minBody} characters.` }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const visitorId = (await visitorIdFrom(await headers())) ?? null;

  try {
    if (visitorId && (await submissionsToday(visitorId)) >= LIMITS.perVisitorPerDay) {
      return NextResponse.json({ error: "Thanks — you've sent several reviews today. Please try again tomorrow." }, { status: 429 });
    }
    const review = await createReview({ slug, rating, name, title, body, email, visitorId });

    // Let the store know there's a review waiting for approval. The customer gets no email (user, 2026-12-29).
    // Sent with after(): the customer doesn't wait for it, and the server stays up until it's sent.
    if (isMailConfigured() && STORE_EMAIL) {
      const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
      const toStore = {
        to: STORE_EMAIL,
        subject: `New ${rating}★ review waiting: ${item.name}`,
        replyTo: email,
        html: `<p><strong>${"★".repeat(rating)}${"☆".repeat(5 - rating)}</strong> from ${esc(name)} (${esc(email)})</p>
<p><strong>${esc(title)}</strong></p><p style="white-space:pre-wrap">${esc(body)}</p>
<p>Piece: <a href="${absoluteUrl(`/shop/${slug}`)}">${esc(item.name)}</a></p>
<p><a href="${absoluteUrl("/admin/reviews")}">Approve or hide it in the dashboard</a></p>`,
      };
      after(() => sendMail(toStore).catch((err) => console.error("[REVIEW EMAIL ERROR]", err)));
    }

    return NextResponse.json({ success: true, id: review.id });
  } catch (err) {
    if (err instanceof ReviewsUnavailableError) {
      console.log(`[REVIEW — NO DATABASE] ${JSON.stringify({ slug, rating, name, title, body })}`);
      return NextResponse.json({ error: "Reviews aren't open yet. Please check back soon." }, { status: 503 });
    }
    console.error("[REVIEW SAVE ERROR]", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
