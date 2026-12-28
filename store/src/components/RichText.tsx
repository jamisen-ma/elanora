import { Fragment } from "react";
import Link from "next/link";

// Written copy (guides, category text, the FAQ) as plain strings with [label](/path) links.

const LINK = /\[([^\]]+)\]\((\/[^)]*)\)/g;

/** The text with its links as real links. */
export default function RichText({ text }: { text: string }) {
  const parts = text.split(LINK); // text, label, href, text, label, href, …
  return parts.map((part, i) => {
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
    return (
      <Link key={i} href={parts[i + 1]} className="text-[#1d1d1f] underline decoration-[#1d1d1f]/30 underline-offset-4 transition-colors hover:decoration-[#1d1d1f]">
        {part}
      </Link>
    );
  });
}

/** The same text without link markup, for structured data and meta tags. */
export const plainText = (text: string) => text.replace(LINK, "$1");
