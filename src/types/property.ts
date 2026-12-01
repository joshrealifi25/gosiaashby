export interface ListingAgent {
  name: string;
  phone?: string;
  email?: string;
  license?: string;
  photo?: string;
  role?: string;
  slug?: string;
  /** Which side of a closed sale the agent was on */
  representation?: "seller" | "buyer" | "both";
}

/**
 * CRMLS listing credit (Rule 19.2.5 / IDX Standards of Practice).
 * Must render directly adjacent to price, bed/bath, sq ft or the main photo,
 * no smaller and no lighter than the property description text, and labelled
 * "Listing Agent" / "Listing Office" (never "Courtesy of").
 */
export interface ListingCredit {
  agentName?: string;
  officeName?: string;
  /** CRMLS IDXContactInfo, when the feed field is configured */
  contact?: string;
}

export interface Property {
  slug: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  priceFormatted: string;
  beds: number;
  baths: number;
  sqft: number;
  description?: string;
  image: string;
  images?: string[];
  status: "active" | "pending" | "sold";
  soldDate?: string;
  neighborhood?: string;
  features?: string[];
  agent?: ListingAgent;
  lat?: number;
  lng?: number;
  mlsNumber?: string;
  /** Present on every MLS-sourced property; absent on static fallback data */
  listingCredit?: ListingCredit;
}

export interface SoldProperty extends Property {
  status: "sold";
  soldDate: string;
  /** ISO close date, for sorting and filtering */
  closeDate?: string;
  soldPrice: number;
  soldPriceFormatted: string;
  /** Closed while the agent was at a previous brokerage (DRE advertising) */
  soldAtPriorBrokerage?: boolean;
}

export interface Listing extends Property {
  status: "active" | "pending";
  listDate?: string;
  openHouse?: string;
}
