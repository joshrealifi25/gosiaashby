import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";
import { AGENT } from "@/config/agent";
import { neighborhoods } from "@/data/neighborhoods";
import { formatPostDate, marketUpdates } from "@/data/market-updates";
import { getAreaPulse, isSampleData } from "@/lib/trestle";

export const revalidate = 21600;

export const metadata: Metadata = {
  title: "Westside Market Updates",
  description: `Live Westside real estate numbers and market commentary from ${AGENT.name}.`,
  alternates: { canonical: "/market-updates" },
};

const usd = (n: number | null) =>
  n === null
    ? "—"
    : new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        notation: n >= 1_000_000 ? "compact" : "standard",
        maximumFractionDigits: n >= 1_000_000 ? 2 : 0,
      }).format(n);

export default async function MarketUpdatesPage() {
  const pulses = await Promise.all(
    neighborhoods.map(async (n) => ({
      n,
      pulse: await getAreaPulse({ label: n.name, cities: n.mls.cities, zips: n.mls.zips }),
    })),
  );
  const rows = pulses.filter((r) => r.pulse);

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageSection className="bg-rf-page" width="full" hero>
          <p className="rf-eyebrow text-rf-accent mb-6">Market Insights</p>
          <h1 className="rf-display text-rf-heading max-w-4xl mb-8">
            Westside market updates.
          </h1>
          <p className="rf-body max-w-2xl">
            Informed decisions start with good information. Live numbers from
            the MLS for every neighborhood {AGENT.firstName} serves, plus her
            take on what they mean.
          </p>
        </PageSection>

        {rows.length > 0 && (
          <PageSection className="bg-rf-surface" width="full">
            <p className="rf-eyebrow text-rf-accent mb-3">Live Snapshot</p>
            <h2 className="rf-h2 mb-10">The last 30 days, neighborhood by neighborhood.</h2>
            <div className="overflow-x-auto border border-rf-border bg-rf-page">
              <table className="w-full min-w-[720px] text-left rf-body-sm">
                <thead>
                  <tr className="border-b border-rf-border">
                    {["Neighborhood", "For sale now", "New (30d)", "Sold (30d)", "Median sale", "Median days"].map((h) => (
                      <th key={h} scope="col" className="rf-eyebrow text-rf-muted font-semibold px-5 py-4">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ n, pulse }) => (
                    <tr key={n.slug} className="border-b border-rf-border last:border-0">
                      <th scope="row" className="px-5 py-4 font-serif text-xl font-normal text-rf-heading">
                        <Link href={`/neighborhoods/${n.slug}`} className="hover:text-rf-accent">
                          {n.name}
                        </Link>
                      </th>
                      <td className="px-5 py-4">{pulse!.activeNow}</td>
                      <td className="px-5 py-4">{pulse!.newLast30}</td>
                      <td className="px-5 py-4">{pulse!.soldLast30}</td>
                      <td className="px-5 py-4">{usd(pulse!.medianSoldPrice)}</td>
                      <td className="px-5 py-4">{pulse!.medianDaysOnMarket ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="rf-body-sm text-rf-muted mt-4">
              Residential activity across all brokerages. Areas inside Los
              Angeles are measured by ZIP code, so neighboring areas can overlap.
            </p>
          </PageSection>
        )}

        {rows.length === 0 && isSampleData && (
          <PageSection className="bg-rf-surface" width="full">
            <p className="rf-eyebrow text-rf-accent mb-3">Live Snapshot</p>
            <p className="rf-body max-w-2xl text-rf-muted">
              Preview only: a 30-day table of listings, sales, median price
              and days on market for each neighborhood appears here once the
              MLS feed is connected.
            </p>
          </PageSection>
        )}

        <PageSection className="bg-rf-page" width="full">
          <p className="rf-eyebrow text-rf-accent mb-3">Commentary</p>
          <h2 className="rf-h2 mb-10">From {AGENT.firstName}.</h2>
          {marketUpdates.length === 0 ? (
            <p className="rf-body text-rf-muted">New updates are on the way.</p>
          ) : (
            <ul className="border-t border-rf-border">
              {marketUpdates.map((post) => (
                <li key={post.slug} className="border-b border-rf-border">
                  <Link href={`/market-updates/${post.slug}`} className="group block py-8">
                    <p className="rf-eyebrow text-rf-muted mb-3">
                      {formatPostDate(post.date)}
                      {post.status === "draft" && (
                        <span className="ml-3 text-rf-accent">Draft · not shown on the live site</span>
                      )}
                    </p>
                    <h3 className="font-serif text-3xl text-rf-heading group-hover:text-rf-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="rf-body-sm text-rf-muted mt-3 max-w-2xl">{post.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </PageSection>

        {rows.length > 0 && <FeedDisclaimer />}
      </main>
      <SiteFooter />
    </>
  );
}
