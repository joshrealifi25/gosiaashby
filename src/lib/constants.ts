import { AGENT } from "@/config/agent";

/**
 * SITE is derived from the agent config — edit src/config/agent.ts, not this
 * file, when instantiating the template for a new agent.
 */
export const SITE = {
  name: AGENT.name,
  tagline: AGENT.tagline,
  description: AGENT.description,
  url: AGENT.domain,
  email: AGENT.email,
  phone: AGENT.phone,
  phoneFormatted: AGENT.phone,
  phoneHref: AGENT.phoneHref,
  calendly: AGENT.calendly,
  logo: AGENT.logo,
  address: AGENT.brokerage.address,
  dre: {
    agent: AGENT.dre,
    agentDisplay: `DRE #${AGENT.dre || "pending"}`,
    brokerage: AGENT.brokerage.dre,
    brokerageDisplay: `DRE #${AGENT.brokerage.dre}`,
    disclaimer: `Information deemed reliable but not guaranteed. ${AGENT.name}, California DRE #${AGENT.dre || "pending"}. ${AGENT.brokerage.legalName}, California Department of Real Estate License #${AGENT.brokerage.dre}. ${AGENT.brokerage.notice}`,
  },
  social: AGENT.social,
  copyright: `© ${new Date().getFullYear()} ${AGENT.name}. All rights reserved.`,
} as const;

export interface NavLink {
  label: string;
  href: string;
  /** Renders as a dropdown on desktop; flattened in mobile menu + footer */
  children?: readonly { label: string; href: string }[];
}

export const NAV_LINKS: readonly NavLink[] = [
  {
    label: "Buy",
    href: "/buy",
    children: [
      { label: "Buyer's Guide", href: "/buy" },
      { label: "Relocation Guide", href: "/relocation" },
      { label: "Mortgage Calculator", href: "/mortgage-calculator" },
    ],
  },
  {
    label: "Sell",
    href: "/sell",
    children: [
      { label: "Seller's Guide", href: "/sell" },
      { label: "What's My Home Worth?", href: "/contact?interest=valuation" },
    ],
  },
  {
    label: "Properties",
    href: "/listings",
    children: [
      { label: "Search Homes", href: "/search" },
      { label: "My Listings", href: "/listings" },
      { label: "Sold", href: "/properties/sold" },
    ],
  },
  {
    label: "Neighborhoods",
    href: "/neighborhoods",
    children: [
      { label: "Neighborhood Guides", href: "/neighborhoods" },
      { label: "Market Updates", href: "/market-updates" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: `About ${AGENT.firstName}`, href: "/about" },
      { label: "Reviews", href: "/reviews" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;

/** Every leaf destination — for surfaces that need a flat list (mobile menu, footer). */
export const NAV_LINKS_FLAT: readonly { label: string; href: string }[] =
  NAV_LINKS.flatMap((l) => (l.children ? l.children : [l]));

export const ANALYTICS_EVENTS = {
  CTA_BUY_SELL: "cta_click_buy_sell",
  CTA_CONTACT: "cta_click_contact",
  PROPERTY_CLICK: "property_card_click",
  SOLD_MAP_CLICK: "sold_property_map_click",
  LEAD_SUBMIT: "lead_form_submit",
} as const;
