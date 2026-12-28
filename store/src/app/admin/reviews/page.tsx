"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Stars from "@/components/shop/Stars";
import type { Review, ReviewStatus } from "@/lib/reviews";

// Review moderation: new reviews arrive as "Waiting"; only approved ones show on the product pages.

type AdminReview = Review & { productName: string };
const FILTERS: { id: ReviewStatus | "all"; label: string }[] = [
  { id: "pending", label: "Waiting" },
  { id: "approved", label: "Approved" },
  { id: "hidden", label: "Hidden" },
  { id: "all", label: "All" },
];
const BADGE: Record<ReviewStatus, string> = {
  pending: "bg-amber-50 text-amber-800",
  approved: "bg-emerald-50 text-emerald-800",
  hidden: "bg-gray-100 text-gray-600",
};
const STATUS_LABEL: Record<ReviewStatus, string> = { pending: "Waiting", approved: "Approved", hidden: "Hidden" };

const when = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

export default function ReviewsAdminPage() {
  const [reviews, setReviews] = useState<AdminReview[] | null>(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<ReviewStatus | "all">("pending");
  const [busy, setBusy] = useState<string | null>(null);

  const [version, setVersion] = useState(0); // bump to reload
  const reload = () => setVersion((v) => v + 1);

  useEffect(() => {
    let live = true;
    fetch("/api/admin/reviews", { cache: "no-store" })
      .then(async (res) => ({ ok: res.ok, json: await res.json().catch(() => ({})) }))
      .then(({ ok, json }) => {
        if (!live) return;
        setError(ok ? "" : json.error || "Could not load reviews.");
        setReviews(ok ? json.reviews : []);
        setBusy(null);
      });
    return () => {
      live = false;
    };
  }, [version]);

  async function act(id: string, method: "PATCH" | "DELETE", status?: ReviewStatus) {
    if (method === "DELETE" && !confirm("Delete this review for good? This can't be undone.")) return;
    setBusy(id);
    const res = await fetch("/api/admin/reviews", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!res.ok) setError((await res.json().catch(() => ({}))).error || "Could not update the review.");
    reload();
  }

  const counts = { pending: 0, approved: 0, hidden: 0, all: reviews?.length ?? 0 };
  reviews?.forEach((r) => counts[r.status]++);
  const shown = (reviews ?? []).filter((r) => filter === "all" || r.status === filter);

  return (
    <div className="min-h-screen bg-[#f7f6f4] text-gray-900">
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-semibold">Reviews</h1>
            <p className="mt-1 text-sm text-gray-500">Approve a review to show it on its product page.</p>
          </div>
          <Link href="/admin" className="text-xs text-gray-500 hover:text-gray-900">
            &larr; Dashboard
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-4 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap rounded-lg bg-gray-100 p-0.5 text-xs sm:inline-flex">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1.5 transition-colors ${
                filter === f.id ? "bg-white font-medium shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {f.label} <span className="text-gray-400">{counts[f.id]}</span>
            </button>
          ))}
        </div>

        {error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        {reviews === null ? (
          <p className="text-sm text-gray-500">Loading…</p>
        ) : shown.length === 0 ? (
          <p className="rounded-lg border border-gray-200 bg-white px-5 py-10 text-center text-sm text-gray-500">
            {filter === "pending" ? "No reviews waiting for approval." : "No reviews here."}
          </p>
        ) : (
          <ul className="space-y-3">
            {shown.map((r) => (
              <li key={r.id} className="rounded-lg border border-gray-200 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <a href={`/shop/${r.slug}#reviews`} target="_blank" rel="noreferrer" className="text-sm font-medium hover:underline">
                      {r.productName}
                    </a>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                      <Stars value={r.rating} size={13} />
                      <span>{r.name}</span>
                      {r.email && (
                        <a href={`mailto:${r.email}`} className="underline">
                          {r.email}
                        </a>
                      )}
                      <span>{when.format(new Date(r.ts))}</span>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE[r.status]}`}>{STATUS_LABEL[r.status]}</span>
                </div>
                {r.title && <p className="mt-3 text-sm font-medium">{r.title}</p>}
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-gray-700">{r.body}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {r.status !== "approved" && (
                    <button
                      disabled={busy === r.id}
                      onClick={() => act(r.id, "PATCH", "approved")}
                      className="rounded-md bg-gray-900 px-3 py-1.5 font-medium text-white hover:bg-gray-700 disabled:opacity-50"
                    >
                      Approve
                    </button>
                  )}
                  {r.status !== "hidden" && (
                    <button
                      disabled={busy === r.id}
                      onClick={() => act(r.id, "PATCH", "hidden")}
                      className="rounded-md border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Hide
                    </button>
                  )}
                  <button
                    disabled={busy === r.id}
                    onClick={() => act(r.id, "DELETE")}
                    className="rounded-md px-3 py-1.5 text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
