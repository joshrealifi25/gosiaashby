import { cache } from "react";
import type {
  Listing,
  ListingAgent,
  ListingCredit,
  SoldProperty,
} from "@/types/property";
import { listings as staticListings } from "@/data/listings";
import { AGENT as SITE_AGENT } from "@/config/agent";
import { soldProperties as staticSold } from "@/data/sold-properties";

/**
 * Trestle (Cotality, formerly CoreLogic) RESO Web API — single-agent feed.
 *
 * Adapted from the RealiFi Realty brokerage client. Instead of scoping by
 * office, every query is scoped to one agent (Gosia Ashby) on any side of
 * the deal: list, co-list, buyer or co-buyer.
 *
 * Environment variables (server only, never NEXT_PUBLIC_):
 *   TRESTLE_CLIENT_ID          API Connection client id (Trestle dashboard)
 *   TRESTLE_CLIENT_SECRET      API Connection client secret
 *                              (Trestle__ClientId / Trestle__ClientSecret, the
 *                              names used in Josh's other projects, also work)
 *   TRESTLE_AGENT_LICENSE      the agent's DRE license number (primary key)
 *   TRESTLE_AGENT_NAME         full name as it appears in CRMLS (fallback key)
 *   TRESTLE_AGENT_MLS_ID       optional: CRMLS member id(s), comma-separated
 *   TRESTLE_OFFICE_MLS_ID      optional: current office id(s), comma-separated.
 *                              Sales where she wasn't at one of these offices
 *                              are flagged soldAtPriorBrokerage.
 *   TRESTLE_IDX_CONTACT_FIELD  optional: exact Trestle name of the CRMLS
 *                              IDXContactInfo field (it is a local field and
 *                              its name must be confirmed in the metadata,
 *                              because $select on an unknown field is a 400)
 *   TRESTLE_API_BASE           optional, defaults to production
 *
 * When credentials are absent (local dev, preview builds) every getter falls
 * back to the static data in src/data/ so the site always renders.
 */

const API_BASE =
  process.env.TRESTLE_API_BASE ?? "https://api-prod.corelogic.com/trestle";
const CLIENT_ID = process.env.TRESTLE_CLIENT_ID || process.env.Trestle__ClientId;
const CLIENT_SECRET =
  process.env.TRESTLE_CLIENT_SECRET || process.env.Trestle__ClientSecret;

const list = (v: string | undefined) =>
  (v ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

// Env vars override; otherwise the identity comes from src/config/agent.ts.
const AGENT = {
  name: process.env.TRESTLE_AGENT_NAME ?? SITE_AGENT.name,
  license: process.env.TRESTLE_AGENT_LICENSE ?? SITE_AGENT.dre,
  mlsIds: list(process.env.TRESTLE_AGENT_MLS_ID ?? SITE_AGENT.mlsMemberIds.join(",")),
};
const OFFICE_IDS = list(process.env.TRESTLE_OFFICE_MLS_ID);
// Trestle exposes CRMLS's IDX contact info as the RESO field AttributionContact
// (confirmed in the Property metadata on 2026-12-15; no IDXContactInfo field).
const IDX_CONTACT_FIELD =
  process.env.TRESTLE_IDX_CONTACT_FIELD?.trim() || "AttributionContact";

const ACTIVE_REVALIDATE = 900; // 15 min
const SOLD_REVALIDATE = 3600; // 1 hour
const PULSE_REVALIDATE = 21600; // 6 h
const SOLD_PAGE_SIZE = 250;
const SOLD_MAX_PAGES = 8; // 2,000 closings, far past any one career

// Name alone is not enough: it would surface namesakes' deals. Require a
// license or MLS member id before going live.
export const isTrestleConfigured = Boolean(
  CLIENT_ID && CLIENT_SECRET && (AGENT.license || AGENT.mlsIds.length),
);

/** True when pages are rendering the bundled sample homes, not the MLS. */
export const isSampleData = !isTrestleConfigured;

interface TrestleMedia {
  MediaURL?: string;
  Order?: number;
  MediaCategory?: string;
  MediaType?: string;
}

interface TrestleProperty {
  ListingKey: string;
  ListingId?: string;
  UnparsedAddress?: string;
  StreetNumber?: string;
  StreetName?: string;
  StreetSuffix?: string;
  UnitNumber?: string;
  City?: string;
  StateOrProvince?: string;
  PostalCode?: string;
  ListPrice?: number;
  ClosePrice?: number;
  CloseDate?: string;
  StandardStatus?: string;
  PropertyType?: string;
  BedroomsTotal?: number;
  BathroomsFull?: number;
  BathroomsHalf?: number;
  BathroomsThreeQuarter?: number;
  BathroomsTotalInteger?: number;
  LivingArea?: number;
  PublicRemarks?: string;
  SubdivisionName?: string;
  MLSAreaMajor?: string;
  ListingContractDate?: string;
  ListAgentFullName?: string;
  ListAgentMlsId?: string;
  ListAgentStateLicense?: string;
  ListOfficeMlsId?: string;
  ListOfficeName?: string;
  CoListAgentFullName?: string;
  CoListAgentMlsId?: string;
  CoListAgentStateLicense?: string;
  CoListOfficeMlsId?: string;
  BuyerAgentFullName?: string;
  BuyerAgentMlsId?: string;
  BuyerAgentStateLicense?: string;
  BuyerOfficeMlsId?: string;
  CoBuyerAgentFullName?: string;
  CoBuyerAgentMlsId?: string;
  CoBuyerAgentStateLicense?: string;
  CoBuyerOfficeMlsId?: string;
  Latitude?: number;
  Longitude?: number;
  Media?: TrestleMedia[];
  [localField: string]: unknown;
}

// ---------------------------------------------------------------------------
// Auth: client-credentials token, cached in module scope until near expiry.
// ---------------------------------------------------------------------------

let tokenCache: { token: string; expiresAt: number } | null = null;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function getToken(): Promise<string> {
  if (tokenCache && Date.now() < tokenCache.expiresAt) return tokenCache.token;

  // The token endpoint is rate limited and Next.js prerenders in parallel
  // workers (each with its own module scope), so retry 429s with backoff.
  let lastStatus = 0;
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(`${API_BASE}/oidc/connect/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "client_credentials",
        client_id: CLIENT_ID!,
        client_secret: CLIENT_SECRET!,
        scope: "api",
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as {
        access_token: string;
        expires_in: number;
      };
      tokenCache = {
        token: data.access_token,
        expiresAt: Date.now() + (data.expires_in - 120) * 1000,
      };
      return tokenCache.token;
    }

    lastStatus = res.status;
    if (res.status !== 429) break;
    const retryAfter = Number(res.headers.get("retry-after"));
    const wait =
      retryAfter > 0 ? retryAfter * 1000 : 1500 * 2 ** attempt + Math.random() * 500;
    await sleep(Math.min(wait, 15000));
  }
  throw new Error(`Trestle token request failed: ${lastStatus}`);
}

// ---------------------------------------------------------------------------
// OData query helper
// ---------------------------------------------------------------------------

async function queryResource<T>(
  resource: string,
  params: Record<string, string>,
  revalidate: number,
  maxPages = 10,
): Promise<T[]> {
  const token = await getToken();
  const results: T[] = [];
  let url: string | null =
    `${API_BASE}/odata/${resource}?` + new URLSearchParams(params).toString();

  for (let page = 0; url && page < maxPages; page++) {
    const res: Response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
      next: { revalidate, tags: ["trestle"] },
    });
    if (!res.ok) {
      throw new Error(`Trestle query failed: ${res.status} ${await res.text()}`);
    }
    const data = (await res.json()) as {
      value: T[];
      "@odata.nextLink"?: string;
    };
    results.push(...data.value);
    url = data["@odata.nextLink"] ?? null;
  }
  return results;
}

const queryProperties = (
  params: Record<string, string>,
  revalidate: number,
  maxPages?: number,
): Promise<TrestleProperty[]> =>
  queryResource<TrestleProperty>("Property", params, revalidate, maxPages);

// Keep responses small (Next.js fetch cache caps entries at 2 MB).
const SELECT_FIELDS = [
  "ListingKey",
  "ListingId",
  "UnparsedAddress",
  "StreetNumber",
  "StreetName",
  "StreetSuffix",
  "UnitNumber",
  "City",
  "StateOrProvince",
  "PostalCode",
  "ListPrice",
  "ClosePrice",
  "CloseDate",
  "StandardStatus",
  "PropertyType",
  "BedroomsTotal",
  "BathroomsFull",
  "BathroomsHalf",
  "BathroomsThreeQuarter",
  "BathroomsTotalInteger",
  "LivingArea",
  "PublicRemarks",
  "SubdivisionName",
  "MLSAreaMajor",
  "ListingContractDate",
  "ListAgentFullName",
  "ListAgentMlsId",
  "ListAgentStateLicense",
  "ListOfficeMlsId",
  "ListOfficeName",
  "CoListAgentFullName",
  "CoListAgentMlsId",
  "CoListAgentStateLicense",
  "CoListOfficeMlsId",
  "BuyerAgentFullName",
  "BuyerAgentMlsId",
  "BuyerAgentStateLicense",
  "BuyerOfficeMlsId",
  "CoBuyerAgentFullName",
  "CoBuyerAgentMlsId",
  "CoBuyerAgentStateLicense",
  "CoBuyerOfficeMlsId",
  "Latitude",
  "Longitude",
  ...(IDX_CONTACT_FIELD ? [IDX_CONTACT_FIELD] : []),
].join(",");

// Sold cards don't need remarks; the detail page refetches by id.
const SOLD_SELECT = SELECT_FIELDS.split(",")
  .filter((f) => f !== "PublicRemarks")
  .join(",");

const mediaExpand = (top: number) =>
  `Media($select=MediaURL,Order,MediaCategory,MediaType;$orderby=Order;$top=${top})`;

const escapeOData = (s: string) => s.replace(/'/g, "''");

const eqAny = (fields: string[], values: string[]) =>
  fields.flatMap((f) => values.map((v) => `${f} eq '${escapeOData(v)}'`));

// ---------------------------------------------------------------------------
// Agent matching: MLS id, then DRE license, then exact name.
// ---------------------------------------------------------------------------

const licenseDigits = (s: string | undefined) =>
  (s ?? "").replace(/\D/g, "").replace(/^0+/, "");

const nameKey = (s: string | undefined) =>
  (s ?? "").toLowerCase().replace(/[^a-z]/g, "");

const LIST_SIDE = ["ListAgent", "CoListAgent"] as const;
const BUYER_SIDE = ["BuyerAgent", "CoBuyerAgent"] as const;
type SidePrefix = (typeof LIST_SIDE)[number] | (typeof BUYER_SIDE)[number];

/** OData clause matching the agent in any of the given agent slots. */
function agentClause(prefixes: readonly SidePrefix[]): string {
  const dre = licenseDigits(AGENT.license);
  // MLS rows store the license with or without leading zeros.
  const licenses = dre
    ? [...new Set([AGENT.license.trim(), dre, dre.padStart(8, "0")])]
    : [];
  const clauses = [
    ...eqAny(prefixes.map((p) => `${p}MlsId`), AGENT.mlsIds),
    ...eqAny(prefixes.map((p) => `${p}StateLicense`), licenses),
    ...eqAny(prefixes.map((p) => `${p}FullName`), AGENT.name ? [AGENT.name] : []),
  ];
  return `(${clauses.join(" or ")})`;
}

function officeOf(p: TrestleProperty, prefix: SidePrefix): string | undefined {
  const map: Record<SidePrefix, string | undefined> = {
    ListAgent: p.ListOfficeMlsId,
    CoListAgent: p.CoListOfficeMlsId,
    BuyerAgent: p.BuyerOfficeMlsId,
    CoBuyerAgent: p.CoBuyerOfficeMlsId,
  };
  return map[prefix];
}

/** Which of the given slots hold our agent. A license mismatch beats a name match. */
function isAgentIn(p: TrestleProperty, prefix: SidePrefix): boolean {
  const mlsId = p[`${prefix}MlsId`] as string | undefined;
  // Case-insensitive: the feed carries both "CLW-X91642" and "CLW-x91642".
  if (mlsId && AGENT.mlsIds.some((id) => id.toLowerCase() === mlsId.toLowerCase()))
    return true;
  const lic = licenseDigits(p[`${prefix}StateLicense`] as string | undefined);
  const dre = licenseDigits(AGENT.license);
  if (lic && dre) return lic === dre;
  const name = nameKey(p[`${prefix}FullName`] as string | undefined);
  return name !== "" && name === nameKey(AGENT.name);
}

function sidesOf(p: TrestleProperty) {
  const listSlot = LIST_SIDE.find((s) => isAgentIn(p, s));
  const buyerSlot = BUYER_SIDE.find((s) => isAgentIn(p, s));
  const representation =
    listSlot && buyerSlot
      ? ("both" as const)
      : listSlot
        ? ("seller" as const)
        : buyerSlot
          ? ("buyer" as const)
          : undefined;
  return { listSlot, buyerSlot, representation };
}

/**
 * Server-log summary of who matched, so the MLS ids and offices her deals
 * carry can be read from the build / function logs (they are public MLS
 * data, not secrets). Used to confirm her CRMLS member id and office id.
 */
const loggedSummaries = new Set<string>();

function logMatchSummary(label: string, rows: TrestleProperty[]) {
  // Once per server process: prerendering calls this for every page.
  if (loggedSummaries.has(label)) return;
  loggedSummaries.add(label);
  const ids = new Map<string, number>();
  const offices = new Map<string, number>();
  let byName = 0;
  for (const p of rows) {
    for (const prefix of [...LIST_SIDE, ...BUYER_SIDE]) {
      if (!isAgentIn(p, prefix)) continue;
      const id = (p[`${prefix}MlsId`] as string | undefined) ?? "(none)";
      ids.set(id, (ids.get(id) ?? 0) + 1);
      const office = officeOf(p, prefix) ?? "(none)";
      offices.set(office, (offices.get(office) ?? 0) + 1);
      if (!licenseDigits(p[`${prefix}StateLicense`] as string | undefined)) byName++;
    }
  }
  const fmt = (m: Map<string, number>) =>
    [...m].map(([k, n]) => `${k}×${n}`).join(", ") || "none";
  console.log(
    `[trestle] ${label}: ${rows.length} rows; her MLS ids: ${fmt(ids)}; offices: ${fmt(offices)}; name-only matches: ${byName}`,
  );
}

let idxFieldProbed = false;

/**
 * Until TRESTLE_IDX_CONTACT_FIELD is set, look up candidate names for the
 * CRMLS IDXContactInfo local field in the Property metadata and log them,
 * once per server process.
 */
async function probeIdxContactField() {
  if (IDX_CONTACT_FIELD || idxFieldProbed) return;
  idxFieldProbed = true;
  try {
    const token = await getToken();
    const res = await fetch(`${API_BASE}/odata/$metadata`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) {
      console.log(`[trestle] metadata probe: HTTP ${res.status}`);
      return;
    }
    const xml = await res.text();
    const start = xml.indexOf('<EntityType Name="Property"');
    const end = xml.indexOf("</EntityType>", start);
    const body = start >= 0 ? xml.slice(start, end) : xml;
    const names = [...body.matchAll(/<Property Name="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((n) => /idx|contact/i.test(n));
    console.log(`[trestle] metadata probe: IDX/contact fields: ${names.join(", ") || "none"}`);
  } catch (err) {
    console.log("[trestle] metadata probe failed:", err);
  }
}

// ---------------------------------------------------------------------------
// RESO → site model mapping
// ---------------------------------------------------------------------------

const FALLBACK_IMAGE = "/images/properties/placeholder.jpg";

const formatUsd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

function kebab(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function buildAddress(p: TrestleProperty): string {
  if (p.UnparsedAddress) return p.UnparsedAddress.split(",")[0].trim();
  return [p.StreetNumber, p.StreetName, p.StreetSuffix, p.UnitNumber ? `#${p.UnitNumber}` : ""]
    .filter(Boolean)
    .join(" ")
    .trim();
}

function sortedPhotos(p: TrestleProperty): string[] {
  // MediaCategory is null across the CRMLS feed, so filter on the media type
  // (or the PHOTO- URL pattern) to keep PDFs out of the gallery.
  return (p.Media ?? [])
    .filter(
      (m) =>
        m.MediaURL &&
        (/jpe?g|png|webp|gif/i.test(m.MediaType ?? "") || /\/PHOTO-/i.test(m.MediaURL)),
    )
    .sort(
      (a, b) =>
        (a.Order ?? 0) - (b.Order ?? 0) ||
        (a.MediaURL ?? "").localeCompare(b.MediaURL ?? ""),
    )
    .map((m) => m.MediaURL!);
}

function baths(p: TrestleProperty): number {
  // Match the MLS-displayed total; three-quarter baths are common in CRMLS.
  if (p.BathroomsTotalInteger != null) return p.BathroomsTotalInteger;
  if (p.BathroomsFull != null) {
    return p.BathroomsFull + (p.BathroomsThreeQuarter ?? 0) + (p.BathroomsHalf ?? 0) * 0.5;
  }
  return 0;
}

const isLease = (p: TrestleProperty) =>
  (p.PropertyType ?? "").toLowerCase().includes("lease");

function listingCredit(p: TrestleProperty): ListingCredit {
  const contact = IDX_CONTACT_FIELD ? p[IDX_CONTACT_FIELD] : undefined;
  return {
    agentName: p.ListAgentFullName,
    officeName: p.ListOfficeName,
    contact: typeof contact === "string" && contact.trim() ? contact.trim() : undefined,
  };
}

function ourAgent(representation?: ListingAgent["representation"]): ListingAgent {
  return {
    name: AGENT.name,
    license: AGENT.license ? `DRE #${AGENT.license}` : undefined,
    representation,
  };
}

function mapCommon(p: TrestleProperty) {
  const address = buildAddress(p);
  const photos = sortedPhotos(p);
  const price = p.ListPrice ?? 0;
  return {
    slug: `${kebab(address)}-${p.ListingId ?? p.ListingKey}`,
    address,
    city: p.City ?? "",
    state: p.StateOrProvince ?? "CA",
    zip: p.PostalCode ?? "",
    price,
    priceFormatted: isLease(p) ? `${formatUsd(price)}/month` : formatUsd(price),
    beds: p.BedroomsTotal ?? 0,
    baths: baths(p),
    sqft: p.LivingArea ?? 0,
    description: p.PublicRemarks,
    image: photos[0] ?? FALLBACK_IMAGE,
    images: photos.length > 0 ? photos : undefined,
    neighborhood: p.SubdivisionName || p.MLSAreaMajor || p.City,
    lat: p.Latitude ?? undefined,
    lng: p.Longitude ?? undefined,
    mlsNumber: p.ListingId,
    listingCredit: listingCredit(p),
  };
}

function mapListing(p: TrestleProperty): Listing {
  const status = p.StandardStatus === "Active" ? "active" : "pending";
  return {
    ...mapCommon(p),
    status,
    listDate: p.ListingContractDate,
    agent: ourAgent("seller"),
  };
}

function mapSold(p: TrestleProperty): SoldProperty {
  const common = mapCommon(p);
  const soldPrice = p.ClosePrice ?? p.ListPrice ?? 0;
  const formatted = isLease(p) ? `${formatUsd(soldPrice)}/month` : formatUsd(soldPrice);
  const { listSlot, buyerSlot, representation } = sidesOf(p);
  const offices = [listSlot && officeOf(p, listSlot), buyerSlot && officeOf(p, buyerSlot)];
  const atCurrentOffice = OFFICE_IDS.length
    ? offices.some((o) => o && OFFICE_IDS.includes(o))
    : true;
  return {
    ...common,
    status: "sold",
    closeDate: p.CloseDate,
    soldDate: p.CloseDate
      ? new Date(`${p.CloseDate.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
      : "",
    soldPrice,
    soldPriceFormatted: formatted,
    price: soldPrice,
    priceFormatted: formatted,
    agent: ourAgent(representation),
    soldAtPriorBrokerage: !atCurrentOffice || undefined,
  };
}

// ---------------------------------------------------------------------------
// Public data getters: MLS-backed with static fallback.
// ---------------------------------------------------------------------------

/**
 * StandardStatus values shown as "for sale". ActiveUnderContract is how
 * CRMLS reports backup-offer listings; Coming Soon is left out on purpose
 * (IDX display of Coming Soon is restricted, confirm with CRMLS before
 * adding it).
 */
const ACTIVE_STATUSES = ["Active", "ActiveUnderContract", "Pending"];

/** Her current listings (list or co-list side), highest price first. */
export const getActiveListings = cache(async (): Promise<Listing[]> => {
  if (!isTrestleConfigured) return staticListings;
  try {
    const status = ACTIVE_STATUSES.map((s) => `StandardStatus eq '${s}'`).join(" or ");
    const rows = await queryProperties(
      {
        $filter: `(${status}) and ${agentClause(LIST_SIDE)}`,
        $select: SELECT_FIELDS,
        $expand: mediaExpand(24),
        $orderby: "ListPrice desc",
        $top: "100",
      },
      ACTIVE_REVALIDATE,
    );
    await probeIdxContactField();
    // Drop name matches that belong to a different licensee.
    const mine = rows.filter((p) => sidesOf(p).listSlot);
    logMatchSummary("active", mine);
    return mine.map(mapListing);
  } catch (err) {
    // Once live, never show sample homes as hers: an outage shows the empty
    // state instead.
    console.error("[trestle] active listings failed:", err);
    return [];
  }
});

/**
 * Every closing where she was on either side, newest first, no date window.
 * Paged with $skip so each cached response stays under the 2 MB cap.
 * Returns static data only when the MLS can't be reached; an empty MLS
 * result is returned as-is so the page can show an honest empty state.
 */
export const getSoldProperties = cache(async (): Promise<SoldProperty[]> => {
  if (!isTrestleConfigured) return staticSold;
  try {
    const filter = `StandardStatus eq 'Closed' and ${agentClause([...LIST_SIDE, ...BUYER_SIDE])}`;
    const rows: TrestleProperty[] = [];
    for (let page = 0; page < SOLD_MAX_PAGES; page++) {
      const batch = await queryProperties(
        {
          $filter: filter,
          $select: SOLD_SELECT,
          // Not 1: the first media item is sometimes a PDF or floor plan,
          // which sortedPhotos drops, leaving the card with no photo.
          $expand: mediaExpand(6),
          $orderby: "CloseDate desc",
          $top: String(SOLD_PAGE_SIZE),
          $skip: String(page * SOLD_PAGE_SIZE),
        },
        SOLD_REVALIDATE,
        1,
      );
      rows.push(...batch);
      if (batch.length < SOLD_PAGE_SIZE) break;
    }
    const seen = new Set<string>();
    const mine = rows.filter((p) => {
      if (seen.has(p.ListingKey)) return false;
      seen.add(p.ListingKey);
      return Boolean(sidesOf(p).representation);
    });
    logMatchSummary("sold", mine);
    return mine.map(mapSold);
  } catch (err) {
    console.error("[trestle] sold properties failed:", err);
    return [];
  }
});

export const getAllProperties = cache(
  async (): Promise<(Listing | SoldProperty)[]> => {
    const [active, sold] = await Promise.all([getActiveListings(), getSoldProperties()]);
    return [...active, ...sold];
  },
);

/**
 * Detail lookup by slug. Sold cards are fetched without remarks and with one
 * photo, so a match is refetched by MLS number for the full record.
 */
export async function findPropertyBySlug(
  slug: string,
): Promise<Listing | SoldProperty | undefined> {
  const all = await getAllProperties();
  const hit = all.find((p) => p.slug === slug);
  if (hit && hit.status !== "sold") return hit;
  return (await fetchDealBySlug(slug)) ?? hit;
}

const fetchDealBySlug = cache(
  async (slug: string): Promise<Listing | SoldProperty | undefined> => {
    if (!isTrestleConfigured) return undefined;
    const id = slug.slice(slug.lastIndexOf("-") + 1);
    if (!/^[A-Za-z0-9]+$/.test(id)) return undefined;
    try {
      const rows = await queryProperties(
        {
          $filter: `(ListingId eq '${id}' or ListingKey eq '${id}') and ${agentClause([...LIST_SIDE, ...BUYER_SIDE])}`,
          $select: SELECT_FIELDS,
          $expand: mediaExpand(24),
          $top: "5",
        },
        SOLD_REVALIDATE,
        1,
      );
      const p = rows.find((r) => sidesOf(r).representation);
      if (!p) return undefined;
      const mapped = p.StandardStatus === "Closed" ? mapSold(p) : mapListing(p);
      return mapped.slug === slug ? mapped : undefined;
    } catch (err) {
      console.error(`[trestle] deal lookup failed for ${slug}:`, err);
      return undefined;
    }
  },
);

// ---------------------------------------------------------------------------
// Market pulse: whole-market 30-day stats for a city (neighborhood pages).
// ---------------------------------------------------------------------------

export interface MarketPulse {
  activeNow: number;
  newLast30: number;
  soldLast30: number;
  medianSoldPrice: number | null;
  medianDaysOnMarket: number | null;
}

async function countWhere(filter: string): Promise<number> {
  const token = await getToken();
  const url =
    `${API_BASE}/odata/Property?` +
    new URLSearchParams({ $filter: filter, $count: "true", $top: "0" });
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
    next: { revalidate: PULSE_REVALIDATE, tags: ["trestle"] },
  });
  if (!res.ok) throw new Error(`Trestle count failed: ${res.status}`);
  const data = (await res.json()) as { "@odata.count"?: number };
  return data["@odata.count"] ?? 0;
}

const median = (xs: number[]) =>
  xs.length === 0
    ? null
    : xs.length % 2 === 0
      ? Math.round((xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2)
      : xs[Math.floor(xs.length / 2)];

/** An area for market stats: any mix of MLS city names and ZIP codes. */
export interface PulseArea {
  /** Used in logs only */
  label: string;
  cities?: readonly string[];
  zips?: readonly string[];
}

/** Whole-market 30-day stats for a city (kept for existing callers). */
export async function getMarketPulse(city: string): Promise<MarketPulse | null> {
  return getAreaPulse({ label: city, cities: [city] });
}

/**
 * Whole-market (all brokerages) 30-day stats for an area. LA neighborhoods
 * like Venice or Mar Vista share City = "Los Angeles" in the MLS, so they are
 * matched by ZIP code instead.
 */
export const getAreaPulse = cache(async (area: PulseArea): Promise<MarketPulse | null> => {
  if (!isTrestleConfigured) return null;
  const clauses = [
    ...(area.cities ?? []).map((c) => `City eq '${escapeOData(c.trim())}'`),
    ...(area.zips ?? []).map((z) => `PostalCode eq '${escapeOData(z.trim())}'`),
  ];
  if (clauses.length === 0) return null;
  const city = area.label;
  try {
    const cityEq = `(${clauses.join(" or ")}) and PropertyType eq 'Residential'`;
    const since = new Date(Date.now() - 30 * 86_400_000).toISOString().replace(/\.\d{3}Z$/, "Z");
    const sinceDate = since.slice(0, 10);
    const closed = `${cityEq} and StandardStatus eq 'Closed' and CloseDate ge ${sinceDate}`;

    const [activeNow, newLast30, soldLast30, soldRows] = await Promise.all([
      countWhere(`${cityEq} and StandardStatus eq 'Active'`),
      countWhere(`${cityEq} and StandardStatus eq 'Active' and OriginalEntryTimestamp ge ${since}`),
      countWhere(closed),
      queryResource<{ ClosePrice?: number; CloseDate?: string; ListingContractDate?: string }>(
        "Property",
        { $filter: closed, $select: "ClosePrice,CloseDate,ListingContractDate", $top: "300" },
        PULSE_REVALIDATE,
      ),
    ]);

    const prices = soldRows
      .map((r) => r.ClosePrice ?? 0)
      .filter((p) => p >= 100_000)
      .sort((a, b) => a - b);
    const doms = soldRows
      .filter((r) => r.CloseDate && r.ListingContractDate)
      .map((r) =>
        Math.round(
          (new Date(r.CloseDate!).getTime() - new Date(r.ListingContractDate!).getTime()) /
            86_400_000,
        ),
      )
      .filter((d) => d >= 0 && d < 730)
      .sort((a, b) => a - b);

    return {
      activeNow,
      newLast30,
      soldLast30,
      medianSoldPrice: median(prices),
      medianDaysOnMarket: median(doms),
    };
  } catch (err) {
    console.error(`[trestle] market pulse failed for ${city}:`, err);
    return null;
  }
});

// ---------------------------------------------------------------------------
// Track-record stats — derived from the MLS, never typed by hand.
// ---------------------------------------------------------------------------

export interface AgentStat {
  end: number;
  prefix: string;
  suffix: string;
  label: string;
}

const compact = (n: number): { end: number; suffix: string } =>
  n >= 1_000_000_000
    ? { end: Math.round(n / 100_000_000) / 10, suffix: "B" }
    : n >= 1_000_000
      ? { end: Math.round(n / 100_000) / 10, suffix: "M" }
      : { end: Math.round(n / 1000), suffix: "K" };

const STATS_LOOKBACK_MONTHS = 36;

/** Stats for the last STATS_LOOKBACK_MONTHS months of closings + current actives. */
export const getAgentStats = cache(async (): Promise<AgentStat[]> => {
  const [active, sold] = await Promise.all([
    getActiveListings(),
    getSoldProperties(),
  ]);
  // Leases record monthly rent as the close price — keep them out of volume.
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - STATS_LOOKBACK_MONTHS);
  const recent = sold.filter(
    (p) => !p.closeDate || new Date(p.closeDate) >= cutoff,
  );
  const sales = recent.filter((p) => !p.soldPriceFormatted.endsWith("/month"));
  const volume = sales.reduce((sum, p) => sum + p.soldPrice, 0);
  const avg = sales.length ? volume / sales.length : 0;
  const years = STATS_LOOKBACK_MONTHS / 12;
  const v = compact(volume);
  const a = compact(avg);
  return [
    { end: v.end, prefix: "$", suffix: v.suffix, label: `Sales Volume · ${years} Yrs` },
    { end: recent.length, prefix: "", suffix: "", label: `Homes Closed · ${years} Yrs` },
    { end: a.end, prefix: "$", suffix: a.suffix, label: "Average Sale Price" },
    { end: active.length, prefix: "", suffix: "", label: "Active Listings" },
  ];
});

// ---------------------------------------------------------------------------
// Home search: the whole IDX feed (every brokerage), not just her deals.
// ---------------------------------------------------------------------------

export type HomeType = "any" | "house" | "condo";
export type SearchSort = "newest" | "price-asc" | "price-desc";

export interface SearchCriteria {
  cities?: readonly string[];
  zips?: readonly string[];
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  minBaths?: number;
  homeType?: HomeType;
  sort?: SearchSort;
  /** 0-based */
  page?: number;
}

export interface SearchResult {
  homes: Listing[];
  total: number;
  pageSize: number;
}

export const SEARCH_PAGE_SIZE = 24;
const SEARCH_REVALIDATE = 900;

// Cards and map pins only; the detail page fetches the full record.
const SEARCH_SELECT = [
  "ListingKey",
  "ListingId",
  "UnparsedAddress",
  "StreetNumber",
  "StreetName",
  "StreetSuffix",
  "UnitNumber",
  "City",
  "StateOrProvince",
  "PostalCode",
  "ListPrice",
  "StandardStatus",
  "PropertyType",
  "BedroomsTotal",
  "BathroomsFull",
  "BathroomsHalf",
  "BathroomsThreeQuarter",
  "BathroomsTotalInteger",
  "LivingArea",
  "SubdivisionName",
  "MLSAreaMajor",
  "ListingContractDate",
  "ListAgentFullName",
  "ListOfficeName",
  "Latitude",
  "Longitude",
  ...(IDX_CONTACT_FIELD ? [IDX_CONTACT_FIELD] : []),
].join(",");

const SUBTYPES: Record<Exclude<HomeType, "any">, string[]> = {
  house: ["SingleFamilyResidence"],
  condo: ["Condominium", "Townhouse"],
};

const SORTS: Record<SearchSort, string> = {
  newest: "ListingContractDate desc,ListingKey desc",
  "price-asc": "ListPrice asc,ListingKey asc",
  "price-desc": "ListPrice desc,ListingKey desc",
};

/** A listing from someone else's book: no "her" agent block, credit only. */
function mapSearchHome(p: TrestleProperty): Listing {
  const common = mapCommon(p);
  return {
    ...common,
    // Search homes live under /homes, keyed by MLS number.
    slug: `${kebab(common.address)}-${p.ListingId ?? p.ListingKey}`,
    status: p.StandardStatus === "Active" ? "active" : "pending",
    listDate: p.ListingContractDate,
  };
}

function searchFilter(c: SearchCriteria): string {
  // Sale listings only; leases share PropertyType = "ResidentialLease".
  // The CRMLS IDX feed already leaves out listings whose sellers opted out
  // of internet display, so no extra display-flag filter is needed here.
  const parts = ["StandardStatus eq 'Active'", "PropertyType eq 'Residential'"];
  const area = [
    ...(c.cities ?? []).map((x) => `City eq '${escapeOData(x)}'`),
    ...(c.zips ?? []).map((z) => `PostalCode eq '${escapeOData(z)}'`),
  ];
  if (area.length) parts.push(`(${area.join(" or ")})`);
  if (c.minPrice) parts.push(`ListPrice ge ${Math.floor(c.minPrice)}`);
  if (c.maxPrice) parts.push(`ListPrice le ${Math.floor(c.maxPrice)}`);
  if (c.minBeds) parts.push(`BedroomsTotal ge ${Math.floor(c.minBeds)}`);
  if (c.minBaths) parts.push(`BathroomsTotalInteger ge ${Math.floor(c.minBaths)}`);
  if (c.homeType && c.homeType !== "any") {
    const sub = SUBTYPES[c.homeType].map((s) => `PropertySubType eq '${s}'`);
    parts.push(`(${sub.join(" or ")})`);
  }
  return parts.join(" and ");
}

/** Sample-mode search over the static listings, so previews still work. */
function searchSamples(c: SearchCriteria): SearchResult {
  const homes = staticListings.filter(
    (h) =>
      (!c.minPrice || h.price >= c.minPrice) &&
      (!c.maxPrice || h.price <= c.maxPrice) &&
      (!c.minBeds || h.beds >= c.minBeds) &&
      (!c.minBaths || h.baths >= c.minBaths),
  );
  return { homes, total: homes.length, pageSize: SEARCH_PAGE_SIZE };
}

/** Active homes for sale across the MLS that match the criteria. */
export const searchHomes = cache(
  async (c: SearchCriteria): Promise<SearchResult | null> => {
    if (!isTrestleConfigured) return searchSamples(c);
    try {
      const token = await getToken();
      const page = Math.max(0, Math.floor(c.page ?? 0));
      const url =
        `${API_BASE}/odata/Property?` +
        new URLSearchParams({
          $filter: searchFilter(c),
          $select: SEARCH_SELECT,
          $expand: mediaExpand(6),
          $orderby: SORTS[c.sort ?? "newest"],
          $top: String(SEARCH_PAGE_SIZE),
          $skip: String(page * SEARCH_PAGE_SIZE),
          $count: "true",
        });
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/json" },
        next: { revalidate: SEARCH_REVALIDATE, tags: ["trestle"] },
      });
      if (!res.ok) {
        throw new Error(`Trestle search failed: ${res.status} ${await res.text()}`);
      }
      const data = (await res.json()) as {
        value: TrestleProperty[];
        "@odata.count"?: number;
      };
      return {
        homes: data.value.map(mapSearchHome),
        total: data["@odata.count"] ?? data.value.length,
        pageSize: SEARCH_PAGE_SIZE,
      };
    } catch (err) {
      console.error("[trestle] home search failed:", err);
      return null;
    }
  },
);

/** One home from the search, by the MLS number at the end of its slug. */
export const getSearchHome = cache(
  async (slug: string): Promise<Listing | undefined> => {
    const id = slug.slice(slug.lastIndexOf("-") + 1);
    if (!/^[A-Za-z0-9]+$/.test(id)) return undefined;
    if (!isTrestleConfigured) {
      return staticListings.find((h) => h.slug === slug);
    }
    try {
      const status = ACTIVE_STATUSES.map((s) => `StandardStatus eq '${s}'`).join(" or ");
      const rows = await queryProperties(
        {
          $filter: `(ListingId eq '${id}' or ListingKey eq '${id}') and (${status}) and PropertyType eq 'Residential'`,
          $select: SELECT_FIELDS,
          $expand: mediaExpand(24),
          $top: "2",
        },
        SEARCH_REVALIDATE,
        1,
      );
      if (!rows[0]) return undefined;
      const home = mapSearchHome(rows[0]);
      // Her own listing keeps her "Listed By" block.
      if (sidesOf(rows[0]).listSlot) home.agent = ourAgent("seller");
      return home.slug === slug ? home : undefined;
    } catch (err) {
      console.error(`[trestle] home lookup failed for ${slug}:`, err);
      return undefined;
    }
  },
);
