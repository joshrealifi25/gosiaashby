/**
 * AGENT SITE — single source of truth for Gosia Ashby's website.
 *
 * Everything agent-specific lives in this file (plus env vars for secrets).
 *
 * ⚠️ DRAFT VALUES: every field marked `TODO(confirm)` is a placeholder or a
 * guess made for v1 and must be confirmed with Gosia before launch.
 */

export const AGENT = {
  // ── Identity ─────────────────────────────────────────────────────────────
  name: "Gosia Ashby",
  firstName: "Gosia",
  /** Public-facing title shown under the name. TODO(confirm) */
  title: "Realtor®",
  /**
   * CA DRE license, digits only — drives MLS scoping and compliance text.
   * TODO(confirm): empty until Gosia's DRE number is provided. While empty
   * (and no MLS member id is set) the site shows sample listings only.
   */
  dre: "",
  /**
   * CRMLS member id(s) — the most reliable key for the agent's listings and sales.
   * Can also be set via TRESTLE_AGENT_MLS_ID. TODO(confirm)
   */
  mlsMemberIds: [] as string[],
  phone: "(000) 000-0000", // TODO(confirm)
  phoneHref: "tel:+10000000000", // TODO(confirm)
  email: "hello@example.com", // TODO(confirm)
  /** TODO(confirm): placeholder silhouette until a real headshot arrives. */
  headshot: "/images/agent/headshot-placeholder.jpg",
  /** Languages, shown as chips on About. Empty array to hide. TODO(confirm) */
  languages: [] as string[],

  // ── Positioning (draft copy — TODO(confirm)) ─────────────────────────────
  tagline: "Clear advice for buying and selling in Southern California.",
  description:
    "Gosia Ashby is a Southern California Realtor® helping buyers and sellers move with clear advice, careful preparation, and steady negotiation from first conversation to closing.",
  /** Short market line for the hero eyebrow. TODO(confirm) */
  heroMarkets: "Southern California",
  /** Marquee strip of markets/neighborhoods served. TODO(confirm) */
  serviceAreas: [
    "Southern California",
    "Los Angeles County",
    "Orange County",
    "Your Neighborhood",
  ],
  /** Credentials & honors, shown on About. Empty array hides the section. */
  credentials: [] as string[],

  // ── Brokerage (compliance — shown in footer and About on every page) ─────
  brokerage: {
    name: "Brokerage Name", // TODO(confirm)
    legalName: "Brokerage Name, Inc.", // TODO(confirm)
    dre: "00000000", // TODO(confirm)
    address: {
      street: "Street Address", // TODO(confirm)
      city: "City",
      state: "CA",
      zip: "00000",
      full: "Street Address, City, CA 00000",
    },
  },

  // ── Site ─────────────────────────────────────────────────────────────────
  /** TODO(confirm): final domain. */
  domain: "https://www.gosiaashby.com",
  /** Scheduling link for "book a consultation" CTAs. Empty hides the link. */
  calendly: "",
  /**
   * Social profiles. Leave a value empty ("") to hide its icon everywhere.
   * Keys must stay in sync with the icon set in SiteFooter.
   */
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    twitter: "",
  },
  /**
   * Optional logo image path (white version for dark headers). When empty,
   * the header and footer render the agent's name as a text wordmark.
   */
  logo: "",
};

/** DRE digits used for MLS attribution matching. */
export const AGENT_DRE_DIGITS = AGENT.dre.replace(/\D/g, "").replace(/^0+/, "");
