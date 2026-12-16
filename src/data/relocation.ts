/**
 * Relocation guide content (the /relocation page).
 *
 * TODO(confirm): DRAFT copy written from general knowledge, for Gosia to
 * review. Facts are kept general on purpose (no tax rates or thresholds that
 * change year to year). She should add her own moving tips and any local
 * vendors she recommends (movers, lenders, insurance brokers).
 */

export interface LifestyleMatch {
  /** What the buyer is looking for. */
  want: string;
  /** Neighborhood slugs from src/data/neighborhoods.ts. */
  slugs: string[];
}

/** "If you want X, start with Y" — every slug must exist in neighborhoods.ts. */
export const lifestyleMatches: LifestyleMatch[] = [
  {
    want: "Walk to the beach, shops and restaurants",
    slugs: ["santa-monica", "venice", "marina-del-rey"],
  },
  {
    want: "Quiet, leafy streets and room for a family",
    slugs: ["brentwood", "cheviot-hills", "beverlywood", "pacific-palisades"],
  },
  {
    want: "A shorter commute and more space for the money",
    slugs: ["mar-vista", "westchester", "palms", "west-la"],
  },
  {
    want: "A small-city feel with its own school district",
    slugs: ["culver-city", "santa-monica"],
  },
  {
    want: "Nature, privacy and canyon living",
    slugs: ["topanga", "pacific-palisades"],
  },
];

export interface GuideTopic {
  title: string;
  body: string;
}

/** "What to know before you move" — the practical side. */
export const knowBeforeYouMove: GuideTopic[] = [
  {
    title: "Property taxes",
    body: "California's Proposition 13 sets your base property tax at about 1% of the purchase price, plus local bonds and assessments that vary by area. Increases in assessed value are capped each year while you own the home. Expect a one-time supplemental tax bill after you buy, which catches many newcomers by surprise.",
  },
  {
    title: "Home insurance",
    body: "Coverage has become harder to find in parts of California, especially in hillside and canyon areas with higher wildfire risk. Start getting quotes as soon as you're serious about a home, not after your offer is accepted. Earthquake insurance is a separate policy.",
  },
  {
    title: "Schools",
    body: "Most Westside neighborhoods inside the City of Los Angeles are served by LAUSD, while Santa Monica and Culver City run their own districts. Boundaries follow the address, not the neighborhood name, so always confirm the assigned schools for a specific home.",
  },
  {
    title: "Getting around",
    body: "Distances are short but traffic is real, so test your commute at rush hour before you commit to an area. The Metro E Line runs from Santa Monica to Downtown LA, and LAX sits right next to Westchester.",
  },
  {
    title: "Disclosures and inspections",
    body: "California sellers provide detailed disclosures, including natural hazard zones such as earthquake fault and fire hazard areas. Read them closely, and plan on a general inspection plus specialists (sewer line, roof, foundation) for older homes.",
  },
  {
    title: "Climate",
    body: "Mild all year, with cooler, foggier mornings near the coast in late spring and early summer. A mile or two inland can be noticeably warmer, which matters if you're choosing between neighborhoods.",
  },
];

/** Relocation timeline, from first call to settled in. */
export const relocationSteps: GuideTopic[] = [
  {
    title: "A planning call",
    body: "I start by learning your timing, budget, work and school needs, and how you want to live, then narrow 13 neighborhoods down to the few worth your time.",
  },
  {
    title: "Financing from afar",
    body: "Get pre-approved with a lender who knows the Los Angeles market. If you're selling a home elsewhere, I'll plan the order of sale and purchase so you're never stuck.",
  },
  {
    title: "Touring, in person or on video",
    body: "Plan a focused visit to see neighborhoods and homes in a few days, or tour live by video call with honest commentary on what the camera doesn't show.",
  },
  {
    title: "Offer, escrow and closing",
    body: "Offers, disclosures, inspections and most closing documents can be handled electronically, so you don't need to be in town for every step.",
  },
  {
    title: "Settling in",
    body: "Introductions to trusted local contractors, movers and service providers, and a neighbor to call once you've arrived.",
  },
];
