// English edition of the deck. The shape of this object is the contract the
// other editions have to fill, see DeckContent at the bottom.
//
// In headlines, "\n" is a forced line break and "|" marks a place where a line
// is allowed to break. English never needs the second one, Japanese does.

export const en = {
  ui: {
    deckLabel: "FOMUP pitch deck",
    navLabel: "Slide navigation",
    previous: "Previous slide",
    next: "Next slide",
    goTo: (slide: number) => `Go to slide ${slide}`,
  },

  title: {
    tagline: "Feel the good foam.",
    note: "Pitch deck",
    location: "Swiss-made / USA launch",
  },

  idea: {
    eyebrow: "The idea",
    headline: "A drink you've never experienced before.",
    body: "A drink consumed entirely as foam. No alcohol, no added sugar, collagen across the range.",
  },

  shot: {
    eyebrow: "The gesture",
    headline: "The cap is the glass.",
    sub: "Flip the cap, press the head, the foam rises and fills the shot. Three seconds, no equipment, no skill, around ten shots per can.",
    alt: "Four FOMUP cans, each beside its cap filled with foam",
    cta: "Made to be filmed, and passed around the table.",
  },

  demo: {
    eyebrow: "Margarita",
    headline: "Three seconds, start to finish.",
    sub: "A Margarita foam shot poured from the can into its own cap. No bartender, no equipment, nothing to measure.",
  },

  balance: {
    eyebrow: "The positioning",
    headline: "Healthy and fun, at the same time.",
    health: {
      title: "The health side",
      points: [
        "No alcohol, in any reference",
        "No added sugar",
        "A short, readable ingredient list",
        "A controlled portion, about 2 fl oz per serve",
        "Collagen across the whole range",
      ],
    },
    pleasure: {
      title: "The pleasure side",
      points: [
        "A liquid foam that melts in the mouth",
        "A serving gesture that films itself in three seconds",
        "Indulgent flavors, not compromise flavors",
        "An object that gets shared around the table",
        "A brand that does not apologise for being alcohol-free",
      ],
    },
  },

  markets: {
    eyebrow: "Where it sits",
    headline: "Two markets, and foam in between.",
    items: [
      {
        name: "Wellness",
        line: "Clean drinks, but usually dull ones. FOMUP brings no alcohol and no added sugar without the diet tone.",
      },
      {
        name: "Mocktails",
        line: "Fun drinks, but flat liquid in a can like everyone else's. FOMUP brings the occasion and the theatre.",
      },
      {
        name: "Foam",
        line: "The one thing neither of them offers. It is the format, not the recipe, that makes the difference.",
      },
    ],
  },

  routes: {
    eyebrow: "Go to market",
    headline: "Two ways to reach people.",
    items: [
      {
        number: "01",
        name: "Consumer",
        line: "A new drinking experience, ready whenever you are.",
        points: [
          "Retail shelves and direct to consumer",
          "No alcohol, no added sugar, collagen across the range",
          "Made for parties, gifting and social moments",
        ],
      },
      {
        number: "02",
        name: "Hospitality",
        line: "Instant wow, served effortlessly.",
        points: [
          "Bars, hotels, clubs, festivals and private events",
          "Fast, consistent service with no special equipment",
          "Custom flavors and private-label opportunities",
        ],
      },
    ],
  },

  home: {
    eyebrow: "01 / Consumer",
    headline: "Chill it. Shake it. Wow.",
    sub: "No bartender. No equipment. Just smooth, flavorful foam and an entirely new experience ready in seconds.",
    flowLabel: "Four-step home flow",
    steps: [
      { number: "01", title: "Chill it", note: "Keep the can refrigerated" },
      { number: "02", title: "Flip the cap", note: "The cap is the glass" },
      { number: "03", title: "Press", note: "The foam rises and fills the shot" },
      { number: "04", title: "Share it", note: "Around ten shots per can" },
    ],
    cta: "Turn every serve into an experience.",
  },

  serve: {
    eyebrow: "02 / Hospitality",
    headline: "Faster service. Bigger impact.",
    sub: "No prep, no shaking, no wasted stock. One container feeds a whole night of service, and the bar keeps its hands free.",
    flowLabel: "Four-step service flow",
    steps: [
      { number: "01", title: "Stock it", note: "Cans on the shelf, no equipment" },
      { number: "02", title: "Chill it", note: "Straight into the fridge" },
      { number: "03", title: "Press", note: "Three seconds, no skill" },
      { number: "04", title: "Serve it", note: "The same shot every time" },
    ],
    cta: "Less preparation. More experience.",
  },

  keywords: {
    label: "FOMUP in keywords",
    words: [
      "FOAM SHOTS",
      "NO ALCOHOL",
      "NO SUGAR",
      "COLLAGEN",
      "TEXTURE",
      "SENSORIAL",
      "SHAREABLE",
      "UNFORGETTABLE",
      "HEALTHY",
      "EXPERIENCE",
      "PLAYFUL",
      "SURPRISING",
      "IRRESISTIBLE",
      "PREMIUM",
      "VIRAL",
      "READY IN SECONDS",
    ],
  },

  flavors: {
    pinacolada: {
      name: "Piña Colada",
      role: "The hero",
      note: "Pineapple and coconut. The most indulgent texture in the range.",
      occasion: "Party, pool, summer, events.",
    },
    margarita: {
      name: "Margarita",
      role: "The tart one",
      note: "Lime and salt. The closest thing here to cocktail codes.",
      occasion: "Evening, aperitif, events.",
    },
    passion: {
      name: "Passion Mango",
      role: "The tropical one",
      note: "The most aromatic of the four, and the one that melts longest.",
      occasion: "Afternoon, patio, sharing.",
    },
    blueberry: {
      name: "Blueberry Mint",
      role: "The fresh one",
      note: "Berries and mint. Maximum contrast with the hero.",
      occasion: "Everyday, retail, snacking.",
    },
  },
  flavorSize: "250 ml / 8.5 fl oz",

  lineup: {
    alt: "The four FOMUP cans: Piña Colada, Margarita, Passion Mango and Blueberry Mint",
    eyebrow: "The design",
    headline: "Made to stand out.",
    note: "Premium design with playful energy, built to be noticed and shared.",
    disclaimer: "Concept visual. Can and cap in development.",
  },

  model: {
    eyebrow: "3D model",
    headline: "Turn it around.",
    sub: "The Margarita reference in 3D, modelled from the production drawings. Drag to turn it, scroll or pinch to zoom, and take the cap off.",
    loading: "Loading the can",
    failed: "3D unavailable on this device",
    capOff: "Remove the cap",
    capOn: "Put the cap back",
  },

  // Same order as the icons in the deck: bar, hotel, nightlife, private event.
  audience: {
    eyebrow: "Where it is served",
    headline: "Wherever people gather, FOMUP stands out.",
    items: [
      { label: "Bars & restaurants", note: "A distinctive signature serve, ready in seconds" },
      { label: "Hotels & venues", note: "A premium experience with effortless preparation" },
      {
        label: "Nightlife & festivals",
        note: "Fast, consistent service with maximum visual impact",
      },
      {
        label: "Private events",
        note: "An unexpected moment guests photograph, share and remember",
      },
    ],
  },

  shift: {
    eyebrow: "The shift",
    headline: "A generation drinking differently\nand expecting more.",
    trends: [
      {
        title: "Less alcohol",
        note: "Consumers are moderating their alcohol intake without giving up social experiences.",
      },
      {
        title: "Better choices",
        note: "Demand is growing for lower-sugar, functional and alcohol-free alternatives.",
      },
      {
        title: "More experience",
        note: "Taste is no longer enough. Today's drinks must feel new, look exciting and be worth sharing.",
      },
    ],
  },

  tiers: {
    eyebrow: "Who drinks it",
    headline: "Three audiences, one product.",
    items: [
      {
        rank: "Emerging audience",
        range: "Under 21",
        note: "Gen Z. Alcohol-free, fruit and wellness collections.",
      },
      {
        rank: "Primary audience",
        range: "21 to 35",
        note: "Gen Z and young millennials. Alcoholic, alcohol-free and wellness collections.",
      },
      {
        rank: "Secondary audience",
        range: "35 and over",
        note: "Experience-seeking consumers. Premium cocktails, entertaining and wellness collections.",
      },
    ],
  },

  collab: {
    eyebrow: "Collaborations",
    headline: "Built to collaborate. Designed to stand out.",
    items: [
      {
        kind: "Spirits & beverage brands",
        note: "Co-created flavors, private-label collections and new product extensions",
      },
      {
        kind: "Hotels & restaurant groups",
        note: "Exclusive signature serves tailored to each brand or venue",
      },
      {
        kind: "Festivals & entertainment",
        note: "Branded experiences designed for high-volume service and social impact",
      },
      {
        kind: "Fashion & lifestyle brands",
        note: "Limited editions, launches and experiential activations",
      },
      {
        kind: "Creators & athletes",
        note: "Authentic collaborations connecting FOMUP with highly engaged audiences",
      },
    ],
    cta: "One innovation. Endless collaboration possibilities.",
  },

  contact: {
    eyebrow: "Let's create what's next",
    headline: "More than a drink,\na healthy celebration.",
    line: "FOMUP is a Swiss-born innovation built for the US and European markets: an alcohol-free foam shot, with no added sugar and collagen across the range.",
    ask: "Ask us for a tasting, a sample or the full range.",
    cta: "Taste it",
  },

  gate: {
    title: "Confidential",
    line: "What follows is shared in confidence: product design, packaging and positioning that are not public. By entering you agree not to copy, reproduce, photograph or pass on anything in this deck, in whole or in part, without our written consent.",
    check: "I have read and agree to the above.",
    enter: "Enter",
    shotTitle: "Please, no screenshots.",
    shotLine:
      "This project is not public yet and we are protecting it. If you need the material, ask us and we will send it to you properly.",
    shotCta: "Contact us",
    clipboard: (contact: string) => `FOMUP, confidential. Please contact us at ${contact}`,
    consentLine:
      "We would like to measure how the deck is used. Analytics only, no advertising, and nothing is loaded until you say yes.",
    decline: "Decline",
    accept: "Accept",
  },
};

export type DeckContent = typeof en;
