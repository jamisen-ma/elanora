import { catalog, type CatalogItem } from "@/data/catalog";

// Ring stacks (user, 2026-12-14, after a Pride Diamonds "viral ring stacks" reference): sets of rings
// designed to be worn together. Each ring is its own catalog piece with its own page, and the set is a
// catalog piece too (`stack` names its entry here): its product page shows the stack configurator
// (StackSet) — a tick box per ring, one metal and one ring size shared by the set, and every ticked ring
// added to the bag at once. The Ring Stacks section (/stacks) lists the set products. To add a stack:
// its rings and the set product in the catalog, then an entry here.

export interface RingStack {
  slug: string; // matches the set product's `stack`
  /** catalog slug of the set product */
  product: string;
  /** catalog slugs of the rings, finger-tip first: the ring nearest the fingertip, then the bands beneath it
   *  (the reference photo wears the oval ring at the tip, the chevron hugging under its setting, the crown below) */
  rings: string[];
}

export const STACKS_HREF = "/stacks";

export const RING_STACKS: RingStack[] = [
  {
    slug: "aurelia",
    product: "aurelia-ring-stack",
    rings: ["oval-hand-engraved-diamond-ring", "chevron-pave-diamond-band", "marquise-leaf-crown-diamond-band"],
  },
  {
    slug: "rosalie",
    product: "rosalie-ring-stack",
    rings: ["marquise-vine-diamond-ring", "chevron-pave-diamond-band", "sapphire-blossom-band"], // the chevron band is shared with Aurelia (the Petite Chevron duplicate was dropped 2026-12-14)
  },
  {
    // user, 2026-12-14: marquise hand-engraved ring at the tip, the classic pavé band beneath it, the beaded lace band below
    slug: "isabelle",
    product: "isabelle-ring-stack",
    rings: ["marquise-hand-engraved-diamond-ring", "classic-pave-diamond-band", "beaded-lace-diamond-band"],
  },
  {
    // user, 2026-12-14: round ivy vine ring at the tip, the chevron pavé band (shared with Aurelia) beneath it, the
    // diamond fairy blossom band below
    slug: "juliette",
    product: "juliette-ring-stack",
    rings: ["round-ivy-vine-diamond-ring", "chevron-pave-diamond-band", "fairy-blossom-diamond-band"],
  },
  {
    // user, 2026-12-15: a couple's set — the women's princess kite ring and the men's brushed baguette band
    slug: "princess-kite-couple",
    product: "princess-kite-couple-ring-set",
    rings: ["princess-kite-brushed-diamond-ring", "brushed-baguette-diamond-band"],
  },
];

export const getStack = (slug: string) => RING_STACKS.find((s) => s.slug === slug);
const bySlug = (slug: string) => catalog.find((i) => i.slug === slug);
/** The stack's rings as catalog pieces, in wearing order. */
export const stackRings = (stack: RingStack): CatalogItem[] => stack.rings.map(bySlug).filter((i): i is CatalogItem => !!i);
/** The set product of a stack. */
export const stackProduct = (stack: RingStack) => bySlug(stack.product);
/** Every set product, for the Ring Stacks section. */
export const stackProducts = (): CatalogItem[] => RING_STACKS.map(stackProduct).filter((i): i is CatalogItem => !!i);
/** The stack a ring belongs to, if any (not the set product itself). */
export const stackFor = (item: CatalogItem) => RING_STACKS.find((s) => s.rings.includes(item.slug));
