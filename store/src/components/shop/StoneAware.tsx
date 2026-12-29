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

/** The small line under the product name. It follows the chosen stone, so a moissanite price is never shown under "lab-grown diamond" (user, 2026-12-23). */
export function StoneEyebrow({ item, shapeLabel }: { item: CatalogItem; shapeLabel?: string }) {
  const { stone } = useMetal();
  const { stoneGroup, type } = withStone(item, stone);
  const word = stoneGroup === "Diamond" ? "lab-grown diamond" : stoneGroup.toLowerCase();
  if (shapeLabel) return <>{`${shapeLabel} ${word}`}</>;
  return <>{stoneGroup === "Diamond" || stoneGroup === "Moissanite" ? word : type}</>;
}

/** The product name for the chosen stone: "… Lab-Grown Diamond Ring" becomes "… Moissanite Ring" where the option has its own name. */
export function StoneName({ item }: { item: CatalogItem }) {
  const { stone } = useMetal();
  return <>{withStone(item, stone).name}</>;
}
