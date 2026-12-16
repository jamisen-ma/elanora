"use client";

import { useState } from "react";
import Link from "next/link";
import type { CatalogItem } from "@/data/catalog";
import { CUSTOM_POLICY } from "@/data/customOrderPolicy";
import { trackEvent } from "@/components/Analytics";

// Quote request for pieces sold without a fixed price (item.quote): the customer picks the metal
// and ring size above, fills in the piece's own questions (e.g. band width), leaves an email, and
// we reply with a quote. Sent through the custom-request inbox, so it gets an ECJ reference like
// other custom work. Nothing is added to the bag.

const input =
  "h-10 w-full border border-[#1d1d1f]/25 bg-white px-3 text-[15px] placeholder:text-[#1d1d1f]/40 focus:border-[#1d1d1f] focus:outline-none";

// Display form of a metal name, e.g. "9k White Gold" -> "9K White Gold".
const metalLabel = (m: string) => m.replace(/^(\d+)k\b/i, (_, n) => `${n}K`);

export default function QuoteRequest({ item, metal, size }: { item: CatalogItem; metal: string; size: string }) {
  const fields = item.quote?.fields ?? [];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const answered = fields.every((f) => f.optional || !!answers[f.key]?.trim());
  const ready = answered && (!item.sizes?.length || !!size);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ready || status === "sending") return;
    setStatus("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    form.set("itemType", item.name);
    form.set("product", item.slug);
    form.set("idea", `Quote for the ${item.name}`);
    form.set("metal", metal);
    const notes = String(form.get("notes") ?? "").trim();
    form.set(
      "details",
      [
        metal && `Metal: ${metalLabel(metal)}`,
        size && `${item.sizeLabel ?? "Ring size"}: ${size}`,
        ...fields.map((f) => answers[f.key]?.trim() && `${f.label}: ${answers[f.key].trim()}`),
        notes && `Notes: ${notes}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
    form.delete("notes");
    fields.forEach((f) => form.delete(`quote-${f.key}`));
    try {
      const res = await fetch("/api/custom-request", { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setReference(data.reference ?? "");
      setStatus("sent");
      trackEvent("custom_request");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="mt-3 border border-[#1d1d1f]/15 bg-[#faf7f3] px-4 py-4 text-[15px] leading-[1.6]" role="status">
        <p className="font-medium">Thank you — your request is in.</p>
        <p className="mt-1 text-[#1d1d1f]/75">
          We&rsquo;ll email your quote for the {item.name} soon.
          {reference && (
            <>
              {" "}
              Your reference is <span className="font-medium text-[#1d1d1f]">{reference}</span>.
            </>
          )}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="pt-3">
      {item.quote?.note && <p className="text-[15px] leading-[1.6] text-[#1d1d1f]/80">{item.quote.note}</p>}

      <div className="mt-3 grid grid-cols-2 gap-3">
        {fields.map((f) => (
          <div key={f.key} className="col-span-2">
            <label htmlFor={`quote-${f.key}`} className="text-[15px] leading-tight">
              {f.label}
              {f.optional && <span className="text-[#1d1d1f]/50"> (optional)</span>}
            </label>
            {f.options?.length ? (
              <div role="radiogroup" aria-label={f.label} className="mt-1.5 flex flex-wrap gap-2">
                {f.options.map((o) => {
                  const on = answers[f.key] === o;
                  return (
                    <button
                      key={o}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setAnswers({ ...answers, [f.key]: o })}
                      className={`h-10 min-w-[4.5rem] border px-3 text-[14px] transition-colors ${
                        on ? "border-[#8a7358] bg-[#f6f6f1]" : "border-[#1d1d1f]/25 hover:border-[#1d1d1f]/60"
                      }`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            ) : (
              <input
                id={`quote-${f.key}`}
                name={`quote-${f.key}`}
                value={answers[f.key] ?? ""}
                onChange={(e) => setAnswers({ ...answers, [f.key]: e.target.value })}
                placeholder={f.placeholder}
                autoComplete="off"
                required={!f.optional}
                className={`${input} mt-1.5`}
              />
            )}
          </div>
        ))}
        <div className="col-span-2">
          <label htmlFor="quote-email" className="text-[15px] leading-tight">
            Email
          </label>
          <input id="quote-email" name="email" type="email" required autoComplete="email" className={`${input} mt-1.5`} />
        </div>
        <div>
          <label htmlFor="quote-name" className="text-[15px] leading-tight">
            Full name <span className="text-[#1d1d1f]/50">(optional)</span>
          </label>
          <input id="quote-name" name="name" autoComplete="name" className={`${input} mt-1.5`} />
        </div>
        <div>
          <label htmlFor="quote-phone" className="text-[15px] leading-tight">
            Phone <span className="text-[#1d1d1f]/50">(optional)</span>
          </label>
          <input id="quote-phone" name="phone" type="tel" autoComplete="tel" className={`${input} mt-1.5`} />
        </div>
        <div className="col-span-2">
          <label htmlFor="quote-notes" className="text-[15px] leading-tight">
            Notes <span className="text-[#1d1d1f]/50">(optional)</span>
          </label>
          <textarea
            id="quote-notes"
            name="notes"
            rows={2}
            placeholder="Date you need it by, anything else we should know"
            className={`${input} mt-1.5 h-auto py-2`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!ready || status === "sending"}
        className="mt-3 h-11 w-full bg-[#8a7358] text-[14px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#75604a] disabled:cursor-not-allowed disabled:bg-[#8a7358]/45"
      >
        {status === "sending" ? "Sending…" : "Request a Quote"}
      </button>
      {error && (
        <p className="mt-2 text-[14px] text-[#a0493c]" role="alert">
          {error}
        </p>
      )}
      <p className="mt-2 text-[14px] leading-[1.6] text-[#1d1d1f]/70">
        Made to order in your size. We&rsquo;ll email your price after you send your details. {CUSTOM_POLICY.inquiry}{" "}
        <Link href="/shipping-returns#custom-orders" className="underline underline-offset-2 hover:text-[#1d1d1f]">
          Custom order terms
        </Link>
      </p>
    </form>
  );
}
