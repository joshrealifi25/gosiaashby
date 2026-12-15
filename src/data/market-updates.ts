/**
 * Market updates — Gosia's written commentary. Add a new object at the top
 * of `posts` for each update. The live MLS numbers on /market-updates fill in
 * automatically; posts are where her analysis goes.
 *
 * `status: "draft"` posts show on previews (with a Draft label) but are
 * hidden on the production site, so nothing unreviewed goes live.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface MarketUpdate {
  slug: string;
  title: string;
  /** ISO date */
  date: string;
  excerpt: string;
  status: "draft" | "published";
  body: Block[];
}

const posts: MarketUpdate[] = [
  {
    // TODO(confirm): draft starter post for Gosia to edit or replace.
    slug: "what-moves-price-on-the-westside",
    title: "What really moves price on the Westside",
    date: "2026-12-15",
    excerpt:
      "Two homes on the same street can sell far apart. Here are the factors that matter most when pricing, or bidding on, a Westside home.",
    status: "draft",
    body: [
      {
        type: "p",
        text: "Buyers often ask why two similar-looking homes a few blocks apart sold at very different prices. Headline numbers like the median sale price are a useful starting point, but on the Westside value is shaped by details that averages can't show.",
      },
      { type: "h2", text: "Location within the neighborhood" },
      {
        type: "p",
        text: "Distance to the beach, a quiet street versus a busy one, school boundaries, and walkability to shops and transit can all move value within a single ZIP code.",
      },
      { type: "h2", text: "Land, layout and light" },
      {
        type: "p",
        text: "Lot size and shape, how a home sits on its lot, and the quality of natural light matter as much as square footage. A thoughtful floor plan can make a smaller home feel and sell like a larger one.",
      },
      { type: "h2", text: "Condition and permits" },
      {
        type: "p",
        text: "Updated systems, permitted additions and a clean inspection reduce risk for buyers, and buyers pay for reduced risk. Unpermitted work or deferred maintenance shows up in offers and in escrow.",
      },
      { type: "h2", text: "Architecture and character" },
      {
        type: "p",
        text: "From Mar Vista's modernist homes to Venice's contemporary builds and Brentwood's traditional estates, architectural integrity and design pedigree carry real weight with Westside buyers.",
      },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        text: "Good pricing starts with the right comparable sales, then adjusts for everything the comps don't capture. If you'd like a detailed look at your home or a home you're considering, reach out any time.",
      },
    ],
  },
];

/** Drafts are visible everywhere except the production deployment. */
const showDrafts = process.env.VERCEL_ENV !== "production";

export const marketUpdates = posts
  .filter((p) => p.status === "published" || showDrafts)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getMarketUpdate = (slug: string) =>
  marketUpdates.find((p) => p.slug === slug);

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
