import { promises as fs } from "fs";
import path from "path";
import { ensureSchema, getSql } from "@/lib/db";

// Customer reviews and star ratings, one set per piece (catalog slug).
// Every new review is saved as "pending" and only shows on the site once it is approved
// in /admin/reviews. Stored in Postgres (the `reviews` table, src/lib/db.ts); on your own
// computer without a database they go to data/reviews.json instead.

export type ReviewStatus = "pending" | "approved" | "hidden";
export const REVIEW_STATUSES: ReviewStatus[] = ["pending", "approved", "hidden"];

export interface Review {
  id: string;
  ts: string; // ISO time
  slug: string;
  rating: number; // 1–5
  name: string;
  title: string | null;
  body: string;
  email: string | null; // private: shown to the admin only
  status: ReviewStatus;
  visitorId: string | null;
}

// What visitors see: no email, no status, no visitor id.
export type PublicReview = Pick<Review, "id" | "ts" | "rating" | "name" | "title" | "body">;

export interface ReviewSummary {
  count: number;
  average: number; // 0 when there are none
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
}

export const LIMITS = { name: 60, title: 100, body: 2000, email: 200, minBody: 10, perVisitorPerDay: 5 };

export const toPublic = (r: Review): PublicReview => ({
  id: r.id,
  ts: r.ts,
  rating: r.rating,
  name: r.name,
  title: r.title,
  body: r.body,
});

export function summarize(reviews: Pick<Review, "rating">[]): ReviewSummary {
  const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as ReviewSummary["breakdown"];
  let total = 0;
  for (const r of reviews) {
    breakdown[r.rating as 1 | 2 | 3 | 4 | 5]++;
    total += r.rating;
  }
  return { count: reviews.length, average: reviews.length ? total / reviews.length : 0, breakdown };
}

// ---- Local file (development without DATABASE_URL) ----

const FILE = path.join(process.cwd(), "data", "reviews.json");
const localFileMode = () => !getSql() && process.env.NODE_ENV === "development";

async function readFile(): Promise<Review[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf-8")) as Review[];
  } catch {
    return [];
  }
}
async function writeFile(reviews: Review[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(reviews, null, 2));
}

// ---- Postgres ----

type Row = Record<string, unknown>;
const fromRow = (r: Row): Review => ({
  id: String(r.id),
  ts: new Date(r.ts as string).toISOString(),
  slug: r.slug as string,
  rating: Number(r.rating),
  name: r.name as string,
  title: (r.title as string | null) ?? null,
  body: r.body as string,
  email: (r.email as string | null) ?? null,
  status: r.status as ReviewStatus,
  visitorId: (r.visitor_id as string | null) ?? null,
});

async function db() {
  const sql = getSql();
  if (!sql) return null;
  await ensureSchema();
  return sql;
}

export class ReviewsUnavailableError extends Error {}

// ---- Public API ----

export async function approvedReviews(slug: string): Promise<Review[]> {
  if (localFileMode()) {
    return (await readFile())
      .filter((r) => r.slug === slug && r.status === "approved")
      .sort((a, b) => b.ts.localeCompare(a.ts));
  }
  const sql = await db();
  if (!sql) return [];
  const rows = await sql`SELECT * FROM reviews WHERE slug = ${slug} AND status = 'approved' ORDER BY ts DESC LIMIT 500`;
  return rows.map(fromRow);
}

// How many reviews this visitor (daily IP hash) has sent today: a simple brake on spam.
export async function submissionsToday(visitorId: string): Promise<number> {
  const since = Date.now() - 24 * 60 * 60 * 1000;
  if (localFileMode()) {
    return (await readFile()).filter((r) => r.visitorId === visitorId && Date.parse(r.ts) > since).length;
  }
  const sql = await db();
  if (!sql) return 0;
  const rows = await sql`SELECT count(*)::int AS n FROM reviews WHERE visitor_id = ${visitorId} AND ts > now() - interval '1 day'`;
  return Number(rows[0]?.n ?? 0);
}

export async function createReview(input: Omit<Review, "id" | "ts" | "status">): Promise<Review> {
  if (localFileMode()) {
    const all = await readFile();
    const review: Review = {
      ...input,
      id: String(Math.max(0, ...all.map((r) => Number(r.id) || 0)) + 1),
      ts: new Date().toISOString(),
      status: "pending",
    };
    all.push(review);
    await writeFile(all);
    return review;
  }
  const sql = await db();
  if (!sql) throw new ReviewsUnavailableError("No database connected");
  const rows = await sql`
    INSERT INTO reviews (slug, rating, name, title, body, email, visitor_id)
    VALUES (${input.slug}, ${input.rating}, ${input.name}, ${input.title}, ${input.body}, ${input.email}, ${input.visitorId})
    RETURNING *`;
  return fromRow(rows[0]);
}

// ---- Admin ----

export async function allReviews(): Promise<Review[]> {
  if (localFileMode()) return (await readFile()).sort((a, b) => b.ts.localeCompare(a.ts));
  const sql = await db();
  if (!sql) throw new ReviewsUnavailableError("No database connected");
  const rows = await sql`SELECT * FROM reviews ORDER BY ts DESC LIMIT 2000`;
  return rows.map(fromRow);
}

export async function setReviewStatus(id: string, status: ReviewStatus): Promise<boolean> {
  if (localFileMode()) {
    const all = await readFile();
    const r = all.find((x) => x.id === id);
    if (!r) return false;
    r.status = status;
    await writeFile(all);
    return true;
  }
  const sql = await db();
  if (!sql) throw new ReviewsUnavailableError("No database connected");
  const rows = await sql`UPDATE reviews SET status = ${status} WHERE id = ${Number(id)} RETURNING id`;
  return rows.length > 0;
}

// Correct the reviewer's name, email or date (no `ts` = keep the date). The rating and words stay as the customer sent them.
export async function setReviewer(id: string, name: string, email: string | null, ts: string | null): Promise<boolean> {
  if (localFileMode()) {
    const all = await readFile();
    const r = all.find((x) => x.id === id);
    if (!r) return false;
    r.name = name;
    r.email = email;
    if (ts) r.ts = ts;
    await writeFile(all);
    return true;
  }
  const sql = await db();
  if (!sql) throw new ReviewsUnavailableError("No database connected");
  const rows = await sql`UPDATE reviews SET name = ${name}, email = ${email}, ts = COALESCE(${ts}::timestamptz, ts) WHERE id = ${Number(id)} RETURNING id`;
  return rows.length > 0;
}

export async function deleteReview(id: string): Promise<boolean> {
  if (localFileMode()) {
    const all = await readFile();
    const rest = all.filter((x) => x.id !== id);
    if (rest.length === all.length) return false;
    await writeFile(rest);
    return true;
  }
  const sql = await db();
  if (!sql) throw new ReviewsUnavailableError("No database connected");
  const rows = await sql`DELETE FROM reviews WHERE id = ${Number(id)} RETURNING id`;
  return rows.length > 0;
}
