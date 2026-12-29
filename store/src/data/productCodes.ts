// Internal Wells Diamonds product numbers. Used only for product tables / internal records —
// no page or component imports this file, so the numbers never reach the website.
//
//   EL-<type>-<shape>-<nnn>   e.g. EL-RG-OV-001
//   type:  RG ring · BR bracelet · NK necklace · ER earrings
//   shape: RD round · OV oval · EM emerald · PE pear · RA radiant · CU cushion · MQ marquise · PR princess · AS asscher · HT heart · XX none
//   nnn:   running number across the whole catalogue, in the order products were added.
//
// A number never changes once assigned (even if the product is renamed) and is never reused.
// When adding a product, give it the next number here.

export const productCodes: Record<string, string> = {
  "oval-three-stone-diamond-ring": "EL-RG-OV-001",
  "yellow-oval-halo-diamond-ring": "EL-RG-OV-002",
  "oval-solitaire-diamond-ring": "EL-RG-OV-003",
  "oval-pave-diamond-ring": "EL-RG-OV-004",
  "round-solitaire-diamond-ring": "EL-RG-RD-005",
  "round-halo-diamond-ring": "EL-RG-RD-007",
  "round-pave-diamond-ring": "EL-RG-RD-008",
  "yellow-emerald-halo-diamond-ring": "EL-RG-EM-009",
  "emerald-solitaire-diamond-ring": "EL-RG-EM-010",
  "emerald-bezel-diamond-ring": "EL-RG-EM-011",
  "emerald-split-pave-diamond-ring": "EL-RG-EM-012",
  "yellow-pear-halo-diamond-ring": "EL-RG-PE-013",
  "pear-three-stone-diamond-ring": "EL-RG-PE-014",
  "pear-split-pave-diamond-ring": "EL-RG-PE-015",
  "pear-solitaire-diamond-ring": "EL-RG-PE-016",
  "round-diamond-tennis-bracelet": "EL-BR-RD-017",
  "pear-diamond-line-bracelet": "EL-BR-PE-018",
  "emerald-solitaire-diamond-necklace": "EL-NK-EM-019",
  "round-solitaire-diamond-necklace": "EL-NK-RD-020",
  "oval-solitaire-diamond-necklace": "EL-NK-OV-021",
  "pear-solitaire-diamond-necklace": "EL-NK-PE-022",
  "heart-solitaire-diamond-necklace": "EL-NK-HT-023",
  "pink-diamond-angel-wing-necklace": "EL-NK-PE-024",
  "yellow-diamond-angel-wing-necklace": "EL-NK-PE-025",
  // EL-NK-PE-026 (Blue Diamond Angel Wing Necklace) was removed 2026-10-25 — number retired, never reuse.
  "heart-diamond-tennis-bracelet": "EL-BR-HT-027",
  "marquise-diamond-ear-climber": "EL-ER-MQ-028",
  "pink-diamond-angel-wing-stud-earrings": "EL-ER-PE-029",
  "pink-diamond-angel-wing-drop-earrings": "EL-ER-PE-030",
  "yellow-diamond-angel-wing-stud-earrings": "EL-ER-PE-031",
  "yellow-diamond-angel-wing-drop-earrings": "EL-ER-PE-032",
  "emerald-halo-diamond-stud-earrings": "EL-ER-EM-033",
  "oval-halo-diamond-stud-earrings": "EL-ER-OV-034",
  "round-halo-diamond-stud-earrings": "EL-ER-RD-035",
  "pear-halo-diamond-stud-earrings": "EL-ER-PE-036",
  "heart-halo-diamond-stud-earrings": "EL-ER-HT-037",
  // EL-ER-PE-038 (Yellow Pear Halo Diamond Stud Earrings) and EL-ER-HT-039 (Yellow Heart Halo Diamond
  // Stud Earrings) were removed 2026-12-10 — numbers retired, never reuse.
  "emerald-halo-diamond-necklace": "EL-NK-EM-040",
  "oval-halo-diamond-necklace": "EL-NK-OV-041",
  "round-halo-diamond-necklace": "EL-NK-RD-042",
  "pear-halo-diamond-necklace": "EL-NK-PE-043",
  "heart-halo-diamond-necklace": "EL-NK-HT-044",
  "round-emerald-diamond-tennis-bracelet": "EL-BR-RD-045",
  "pink-heart-diamond-bracelet": "EL-BR-HT-046",
  "marquise-solitaire-diamond-ring": "EL-RG-MQ-047",
  "radiant-solitaire-diamond-ring": "EL-RG-RA-048",
  "cushion-solitaire-diamond-ring": "EL-RG-CU-049",
  "asscher-solitaire-diamond-ring": "EL-RG-AS-050",
  "princess-solitaire-diamond-ring": "EL-RG-PR-051",
  "heart-solitaire-diamond-ring": "EL-RG-HT-052",
  "pink-diamond-angel-wing-bracelet": "EL-BR-PE-053",
  "yellow-emerald-three-stone-diamond-necklace": "EL-NK-EM-054",
  "blue-emerald-three-stone-diamond-necklace": "EL-NK-EM-055",
  "diamond-cross-necklace": "EL-NK-RD-056",
  "yellow-pear-two-stone-diamond-necklace": "EL-NK-PE-057",
  "snowflake-layered-diamond-necklace": "EL-NK-RD-058",
  "moon-flower-layered-diamond-necklace": "EL-NK-RD-059",
  "pink-snowflake-layered-diamond-necklace": "EL-NK-RD-060",
  "elanora-name-necklace": "EL-NK-XX-061",
  "diamond-initial-necklace": "EL-NK-RD-062",
  "initial-r-layered-diamond-necklace": "EL-NK-RD-063",
  "marquise-butterfly-diamond-necklace": "EL-NK-MQ-064",
  "pink-round-halo-diamond-necklace": "EL-NK-RD-065",
  "pink-cosmopolitan-diamond-necklace": "EL-NK-TR-066",
  "yellow-champagne-diamond-necklace": "EL-NK-PE-067",
  "blue-lagoon-diamond-necklace": "EL-NK-EM-068",
  "pink-perfume-bottle-diamond-necklace": "EL-NK-OV-069",
  "blue-perfume-bottle-diamond-necklace": "EL-NK-CU-070",
  "yellow-perfume-bottle-diamond-necklace": "EL-NK-PE-071",
  // EL-NK-HT-072 (Pink Heart Bow Diamond Necklace) was removed 2026-11-04 — number retired, never reuse.
  "pink-champagne-diamond-necklace": "EL-NK-PE-073",
  "pink-teardrop-diamond-necklace": "EL-NK-RD-074",
  "snowflake-cluster-diamond-ring": "EL-RG-RD-075",
  "pearl-chevron-diamond-ring": "EL-RG-XX-076",
  "cluster-accent-round-diamond-ring": "EL-RG-RD-077",
  "marquise-halo-diamond-ring": "EL-RG-MQ-078",
  "radiant-halo-diamond-ring": "EL-RG-RA-079",
  "cushion-halo-diamond-ring": "EL-RG-CU-080",
  "asscher-halo-diamond-ring": "EL-RG-AS-081",
  "princess-halo-diamond-ring": "EL-RG-PR-082",
  "heart-halo-diamond-ring": "EL-RG-HT-083",
  "marquise-halo-diamond-stud-earrings": "EL-ER-MQ-084",
  "radiant-halo-diamond-stud-earrings": "EL-ER-RA-085",
  "cushion-halo-diamond-stud-earrings": "EL-ER-CU-086",
  "asscher-halo-diamond-stud-earrings": "EL-ER-AS-087",
  "princess-halo-diamond-stud-earrings": "EL-ER-PR-088",
  "emerald-cut-diamond-tennis-bracelet": "EL-BR-EM-089",
  "yellow-diamond-angel-wing-bracelet": "EL-BR-PE-090",
  "blue-diamond-angel-wing-necklace": "EL-NK-PE-091",
  "blue-diamond-angel-wing-bracelet": "EL-BR-PE-092",
  "blue-diamond-angel-wing-stud-earrings": "EL-ER-PE-093",
  "blue-diamond-angel-wing-drop-earrings": "EL-ER-PE-094",
  "pink-heart-halo-diamond-stud-earrings": "EL-ER-HT-095",
  "pear-solitaire-diamond-stud-earrings": "EL-ER-PE-096",
  "oval-solitaire-diamond-stud-earrings": "EL-ER-OV-097",
  "round-solitaire-diamond-stud-earrings": "EL-ER-RD-098",
  "oval-diamond-drop-huggie-earrings": "EL-ER-OV-099",
  "classic-moissanite-tennis-necklace": "EL-NK-RD-100",
  "pear-moissanite-wave-ring-set": "EL-RG-PE-101", // moissanite
  // EL-BR-RD-102 (Classic Moissanite Tennis Bracelet) was merged into EL-BR-RD-017 as its Moissanite stone option on
  // 2026-12-11 — number retired, never reuse.
  "marquise-pink-trillion-diamond-ring": "EL-RG-MQ-103",
  "oval-hand-engraved-diamond-ring": "EL-RG-OV-104", // Aurelia ring stack
  "chevron-pave-diamond-band": "EL-RG-RD-105", // Aurelia, Rosalie and Juliette ring stacks
  "marquise-leaf-crown-diamond-band": "EL-RG-MQ-106", // Aurelia ring stack
  "aurelia-ring-stack": "EL-RG-ST-107", // the three rings above as a set (ST = stack)
  "marquise-vine-diamond-ring": "EL-RG-MQ-108", // Rosalie ring stack
  // EL-RG-RD-109 was the Petite Chevron band, dropped 2026-12-14 as a duplicate of the Chevron Pavé Band (EL-RG-RD-105); the number is not reused
  "sapphire-blossom-band": "EL-RG-RD-110", // Rosalie ring stack
  "rosalie-ring-stack": "EL-RG-ST-111",
  "marquise-hand-engraved-diamond-ring": "EL-RG-MQ-112", // Isabelle ring stack
  "classic-pave-diamond-band": "EL-RG-RD-113", // Isabelle ring stack
  "beaded-lace-diamond-band": "EL-RG-RD-114", // Isabelle ring stack
  "isabelle-ring-stack": "EL-RG-ST-115", // the three rings above as a set
  "round-ivy-vine-diamond-ring": "EL-RG-RD-116", // Juliette ring stack
  "fairy-blossom-diamond-band": "EL-RG-RD-117", // Juliette ring stack (with EL-RG-RD-105, the chevron pavé band)
  "juliette-ring-stack": "EL-RG-ST-118", // the Juliette stack as a set
  // six yellow gold rings from TikTok references (2026-12-14)
  "marquise-graduated-diamond-ring": "EL-RG-MQ-119",
  "marquise-bloom-diamond-ring": "EL-RG-MQ-120",
  "marquise-twist-pave-diamond-ring": "EL-RG-MQ-121",
  "oval-bloom-diamond-ring": "EL-RG-OV-122",
  "emerald-bezel-three-stone-diamond-ring": "EL-RG-EM-123",
  "oval-bezel-diamond-ring": "EL-RG-OV-124",
  "marquise-cluster-diamond-ring": "EL-RG-MQ-125",
  "oval-halo-moissanite-ring": "EL-RG-OV-126", // moissanite
  "princess-kite-brushed-diamond-ring": "EL-RG-PR-127", // Princess Kite couple set
  "brushed-baguette-diamond-band": "EL-RG-BG-128", // Princess Kite couple set
  "princess-kite-couple-ring-set": "EL-RG-ST-129", // the two rings above as a set
  "three-row-pave-moissanite-band": "EL-RG-RD-130", // moissanite
  "marquise-bypass-moissanite-ring-set": "EL-RG-MQ-131", // moissanite, set of two
  "criss-cross-pave-moissanite-ring": "EL-RG-RD-132", // moissanite
  "cushion-vine-moissanite-ring-set": "EL-RG-CU-133", // moissanite, set of two
  "sixteen-stone-x-diamond-eternity-band": "EL-RG-RD-134",
  "rainbow-sapphire-marquise-band": "EL-RG-MQ-135", // marquise sapphires (renamed from the oval slug 2026-12-16)
  "snowflake-moissanite-pendant-necklace": "EL-NK-RD-136", // moissanite, 925 sterling silver (2026-12-21)
  "marquise-pave-diamond-ring": "EL-RG-MQ-148",
  "princess-pave-diamond-ring": "EL-RG-PR-143", // a shape of the Marquise Pavé ring
  "oval-slim-pave-diamond-ring": "EL-RG-OV-144", // a shape of the Marquise Pavé ring
  "radiant-pave-diamond-ring": "EL-RG-RA-145", // a shape of the Marquise Pavé ring
  "emerald-pave-diamond-ring": "EL-RG-EM-146", // a shape of the Marquise Pavé ring
  "pear-pave-diamond-ring": "EL-RG-PE-147", // a shape of the Marquise Pavé ring
};
