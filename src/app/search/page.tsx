import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { ResultsMap } from "@/components/search/ResultsMap";
import type { MapHome } from "@/components/search/types";
import { AGENT } from "@/config/agent";
import { neighborhoods } from "@/data/neighborhoods";
import {
  isSampleData,
  searchHomes,
  type HomeType,
  type SearchSort,
} from "@/lib/trestle";

export const metadata: Metadata = {
  title: "Search Westside Homes for Sale",
  description: `Search homes for sale across Westside Los Angeles with ${AGENT.name}.`,
  alternates: { canonical: "/search" },
};

type Params = Record<string, string | string[] | undefined>;

const PRICE_STEPS = [
  500_000, 750_000, 1_000_000, 1_250_000, 1_500_000, 2_000_000, 2_500_000,
  3_000_000, 4_000_000, 5_000_000, 7_500_000, 10_000_000,
];
const shortUsd = (n: number) =>
  n >= 1_000_000 ? `$${n / 1_000_000}M` : `$${Math.round(n / 1000)}K`;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const num = (v: string) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

function parse(sp: Params) {
  const area = one(sp.area);
  const homeType = (["house", "condo"].includes(one(sp.type)) ? one(sp.type) : "any") as HomeType;
  const sort = (["price-asc", "price-desc"].includes(one(sp.sort)) ? one(sp.sort) : "newest") as SearchSort;
  return {
    area: neighborhoods.some((n) => n.slug === area) ? area : "",
    minPrice: num(one(sp.min)),
    maxPrice: num(one(sp.max)),
    minBeds: num(one(sp.beds)),
    minBaths: num(one(sp.baths)),
    homeType,
    sort,
    page: Math.max(0, (num(one(sp.page)) ?? 1) - 1),
  };
}

const fieldLabel = "block text-[11px] tracking-[0.14em] uppercase text-rf-muted mb-2";
const fieldInput =
  "w-full bg-transparent border-b border-rf-border py-2.5 text-rf-text focus:border-rf-accent outline-none transition-colors";

export default async function SearchPage({ searchParams }: { searchParams: Promise<Params> }) {
  const sp = await searchParams;
  const q = parse(sp);

  // No area picked = every neighborhood she serves.
  const areas = q.area ? neighborhoods.filter((n) => n.slug === q.area) : neighborhoods;
  const result = await searchHomes({
    cities: areas.flatMap((n) => n.mls.cities ?? []),
    zips: areas.flatMap((n) => n.mls.zips),
    minPrice: q.minPrice,
    maxPrice: q.maxPrice,
    minBeds: q.minBeds,
    minBaths: q.minBaths,
    homeType: q.homeType,
    sort: q.sort,
    page: q.page,
  });

  const homes = result?.homes ?? [];
  const total = result?.total ?? 0;
  const pages = result ? Math.max(1, Math.ceil(total / result.pageSize)) : 1;
  const hrefFor = (slug: string) => `/homes/${slug}`;
  const pins: MapHome[] = homes
    .filter((h) => typeof h.lat === "number" && typeof h.lng === "number")
    .map((h) => ({
      href: hrefFor(h.slug),
      lat: h.lat!,
      lng: h.lng!,
      price: h.priceFormatted,
      address: h.address,
      image: h.image,
      beds: h.beds,
      baths: h.baths,
    }));

  const pageHref = (page: number) => {
    const next = new URLSearchParams();
    for (const [k, v] of Object.entries(sp)) {
      const val = one(v);
      if (val && k !== "page") next.set(k, val);
    }
    if (page > 1) next.set("page", String(page));
    const s = next.toString();
    return s ? `/search?${s}` : "/search";
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageSection className="bg-rf-page" width="full" hero>
          <p className="rf-eyebrow text-rf-accent mb-6">Home Search</p>
          <h1 className="rf-display text-rf-heading max-w-4xl mb-6">Find your place on the Westside.</h1>
          <p className="rf-body text-rf-muted max-w-2xl mb-12">
            Every home for sale in the MLS across the neighborhoods I serve, updated
            throughout the day. See something you like? I&apos;m happy to set up a
            private showing.
          </p>

          <form method="get" action="/search" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-6 items-end">
            <div className="col-span-2 md:col-span-2 lg:col-span-2">
              <label htmlFor="s-area" className={fieldLabel}>Neighborhood</label>
              <select id="s-area" name="area" defaultValue={q.area} className={fieldInput}>
                <option value="">All Westside</option>
                {neighborhoods.map((n) => (
                  <option key={n.slug} value={n.slug}>{n.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="s-min" className={fieldLabel}>Min price</label>
              <select id="s-min" name="min" defaultValue={q.minPrice ?? ""} className={fieldInput}>
                <option value="">No min</option>
                {PRICE_STEPS.map((p) => <option key={p} value={p}>{shortUsd(p)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="s-max" className={fieldLabel}>Max price</label>
              <select id="s-max" name="max" defaultValue={q.maxPrice ?? ""} className={fieldInput}>
                <option value="">No max</option>
                {PRICE_STEPS.map((p) => <option key={p} value={p}>{shortUsd(p)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="s-beds" className={fieldLabel}>Beds</label>
              <select id="s-beds" name="beds" defaultValue={q.minBeds ?? ""} className={fieldInput}>
                <option value="">Any</option>
                {[1, 2, 3, 4, 5].map((b) => <option key={b} value={b}>{b}+</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="s-baths" className={fieldLabel}>Baths</label>
              <select id="s-baths" name="baths" defaultValue={q.minBaths ?? ""} className={fieldInput}>
                <option value="">Any</option>
                {[1, 2, 3, 4].map((b) => <option key={b} value={b}>{b}+</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="s-type" className={fieldLabel}>Type</label>
              <select id="s-type" name="type" defaultValue={q.homeType} className={fieldInput}>
                <option value="any">All homes</option>
                <option value="house">Houses</option>
                <option value="condo">Condos &amp; townhomes</option>
              </select>
            </div>
            <input type="hidden" name="sort" value={q.sort} />
            <div className="col-span-2 md:col-span-4 lg:col-span-7 flex flex-wrap gap-4 items-center">
              <button type="submit" className="rf-btn-solid">Search</button>
              <Link href="/search" className="rf-btn-text">Clear</Link>
            </div>
          </form>
        </PageSection>

        <PageSection className="bg-rf-surface" width="full">
          {result === null ? (
            <p className="rf-body text-rf-muted">
              Search is taking a break right now. Please try again in a few minutes, or
              call {AGENT.firstName} at <a href={AGENT.phoneHref} className="underline">{AGENT.phone}</a>.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
                <p className="rf-body">
                  <span className="font-serif text-2xl text-rf-heading">{total.toLocaleString()}</span>{" "}
                  {total === 1 ? "home" : "homes"} for sale
                  {isSampleData && <span className="text-rf-muted"> (sample preview)</span>}
                </p>
                <nav aria-label="Sort results" className="flex gap-5 text-[11px] tracking-[0.14em] uppercase">
                  {(
                    [
                      ["newest", "Newest"],
                      ["price-desc", "Price high to low"],
                      ["price-asc", "Price low to high"],
                    ] as const
                  ).map(([value, label]) => {
                    const p = new URLSearchParams();
                    for (const [k, v] of Object.entries(sp)) {
                      const val = one(v);
                      if (val && k !== "page" && k !== "sort") p.set(k, val);
                    }
                    if (value !== "newest") p.set("sort", value);
                    const s = p.toString();
                    return (
                      <Link
                        key={value}
                        href={s ? `/search?${s}` : "/search"}
                        aria-current={q.sort === value ? "true" : undefined}
                        className={q.sort === value ? "text-rf-accent" : "text-rf-muted hover:text-rf-heading"}
                      >
                        {label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {homes.length === 0 ? (
                <div className="py-16 text-center border border-rf-border bg-rf-page">
                  <p className="rf-body mb-6">No homes match those filters right now. Try widening the price or area.</p>
                  <Link href={`/contact?interest=buying`} className="rf-btn-solid">
                    Ask {AGENT.firstName} about off-market homes
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 lg:order-2 lg:sticky lg:top-32 lg:h-[calc(100vh-10rem)]">
                    <ResultsMap homes={pins} />
                  </div>
                  <div className="lg:col-span-7 lg:order-1 grid grid-cols-1 md:grid-cols-2 gap-6 content-start">
                    {homes.map((h) => (
                      <PropertyCard key={h.slug} property={h} href={hrefFor(h.slug)} />
                    ))}
                  </div>
                </div>
              )}

              {pages > 1 && (
                <nav aria-label="Pages" className="flex items-center justify-center gap-6 mt-14 rf-body-sm">
                  {q.page > 0 ? (
                    <Link href={pageHref(q.page)} className="rf-btn-text">&larr; Previous</Link>
                  ) : <span />}
                  <span className="text-rf-muted">Page {q.page + 1} of {pages}</span>
                  {q.page + 1 < pages ? (
                    <Link href={pageHref(q.page + 2)} className="rf-btn-text">Next &rarr;</Link>
                  ) : <span />}
                </nav>
              )}
            </>
          )}
        </PageSection>

        {homes.length > 0 && <FeedDisclaimer />}
      </main>
      <SiteFooter />
    </>
  );
}
