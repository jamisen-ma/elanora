"use client";

import { useEffect, useState } from "react";
import type { PublicReview, ReviewSummary } from "@/lib/reviews";

export interface ReviewsData {
  summary: ReviewSummary;
  reviews: PublicReview[];
}

// One request per piece, shared by the rating line under the title and the Reviews section.
const cache = new Map<string, Promise<ReviewsData | null>>();

function load(slug: string) {
  let p = cache.get(slug);
  if (!p) {
    p = fetch(`/api/reviews?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? (r.json() as Promise<ReviewsData>) : null))
      .catch(() => null);
    cache.set(slug, p);
  }
  return p;
}

export function useReviews(slug: string) {
  const [data, setData] = useState<ReviewsData | null | undefined>(undefined); // undefined = loading
  useEffect(() => {
    let live = true;
    load(slug).then((d) => live && setData(d));
    return () => {
      live = false;
    };
  }, [slug]);
  return data;
}
