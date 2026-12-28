"use client";

import Stars from "./Stars";
import { useReviews } from "./useReviews";

// Small star line under the product name: average rating and count, linking down to the Reviews section.
// Shows nothing until the piece has at least one approved review.
export default function RatingSummary({ slug, className = "" }: { slug: string; className?: string }) {
  const data = useReviews(slug);
  if (!data || data.summary.count === 0) return null;
  const { average, count } = data.summary;
  return (
    <a
      href="#reviews"
      className={`inline-flex items-center gap-2 text-[13px] text-[#1d1d1f]/80 hover:text-[#1d1d1f] ${className}`}
    >
      <Stars value={average} size={13} />
      <span className="underline decoration-[#1d1d1f]/30 underline-offset-[4px]">
        {average.toFixed(1)} ({count} {count === 1 ? "review" : "reviews"})
      </span>
    </a>
  );
}
