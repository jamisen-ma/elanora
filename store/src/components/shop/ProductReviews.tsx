"use client";

import { useEffect, useRef, useState } from "react";
import { productSerif } from "@/lib/fonts";
import Stars from "./Stars";
import { useReviews } from "./useReviews";

// Reviews section at the foot of the product page: average rating with a 5→1 star breakdown,
// approved reviews (newest first), and a "Write a review" pop-up. New reviews are held for approval
// in /admin/reviews before they appear.

const PAGE_SIZE = 5;
const MIN_BODY = 10;
const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

// Underlined fields, as on the ring designer. 16px text stops iPhones zooming in on focus.
const input =
  "w-full rounded-none border-0 border-b border-[#1d1d1f]/25 bg-transparent px-0 py-2 text-[16px] text-[#1d1d1f] outline-none transition-colors placeholder:text-[#1d1d1f]/35 focus:border-[#1d1d1f]";
const label = "block text-[12px] font-medium uppercase tracking-[0.18em] text-[#1d1d1f]/70";

export default function ProductReviews({ slug, name }: { slug: string; name: string }) {
  const data = useReviews(slug);
  const [shown, setShown] = useState(PAGE_SIZE);
  const [writing, setWriting] = useState(false);
  const [sent, setSent] = useState(false);

  const summary = data?.summary;
  const reviews = data?.reviews ?? [];
  const count = summary?.count ?? 0;

  return (
    <section id="reviews" className="scroll-mt-20 border-t border-[#1d1d1f]/10 px-5 py-14 sm:px-8 lg:px-[4vw] lg:py-20">
      <div
        className={
          count > 0
            ? "mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20"
            : "mx-auto max-w-md text-center"
        }
      >
        {/* Summary */}
        <div>
          <h2 className={`${productSerif.className} text-[1.75rem] font-normal leading-tight tracking-[-0.01em]`}>Reviews</h2>
          {data === undefined ? (
            <p className="mt-4 text-[14px] text-[#1d1d1f]/50">Loading…</p>
          ) : count > 0 && summary ? (
            <>
              <div className="mt-5 flex items-center gap-3">
                <span className={`${productSerif.className} text-[2.6rem] leading-none`}>{summary.average.toFixed(1)}</span>
                <div>
                  <Stars value={summary.average} size={16} />
                  <p className="mt-1 text-[13px] text-[#1d1d1f]/60">
                    Based on {count} {count === 1 ? "review" : "reviews"}
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-2" aria-label="Rating breakdown">
                {([5, 4, 3, 2, 1] as const).map((n) => {
                  const c = summary.breakdown[n];
                  return (
                    <li key={n} className="flex items-center gap-3 text-[13px] text-[#1d1d1f]/70">
                      <span className="w-12 shrink-0">{n} star</span>
                      <span className="h-[3px] flex-1 bg-[#1d1d1f]/10">
                        <span className="block h-full bg-[#1d1d1f]" style={{ width: `${(c / count) * 100}%` }} />
                      </span>
                      <span className="w-6 shrink-0 text-right tabular-nums">{c}</span>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="mt-4 text-[15px] leading-relaxed text-[#6e6e73]">
              No reviews yet. Own the {name}? Tell others what you think.
            </p>
          )}

          {!sent && (
            <button
              type="button"
              onClick={() => setWriting(true)}
              className="mt-7 w-full border border-[#1d1d1f] px-6 py-3.5 text-[13px] uppercase tracking-[0.2em] transition-colors hover:bg-[#1d1d1f] hover:text-white sm:w-auto"
            >
              Write a review
            </button>
          )}
          {sent && (
            <p role="status" className="mt-7 text-[15px] leading-relaxed text-[#1d1d1f]/80">
              Thank you for your review. It will appear here once it has been approved.
            </p>
          )}
        </div>

        {/* List */}
        {count > 0 && (
        <div className="min-w-0">
          <ul className="divide-y divide-[#1d1d1f]/10">
            {reviews.slice(0, shown).map((r) => (
              <li key={r.id} className="py-7 first:pt-0">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <Stars value={r.rating} size={14} />
                  <time dateTime={r.ts} className="text-[13px] text-[#1d1d1f]/50">
                    {dateFmt.format(new Date(r.ts))}
                  </time>
                </div>
                {r.title && <h3 className={`${productSerif.className} mt-3 text-[19px] leading-snug`}>{r.title}</h3>}
                <p className="mt-2 whitespace-pre-line break-words text-[15px] leading-[1.75] text-[#1d1d1f]/80">{r.body}</p>
                <p className="mt-3 text-[13px] uppercase tracking-[0.16em] text-[#1d1d1f]/60">{r.name}</p>
              </li>
            ))}
          </ul>
          {reviews.length > shown && (
            <button
              type="button"
              onClick={() => setShown((s) => s + PAGE_SIZE)}
              className="mt-4 text-[14px] underline underline-offset-[5px] hover:text-[#1d1d1f]/70"
            >
              Show more reviews ({reviews.length - shown})
            </button>
          )}
        </div>
        )}
      </div>

      <ReviewDialog slug={slug} name={name} open={writing} onClose={() => setWriting(false)} onSent={() => setSent(true)} />
    </section>
  );
}

function ReviewDialog({
  slug,
  name,
  open,
  onClose,
  onSent,
}: {
  slug: string;
  name: string;
  open: boolean;
  onClose: () => void;
  onSent: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Highlighting text and letting go outside the box also fires a click on the backdrop, so only
  // close when the press started there too.
  const pressedBackdrop = useRef(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const el = e.currentTarget;
    const form = new FormData(el);
    const get = (k: string) => String(form.get(k) ?? "").trim();
    const fail = (field: string, message: string) => {
      setError(message);
      el.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
    };
    if (!rating) return fail("rating-choice", "Please choose a star rating.");
    if (!get("name")) return fail("name", "Please add your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) return fail("email", "Please enter a valid email address.");
    if (!get("title")) return fail("title", "Please add a title.");
    if (get("body").length < MIN_BODY) return fail("body", `Please write at least ${MIN_BODY} characters.`);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(form), slug, rating }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("sent");
      onSent();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  const shownRating = hover || rating;

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === dialog.current;
      }}
      onClick={(e) => e.target === dialog.current && pressedBackdrop.current && onClose()}
      aria-labelledby="review-heading"
      className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto bg-[#faf9f7] p-0 text-left text-[#1d1d1f] backdrop:bg-black/40"
    >
      <div className="px-6 py-7 sm:px-10 sm:py-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-[#8a7358]">{name}</p>
            <h2 id="review-heading" className={`${productSerif.className} mt-2 text-[1.75rem] font-normal leading-tight tracking-[-0.01em]`}>
              {status === "sent" ? "Thank you" : "Write a review"}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-2 p-2 text-[#1d1d1f]/70 hover:text-[#1d1d1f]">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>

        {status === "sent" ? (
          <div role="status">
            <p className="mt-4 text-[15px] leading-relaxed text-[#1d1d1f]/80">
              Your review is in. It will appear here once it has been approved.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 flex h-12 w-full items-center justify-center bg-[#1d1d1f] text-[13px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-black"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} onChange={() => error && setError("")} noValidate className="mt-7 space-y-6">
            <fieldset>
              <legend className={label}>Your rating *</legend>
              <div className="mt-2 flex items-center gap-3">
                <div className="-ml-1 flex" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} className="relative cursor-pointer p-1" onMouseEnter={() => setHover(n)}>
                      <input
                        type="radio"
                        name="rating-choice"
                        value={n}
                        checked={rating === n}
                        onChange={() => setRating(n)}
                        className="peer sr-only"
                      />
                      <span className="block rounded-sm peer-focus-visible:outline peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#1d1d1f]">
                        <Stars value={shownRating >= n ? 1 : 0} size={28} count={1} label={`${n} star${n > 1 ? "s" : ""}`} />
                      </span>
                    </label>
                  ))}
                </div>
                <span className="text-[14px] text-[#1d1d1f]/60" aria-live="polite">{LABELS[shownRating]}</span>
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="review-name" className={label}>Your name *</label>
                <input id="review-name" name="name" required maxLength={60} autoComplete="name" className={input} />
              </div>
              <div>
                <label htmlFor="review-email" className={label}>Your email *</label>
                <input id="review-email" name="email" type="email" required maxLength={200} autoComplete="email" className={input} />
              </div>
            </div>

            <div>
              <label htmlFor="review-title" className={label}>Review title *</label>
              <input id="review-title" name="title" required maxLength={100} placeholder="Sum it up in a few words" className={input} />
            </div>

            <div>
              <label htmlFor="review-body" className={label}>Your review *</label>
              <textarea
                id="review-body"
                name="body"
                required
                rows={4}
                maxLength={2000}
                placeholder="How does it look and feel to wear?"
                className={`${input} block resize-y`}
              />
            </div>

            {/* Honeypot: hidden from people, filled in by bots. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="review-website">Website</label>
              <input id="review-website" name="website" tabIndex={-1} autoComplete="off" />
            </div>

            {error && (
              <p role="alert" className="text-[14px] text-[#b42318]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex h-12 w-full items-center justify-center bg-[#1d1d1f] text-[13px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-black disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Submit review"}
            </button>
            <p className="text-[13px] leading-relaxed text-[#1d1d1f]/55">
              By submitting, you agree to your name and review being shown on our site once approved. Your email is never shown.
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
