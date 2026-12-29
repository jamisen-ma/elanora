import { optionPrice } from "@/data/catalog";
import { SALE_POLICY } from "@/data/customOrderPolicy";
import { angelWings, engagementRings, fromPrice, moissanite, piece, shareUnder, usd } from "@/lib/catalogFacts";

// Buying guides (/guides): plain answers to the questions people type into Google and ask AI
// assistants. Each opens with a short answer that stands on its own, then the detail, then the
// questions that follow. Prices come from the catalogue; general facts were checked 2026-12-23.
// Links are written [label](/path).

export type GuideBlock =
  | string
  | { list: string[] }
  /** `shapes` puts a diamond shape icon beside each row. */
  | { table: { head: string[]; rows: string[][]; shapes?: string[] } };

export interface Guide {
  slug: string;
  /** Page heading and link text. */
  title: string;
  /** <title> tag, when the heading is too long for search results. */
  metaTitle?: string;
  description: string;
  /** ISO dates, for structured data and the line under the heading. */
  published: string;
  updated: string;
  shortAnswer: string;
  sections: { heading: string; blocks: GuideBlock[] }[];
  questions: { question: string; answer: string }[];
  shop: { label: string; href: string }[];
}

const DATE = "2026-12-28";

const oval = piece("oval-solitaire-diamond-ring");
const tennis = piece("round-diamond-tennis-bracelet");

/** A price for one exact choice of options. Fails the build if the option is gone. */
function priceOf(item: typeof oval, metal: string, carat: string, size = ""): string {
  const price = item.metalCaratPrices?.[metal]?.[carat] === undefined ? null : optionPrice(item, metal, carat, size);
  if (price === null) throw new Error(`guides: ${item.slug} has no price for ${metal} / ${carat}`);
  return usd(price);
}

const shapeFrom = (shape: string) => fromPrice(engagementRings.filter((i) => i.shape === shape));
const SHAPES: [shape: string, look: string, know: string][] = [
  ["Round", "The classic. Its cut returns the most sparkle of any shape.", "Hides small marks well and suits any setting."],
  ["Oval", "Close to a round in sparkle, but longer.", "Looks larger than a round of the same weight. Some ovals show a dark bow-tie across the middle."],
  ["Emerald", "Long, flat steps that flash rather than sparkle.", "The open top shows marks easily, so clarity matters more here."],
  ["Pear", "Round at one end, pointed at the other.", "Lengthens the finger. The point needs a prong to protect it."],
  ["Marquise", "Long and narrow with two points.", "Covers more of the finger for its weight than most shapes. Both points need protecting."],
  ["Radiant", "An emerald outline with the sparkle of a round.", "The cropped corners make it a practical choice for daily wear."],
  ["Cushion", "A soft square with rounded corners.", "Has a slightly vintage look and broad flashes of light."],
  ["Princess", "A sharp, modern square with plenty of sparkle.", "The corners are the weak point, so look for prongs that cover them."],
  ["Asscher", "A square step cut with an Art Deco look.", "Like the emerald cut, it shows marks easily."],
  ["Heart", "A clear romantic statement.", "Reads best from about 1 carat up, where the outline is easy to see."],
];

export const GUIDES: Guide[] = [
  {
    slug: "lab-grown-vs-natural-diamonds",
    title: "Lab-grown vs natural diamonds",
    metaTitle: "Lab-Grown vs Natural Diamonds: What's the Difference?",
    description: "Lab-grown and natural diamonds are the same material. How they differ in origin, price, grading and resale value, and how to decide which to buy.",
    published: DATE,
    updated: DATE,
    shortAnswer:
      "A lab-grown diamond is a real diamond. It has the same carbon crystal, hardness and sparkle as a mined one, and you can't tell them apart by eye. The differences are where it formed, what it costs and what it resells for: lab-grown costs much less to buy and is worth much less if you sell it.",
    sections: [
      {
        heading: "Side by side",
        blocks: [
          {
            table: {
              head: ["", "Lab-grown diamond", "Natural diamond"],
              rows: [
                ["Material", "Crystallized carbon", "Crystallized carbon"],
                ["Hardness (Mohs scale)", "10", "10"],
                ["Where it forms", "In a lab, in weeks", "Deep in the earth, over a very long time"],
                ["To the eye", "Looks the same", "Looks the same"],
                ["Price for the same size and grade", "Much lower", "Much higher"],
                ["Resale value", "Low", "Higher, though usually still below what you paid"],
              ],
            },
          },
        ],
      },
      {
        heading: "How a diamond is grown",
        blocks: [
          "There are two methods. One presses carbon at very high pressure and temperature (HPHT), much like conditions underground. The other builds the crystal up in layers from a carbon-rich gas (CVD). Both start from a small slice of diamond, called a seed, and both produce diamond, not an imitation.",
          "In the United States, the Federal Trade Commission removed the word “natural” from its definition of a diamond in 2018, because a diamond no longer has to come out of the ground. Sellers still have to tell you when a stone is lab-grown.",
        ],
      },
      {
        heading: "Can anyone tell the difference?",
        blocks: [
          "Not by looking, and not with a jeweler's loupe alone. Gem laboratories tell them apart with specialist equipment that reads how the crystal grew. That is why the certificate matters: it states that the stone is lab-grown and records its details.",
          `${SALE_POLICY.certificate} You may also see reports from GIA. Since October 2025, GIA has described lab-grown diamonds as “Premium” or “Standard” instead of giving them the color and clarity grades it uses for natural stones, so reports from different labs can look quite different.`,
        ],
      },
      {
        heading: "What about resale value?",
        blocks: [
          "Lab-grown diamonds resell for a small part of what they cost new, and their prices have fallen as production has grown. Natural diamonds usually hold more of their price, but most buyers still get back less than they paid. If you might want to sell the stone one day, that is a fair reason to choose natural.",
          "If you are buying a ring to wear, the more useful question is what your budget gets you today. For the same money, lab-grown usually means a larger or higher-graded stone.",
        ],
      },
      {
        heading: "Which should you choose?",
        blocks: [
          {
            list: [
              "Choose lab-grown if you want the most diamond for your budget and plan to keep and wear it.",
              "Choose natural if rarity, a stone formed in the earth, or resale value matters to you.",
              "Consider [moissanite](/guides/moissanite-vs-lab-grown-diamond) if you like the look but want to spend far less.",
            ],
          },
          `Every diamond we sell is lab-grown. Our [engagement rings](/engagement) start at ${fromPrice(engagementRings)}.`,
        ],
      },
    ],
    questions: [
      { question: "Are lab-grown diamonds real diamonds?", answer: "Yes. They have the same chemical makeup, crystal structure and hardness as natural diamonds. Cubic zirconia and moissanite are different materials." },
      { question: "Do lab-grown diamonds get cloudy over time?", answer: "No. The stone itself does not change. Any diamond can look dull when skin oils and lotion build up on it, and warm water with mild dish soap brings the sparkle back." },
      { question: "Will a diamond tester say a lab-grown diamond is real?", answer: "Ordinary diamond testers measure how the stone conducts heat, and a lab-grown diamond conducts heat like a diamond because it is one. Telling lab-grown from natural takes specialist equipment." },
    ],
    shop: [
      { label: "Engagement rings", href: "/engagement" },
      { label: "Diamond necklaces", href: "/necklaces" },
      { label: "Diamond earrings", href: "/earrings" },
    ],
  },
  {
    slug: "moissanite-vs-lab-grown-diamond",
    title: "Moissanite vs lab-grown diamond",
    metaTitle: "Moissanite vs Lab-Grown Diamond: Which Should You Buy?",
    description: "Moissanite and lab-grown diamond compared on sparkle, hardness, price and settings, with a straight answer on which one suits which kind of piece.",
    published: DATE,
    updated: DATE,
    shortAnswer:
      "Moissanite is a different gemstone that looks similar to diamond, throws more rainbow-colored light and costs far less. A lab-grown diamond is an actual diamond. For a ring you'll wear every day for years, choose lab-grown diamond in solid gold. For a big look on a small budget, a travel ring or a gift, moissanite makes good sense.",
    sections: [
      {
        heading: "Side by side",
        blocks: [
          {
            table: {
              head: ["", "Moissanite", "Lab-grown diamond"],
              rows: [
                ["What it is", "Silicon carbide", "Diamond (carbon)"],
                ["Hardness (Mohs scale)", "9.25", "10"],
                ["Sparkle", "More rainbow flashes", "More white light, fewer rainbow flashes"],
                ["Our metals", "925 sterling silver; rings are 18K gold plated", "Mostly solid 9K, 14K or 18K gold"],
                ["Our prices start at", fromPrice(moissanite), `${fromPrice(engagementRings)} for an engagement ring`],
                ["Time to make", "1–2 weeks", "2–4 weeks"],
              ],
            },
          },
        ],
      },
      {
        heading: "The sparkle is different",
        blocks: [
          "Moissanite bends light more than diamond does and splits it into more color. In sunlight or under spotlights you see bright rainbow flashes. Some people love that. Others find it gives the stone away, especially in larger sizes. In smaller stones, and in a line of small stones such as a tennis bracelet, it is much harder to notice.",
        ],
      },
      {
        heading: "Will it last?",
        blocks: [
          "Both stones will. At 9.25 on the Mohs scale, moissanite is harder than sapphire and very hard to scratch in daily life.",
          "The metal is what usually ages first. Our moissanite rings are sterling silver plated in 18K gold, and plating wears away with friction, water and lotion. Solid gold can scratch, but there is no layer to wear off. This is the main practical reason to spend more on a ring you never plan to take off.",
        ],
      },
      {
        heading: "Which should you choose?",
        blocks: [
          {
            list: [
              "An engagement ring for daily wear: [lab-grown diamond](/engagement), in solid gold.",
              "A travel ring, or a stand-in while your diamond ring is being made: [moissanite](/moissanite).",
              "A tennis bracelet to try the style: moissanite in silver. One to keep for years: [lab-grown diamond in gold](/shop/round-diamond-tennis-bracelet).",
              "A gift where the look matters more than the material: moissanite. Just tell them what it is.",
            ],
          },
        ],
      },
    ],
    questions: [
      { question: "Is moissanite a fake diamond?", answer: "No, it is a gemstone in its own right. It is only a problem when someone sells it as a diamond. Every moissanite piece on our site is named as moissanite." },
      { question: "Does moissanite pass a diamond tester?", answer: "Often, yes. Basic testers measure heat, and moissanite conducts heat much like diamond does. A tester that also measures electrical conductivity can usually separate them." },
      { question: "Is moissanite lab-grown?", answer: "Yes. Natural moissanite is extremely rare, so the moissanite used in jewelry is made in a lab." },
    ],
    shop: [
      { label: "Moissanite jewelry", href: "/moissanite" },
      { label: "Engagement rings", href: "/engagement" },
      { label: "Tennis bracelets", href: "/bracelets" },
    ],
  },
  {
    slug: "how-to-choose-a-diamond-shape",
    title: "How to choose a diamond shape for a ring",
    metaTitle: "How to Choose a Diamond Shape: 10 Shapes Compared",
    description: "Ten diamond shapes compared: how each one looks, which look larger for their weight, which need more care, and what each costs as an engagement ring.",
    published: DATE,
    updated: DATE,
    shortAnswer:
      "Choose round for the most sparkle, oval, pear or marquise to look larger for the same weight, and emerald or Asscher for a calmer, more architectural look. If you wear your ring for everything, avoid unprotected points: round, oval, cushion and radiant are the easiest to live with.",
    sections: [
      {
        heading: "The ten shapes",
        blocks: [
          {
            table: {
              head: ["Shape", "The look", "Good to know", "From"],
              rows: SHAPES.map(([shape, look, know]) => [`[${shape}](/engagement?shape=${shape})`, look, know, shapeFrom(shape)]),
              shapes: SHAPES.map(([shape]) => shape),
            },
          },
        ],
      },
      {
        heading: "Which shapes look largest?",
        blocks: [
          "Carat is weight, not size. Two diamonds of the same weight can look quite different from above, because some shapes hold more of their weight in depth where you can't see it. Long shapes such as marquise, oval and pear spread more of it across the finger, so they usually look larger than a round of the same carat. Princess, Asscher and cushion cuts often look a little smaller.",
          "A halo changes the picture again: a ring of small diamonds around the center makes any shape look larger.",
        ],
      },
      {
        heading: "Brilliant cuts and step cuts",
        blocks: [
          "Round, oval, pear, marquise, radiant, cushion, princess and heart are cut for sparkle, with many small facets that break up the light. That also hides small marks inside the stone.",
          "Emerald and Asscher are step cuts. Their long, open facets act like mirrors, so you see clean flashes instead of glitter. Marks and color show more easily, so put your budget into clarity before size.",
        ],
      },
      {
        heading: "What your budget buys",
        blocks: [
          `Size costs less than most people expect with lab-grown diamonds. This is our [Oval Solitaire](/shop/oval-solitaire-diamond-ring) in 14K white gold, with the stone grade that comes as standard:`,
          {
            table: {
              head: ["Center diamond", "Price"],
              rows: ["1ct", "2ct", "3ct", "4ct"].map((c) => [c.replace("ct", " carat"), priceOf(oval, "14k White Gold", c)]),
            },
          },
          `Of all our engagement rings, ${shareUnder(engagementRings, 1000)} start under $1,000, usually with a 1 carat center.`,
        ],
      },
      {
        heading: "Three quick checks before you decide",
        blocks: [
          {
            list: [
              "Look at rings they already wear. Mostly round and delicate, or square and bold?",
              "Think about their day. Points and high settings catch on gloves, hair and knitwear.",
              "Plan for the wedding band. A low-set stone may need a [curved band](/bands) to sit flush.",
            ],
          },
        ],
      },
    ],
    questions: [
      { question: "What is the most popular engagement ring shape?", answer: "Round has long been the most popular. Oval has become a common choice too, because it has similar sparkle and looks larger for its weight." },
      { question: "Which diamond shape makes fingers look longer?", answer: "Long shapes worn along the finger do: oval, pear, marquise, and longer emerald or radiant cuts." },
      { question: "Which shape is best for an active lifestyle?", answer: "Shapes without sharp points, such as round, oval, cushion and radiant, in a low setting. A bezel setting, where metal surrounds the whole edge of the stone, protects it best." },
    ],
    shop: [
      { label: "Engagement rings", href: "/engagement" },
      { label: "Design your own ring", href: "/engagement/design" },
      { label: "Wedding bands", href: "/bands" },
    ],
  },
  {
    slug: "tennis-bracelet-buying-guide",
    title: "How to buy a tennis bracelet",
    metaTitle: "Tennis Bracelet Buying Guide: Carats, Length & Price",
    description: "How to choose a diamond tennis bracelet: what total carat weight means, how to measure your wrist, which metal and stone to pick, and what each size costs.",
    published: DATE,
    updated: DATE,
    shortAnswer:
      "Pick a total carat weight first, because it sets both the look and the price: 2 to 4 carats is slim enough for every day, 5 to 7 is noticeable, and 10 or more is a statement. Then measure your wrist and add a quarter to half an inch. Choose 14K gold for daily wear.",
    sections: [
      {
        heading: "What total carat weight means",
        blocks: [
          "A tennis bracelet is a flexible line of matching stones that goes all the way around the wrist. Its weight is given as ctw, or carat total weight: every stone added together. A 5 ctw bracelet has dozens of small diamonds, not one 5 carat stone. A higher ctw at the same length means larger stones.",
          `These are the current prices of our [Classic Tennis Bracelet](/shop/round-diamond-tennis-bracelet) in 14K white gold with round lab-grown diamonds, at 7 inches:`,
          {
            table: {
              head: ["Total weight", "How it wears", "Price at 7 inches"],
              rows: (
                [
                  ["2 ctw", "Fine and light, easy to layer"],
                  ["3 ctw", "Slim, for every day"],
                  ["5 ctw", "Noticeable on its own"],
                  ["7 ctw", "Dressy, with clear sparkle across a room"],
                  ["10 ctw", "A statement piece"],
                  ["15 ctw", "The boldest we make"],
                ] as const
              ).map(([ctw, wear]) => [ctw, wear, priceOf(tennis, "14k White Gold", ctw, "7 in")]),
            },
          },
        ],
      },
      {
        heading: "How to measure your wrist",
        blocks: [
          "Wrap a soft tape measure or a strip of paper around your wrist, just below the wrist bone, where the bracelet will sit. Add a quarter of an inch for a close fit or half an inch for a looser one. It should move a little but not slide over your hand.",
          "Our diamond tennis bracelets come in 5.5 to 7.5 inches, in quarter-inch steps. Each one is made to the length you order and can't be exchanged, so measure twice. If you are buying it as a surprise, measure a bracelet they already wear.",
        ],
      },
      {
        heading: "Diamond or moissanite?",
        blocks: [
          "The Classic Tennis Bracelet comes both ways. Lab-grown diamond is set in solid 14K or 18K gold and is the one to keep for years. Moissanite is set in sterling silver, costs a fraction as much and is a good way to find out whether you enjoy wearing one. In small stones the difference in sparkle is hard to see. [How the two compare](/guides/moissanite-vs-lab-grown-diamond).",
        ],
      },
      {
        heading: "Metal and stone shape",
        blocks: [
          {
            list: [
              "14K gold is harder than 18K, so it suits a bracelet that knocks against desks and doors. 18K has a richer color.",
              "White gold makes white diamonds look brightest. Yellow and rose gold add contrast.",
              "Round stones sparkle most. [Emerald-cut](/shop/emerald-cut-diamond-tennis-bracelet) stones give a sleeker line, and [pear](/shop/pear-diamond-line-bracelet) and [heart](/shop/heart-diamond-tennis-bracelet) shapes are more decorative.",
            ],
          },
        ],
      },
      {
        heading: "Looking after it",
        blocks: [
          "Check the clasp and look along the prongs every month or so. Take the bracelet off for sport, despite the name, and for swimming and cleaning. Our [care page](/care-instructions) covers washing and storage.",
        ],
      },
    ],
    questions: [
      { question: "Why is it called a tennis bracelet?", answer: "The name comes from the tennis champion Chris Evert, whose diamond bracelet came off during a match at the US Open. Accounts differ on the year. The style is older than the name and was known as a line bracelet." },
      { question: "Can you wear a tennis bracelet every day?", answer: "Yes. A slimmer bracelet in 14K gold is the easiest to wear daily. Take it off for sport, swimming and heavy work, where it can catch or knock." },
      { question: "Should a tennis bracelet be tight or loose?", answer: "Close, but able to move. You should be able to slide a finger underneath. If it turns freely or slips over your hand, it is too long." },
    ],
    shop: [
      { label: "Tennis bracelets", href: "/bracelets" },
      { label: "Classic Tennis Bracelet", href: "/shop/round-diamond-tennis-bracelet" },
      { label: "Moissanite jewelry", href: "/moissanite" },
    ],
  },
  {
    slug: "angel-wing-necklace-meaning",
    title: "What an angel wing necklace means",
    metaTitle: "Angel Wing Necklace Meaning & How to Give One",
    description: "What angel wings stand for in jewelry, the occasions people give them for, how to give one in memory of someone, and how to choose a color and chain length.",
    published: DATE,
    updated: DATE,
    shortAnswer:
      "An angel wing necklace most often stands for protection, or for someone who has died and is still close to the person wearing it. People also wear wings for freedom, hope or a fresh start. There is no fixed rule, so the meaning is the one you give it.",
    sections: [
      {
        heading: "What people mean by it",
        blocks: [
          {
            list: [
              "Protection: the idea of a guardian angel watching over someone.",
              "Remembrance: a way to keep a parent, partner, child or friend close.",
              "Faith: angels appear in Christianity, Judaism and Islam, usually as messengers or guardians.",
              "Freedom and new starts: wings as a sign of moving on, for a graduation, a recovery or a big move.",
            ],
          },
          "Plenty of people wear wings simply because they like how they look. That is a good enough reason too.",
        ],
      },
      {
        heading: "Giving one as a gift",
        blocks: [
          "Wings suit a birthday, a graduation, a new baby or a goodbye before a long trip. A short note helps, because the person will know which meaning you had in mind.",
          "If the necklace is in memory of someone, keep the note simple and say their name. You don't need to explain the symbol. If you aren't sure the timing is right, wait: a gift like this can mean as much on a first birthday or anniversary without them as in the first weeks.",
        ],
      },
      {
        heading: "Choosing a color",
        blocks: [
          "The [Wings of Light](/wings-of-light) pieces have white diamond wings with a colored lab-grown diamond drop. None of the colors has an official meaning. These are simply ways people choose:",
          {
            list: [
              "[Pink](/shop/pink-diamond-angel-wing-necklace), in rose or white gold: warm and romantic, often picked for a daughter, mother or partner.",
              "[Blue](/shop/blue-diamond-angel-wing-necklace), in white gold: cool and calm, or the “something blue” for a wedding.",
              "[Yellow](/shop/yellow-diamond-angel-wing-necklace), in yellow or white gold: bright and cheerful, good for a celebration.",
            ],
          },
        ],
      },
      {
        heading: "Choosing a length",
        blocks: [
          "Our angel wing necklaces come on a 16, 18 or 20 inch chain. Eighteen inches is the safest choice for a gift: on most people it rests on the collarbone and works with most necklines. Choose 16 for a closer fit, or 20 to wear it over a sweater or layer it under a shorter chain.",
          `The collection starts at ${fromPrice(angelWings)}, and each piece is made to order in 2 to 4 weeks. For a fixed date, order early.`,
        ],
      },
    ],
    questions: [
      { question: "Is it bad luck to buy yourself an angel wing necklace?", answer: "No. There is no tradition that says so, and many people buy their own." },
      { question: "Is an angel wing necklace a good memorial gift?", answer: "Yes, for many people it is. Wings are a common symbol of remembrance. Choose a simple design they can wear often, and add a note that names the person." },
      { question: "Do you have to be religious to wear angel wings?", answer: "No. Some people wear them for their faith and others for a person, an idea or the design." },
    ],
    shop: [
      { label: "Wings of Light collection", href: "/wings-of-light" },
      { label: "All necklaces", href: "/necklaces" },
      { label: "Custom jewelry", href: "/custom" },
    ],
  },
];

export const GUIDES_HREF = "/guides";
export const guideHref = (g: { slug: string }) => `${GUIDES_HREF}/${g.slug}`;
export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
