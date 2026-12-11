"use client";

import { withStone, type CatalogItem } from "@/data/catalog";
import { useMetal } from "./MetalContext";

// Product-page text that follows the chosen centre stone on pieces sold with a choice of stone
// (stoneOptions): the stone line under the options, and the Details / Materials lists. Pieces
// without stone options show their own text, unchanged.

export function StoneLine({ item, className }: { item: CatalogItem; className?: string }) {
  const { stone } = useMetal();
  return <p className={className}>{withStone(item, stone).stone}</p>;
}

export function StoneList({ item, field }: { item: CatalogItem; field: "details" | "materials" }) {
  const { stone } = useMetal();
  return (
    <ul className="space-y-1.5">
      {withStone(item, stone)[field].map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  );
}
