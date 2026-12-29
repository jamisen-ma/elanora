import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { catalog } from "@/data/catalog";
import { ADMIN_COOKIE, adminConfigured, isValidSession } from "@/lib/adminAuth";
import {
  LIMITS,
  REVIEW_STATUSES,
  ReviewsUnavailableError,
  allReviews,
  deleteReview,
  setReviewStatus,
  setReviewer,
  type ReviewStatus,
} from "@/lib/reviews";

// Review moderation for /admin/reviews (signed-in only).
// GET    → every review, newest first, with the piece's name
// PATCH  { id, status: "pending" | "approved" | "hidden" } or { id, name, email, ts? } (email may be blank; ts is an ISO time)
// DELETE { id }

async function signedIn() {
  // Same rule as src/proxy.ts: open on your own computer when no admin password is set.
  if (!adminConfigured() && process.env.NODE_ENV === "development") return true;
  return isValidSession((await cookies()).get(ADMIN_COOKIE)?.value);
}

const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
const unavailable = () =>
  NextResponse.json({ error: "No database connected. Create one in Vercel → Storage to save reviews." }, { status: 503 });

const names = new Map(catalog.map((i) => [i.slug, i.name]));

export async function GET() {
  if (!(await signedIn())) return unauthorized();
  try {
    const reviews = (await allReviews()).map((r) => ({ ...r, productName: names.get(r.slug) ?? r.slug }));
    return NextResponse.json({ reviews }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    if (err instanceof ReviewsUnavailableError) return unavailable();
    console.error("[ADMIN REVIEWS READ ERROR]", err);
    return NextResponse.json({ error: "Could not read reviews." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!(await signedIn())) return unauthorized();
  const data = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const { id, status } = data;
  const editing = typeof data.name === "string" && typeof data.email === "string";
  if (typeof id !== "string" || (!editing && !REVIEW_STATUSES.includes(status as ReviewStatus))) {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
  const name = editing ? (data.name as string).trim() : "";
  const email = editing ? (data.email as string).trim().toLowerCase() : "";
  const time = data.ts === undefined ? null : Date.parse(String(data.ts));
  if (editing) {
    if (time !== null && !(time >= Date.UTC(2000, 0, 1) && time <= Date.now())) {
      return NextResponse.json({ error: "Please enter a valid date that isn't in the future." }, { status: 400 });
    }
    if (!name || name.length > LIMITS.name) {
      return NextResponse.json({ error: `Please enter a name of up to ${LIMITS.name} characters.` }, { status: 400 });
    }
    if (email && (email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
  }
  try {
    const ok = editing ? await setReviewer(id, name, email || null, time === null ? null : new Date(time).toISOString()) : await setReviewStatus(id, status as ReviewStatus);
    return ok ? NextResponse.json({ success: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (err) {
    if (err instanceof ReviewsUnavailableError) return unavailable();
    console.error("[ADMIN REVIEWS UPDATE ERROR]", err);
    return NextResponse.json({ error: "Could not update the review." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!(await signedIn())) return unauthorized();
  const { id } = (await req.json().catch(() => ({}))) as { id?: unknown };
  if (typeof id !== "string") return NextResponse.json({ error: "Bad request" }, { status: 400 });
  try {
    const ok = await deleteReview(id);
    return ok ? NextResponse.json({ success: true }) : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (err) {
    if (err instanceof ReviewsUnavailableError) return unavailable();
    console.error("[ADMIN REVIEWS DELETE ERROR]", err);
    return NextResponse.json({ error: "Could not delete the review." }, { status: 500 });
  }
}
