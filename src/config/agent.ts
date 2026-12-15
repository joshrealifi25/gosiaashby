/**
 * AGENT SITE — single source of truth for Gosia Ashby's website.
 *
 * Everything agent-specific lives in this file (plus env vars for secrets).
 * Filled from Gosia's intake questionnaire (submitted 2026-12-13). Fields
 * still marked `TODO(confirm)` are waiting on files or answers from her.
 */

export const AGENT = {
  // ── Identity ─────────────────────────────────────────────────────────────
  name: "Gosia Ashby",
  firstName: "Gosia",
  /** Legal first name, used for matching only (LinkedIn: "Malgorzata"). */
  legalFirstName: "Malgorzata",
  /** Public-facing title shown under the name. */
  title: "REALTOR® · Broker Associate",
  /** Longer positioning line (intake: "Real Estate Advisor & Market Analyst"). */
  subtitle: "Real Estate Advisor & Market Analyst · Los Angeles",
  /** CA DRE license — drives MLS scoping and compliance text. */
  dre: "01854200",
  /**
   * CRMLS member id(s) — the most reliable key for her listings and sales.
   * Can also be set via TRESTLE_AGENT_MLS_ID. "CLW-X91642" is her TheMLS id
   * (x91642) as CRMLS carries it, confirmed on 64+ of her closings in the
   * live feed (2026-12-15). Her DRE still matches her older deals filed
   * under other association ids.
   */
  mlsMemberIds: ["CLW-X91642"] as string[],
  phone: "310.849.2973",
  phoneHref: "tel:+13108492973",
  email: "gosia@kw.com",
  /** Where contact-form leads go (LEAD_TO_EMAILS env var overrides). */
  leadEmail: "gosia@kw.com",
  /** TODO(confirm): she has professional headshots; files not received yet. */
  headshot: "/images/agent/headshot-placeholder.jpg",
  /** Languages, shown as chips on About. */
  languages: ["English", "Polish"],
  /** Year licensed / started in real estate — drives "years of experience". */
  yearStarted: 2009,

  // ── Positioning ──────────────────────────────────────────────────────────
  /** Her slogan, from the intake. */
  tagline: "Thoughtfully Represented.",
  /** Supporting line under the slogan, from the intake. */
  taglineSupport: "Experience. Market Insight. Personal Representation.",
  description:
    "Gosia Ashby is a Westside Los Angeles REALTOR® and Broker Associate with KW Westside Estates. Since 2009 she has guided buyers and sellers with deep market knowledge, strong relationships, and personal representation from first conversation through closing and beyond.",
  /** Short market line for the hero eyebrow. */
  heroMarkets: "Santa Monica · Venice · Brentwood · Pacific Palisades · The Westside",
  /** Short region name for titles and metadata. */
  region: "Westside Los Angeles",
  /** Cities served, most important first (from the intake). */
  serviceAreas: [
    "Santa Monica",
    "Venice",
    "West LA",
    "Mar Vista",
    "Marina del Rey",
    "Pacific Palisades",
    "Brentwood",
    "Westchester",
    "Palms",
    "Culver City",
    "Beverlywood",
    "Cheviot Hills",
    "Topanga",
  ],
  /** Specialties checked on the intake. */
  specialties: [
    "Luxury homes",
    "Downsizing & seniors",
    "Relocation",
    "New construction",
    "Probate & trust sales",
    "Divorce sales",
  ],
  /** Typical price range (intake). Used in copy, never as a stat. */
  priceRange: "$500K – $5M",
  /** Credentials & leadership, shown on About. Empty array hides the section. */
  credentials: [
    "Former Broker of Record for Keller Williams Santa Monica, Brentwood and Pacific Palisades, leading roughly 450 agents across multiple offices",
    "Broker Associate with KW Westside Estates",
    "In Westside real estate since 2009",
    "Degree in interior architecture and a graduate degree from ArtCenter College of Design",
    "Fluent in English and Polish",
  ],

  // ── Reviews (the /reviews page) ─────────────────────────────────────────
  /** Where clients read and leave reviews. Empty URL hides the row. */
  reviews: [
    {
      site: "Zillow",
      url: "https://www.zillow.com/profile/Gosia%20Ashby#reviews",
    },
    {
      site: "Realtor.com",
      url: "https://www.realtor.com/realestateagents/63808d62c826f462750f0d55#reviews",
    },
    {
      site: "Yelp",
      url: "https://www.yelp.com/biz/gosia-ashby-keller-williams-realty-santa-monica",
    },
    {
      site: "Google",
      // TODO(confirm): the intake gave a Google search link. Replace with her
      // Google Business Profile "write a review" link (g.page/r/…/review).
      url: "https://www.google.com/search?q=Gosia+Ashby+Keller+Williams+Santa+Monica",
    },
  ],

  // ── Brokerage (compliance — shown in footer and About on every page) ─────
  brokerage: {
    name: "KW Westside Estates",
    legalName: "KW Westside Estates",
    dre: "02325250",
    /** Required by the brokerage on every page (intake). */
    notice: "Each office is independently owned and operated.",
    address: {
      street: "1437 7th Street, Suite 250",
      city: "Santa Monica",
      state: "CA",
      zip: "90401",
      full: "1437 7th Street, Suite 250, Santa Monica, CA 90401",
    },
  },

  // ── Site ─────────────────────────────────────────────────────────────────
  /** TODO(confirm): gosiaashby.com is held by Craig Ashby; gosiaashby.net is on her GoDaddy. */
  domain: "https://www.gosiaashby.com",
  /**
   * Calendly scheduling link, e.g. "https://calendly.com/gosia-ashby/consultation".
   * When set, the contact page embeds the booking calendar and "Book a call"
   * links appear site-wide. When empty, the booking spot shows a placeholder
   * that points visitors to call or text instead.
   * TODO(confirm): she asked us to set one up. Paste the link here once it exists.
   */
  calendly: "",
  /**
   * Social profiles. Leave a value empty ("") to hide its icon everywhere.
   * Keys must stay in sync with the icon set in SiteFooter.
   */
  social: {
    facebook: "https://www.facebook.com/gosia.ashby",
    instagram: "https://www.instagram.com/gosiashby/",
    linkedin: "https://www.linkedin.com/in/malgorzata-aka-gosia-ashby-8b40035",
    youtube: "",
    twitter: "",
  },
  /**
   * Optional logo image path (dark version for the light header). When
   * empty, header and footer render the name as a serif wordmark.
   * TODO(confirm): she has a logo; files not received yet.
   */
  logo: "",
};

/** DRE digits used for MLS attribution matching. */
export const AGENT_DRE_DIGITS = AGENT.dre.replace(/\D/g, "").replace(/^0+/, "");

/** Whole years in real estate, computed so it never goes stale. */
export const YEARS_EXPERIENCE = new Date().getFullYear() - AGENT.yearStarted;
