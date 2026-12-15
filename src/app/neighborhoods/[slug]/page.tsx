import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { CTASection } from "@/components/shared/MaterialTextureSection";
import { AreaPulse } from "@/components/shared/AreaPulse";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";
import { AGENT } from "@/config/agent";
import { getNeighborhood, neighborhoods, type Neighborhood } from "@/data/neighborhoods";
import {
  getActiveListings,
  getAreaPulse,
  getSoldProperties,
  isSampleData,
} from "@/lib/trestle";
import type { Property } from "@/types/property";

export const revalidate = 3600;

export function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  if (!n) return {};
  return {
    title: `${n.name} Neighborhood Guide & Market Stats`,
    description: `${n.tagline} A guide to ${n.name} real estate from ${AGENT.name}, ${AGENT.brokerage.name}.`,
    alternates: { canonical: `/neighborhoods/${n.slug}` },
  };
}

/** Does a property sit in this neighborhood (by ZIP, or by city name)? */
function inArea(p: Property, n: Neighborhood) {
  return (
    n.mls.zips.includes(p.zip.slice(0, 5)) ||
    (n.mls.cities ?? []).some((c) => c.toLowerCase() === p.city.toLowerCase())
  );
}

export default async function NeighborhoodPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const n = getNeighborhood(slug);
  if (!n) notFound();

  const [pulse, actives, solds] = await Promise.all([
    getAreaPulse({ label: n.name, cities: n.mls.cities, zips: n.mls.zips }),
    getActiveListings(),
    getSoldProperties(),
  ]);
  // Her own deals in the area — only from the live feed, never the samples.
  const listings = isSampleData ? [] : actives.filter((p) => inArea(p, n));
  const sales = isSampleData ? [] : solds.filter((p) => inArea(p, n)).slice(0, 6);
  const scope = n.mls.cities?.length
    ? `the City of ${n.mls.cities.join(", ")}`
    : `ZIP code ${n.mls.zips.join(", ")}`;

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageSection className="bg-rf-page" width="lg" hero>
          <Link
            href="/neighborhoods"
            className="inline-flex items-center gap-2 rf-eyebrow text-rf-muted hover:text-rf-accent mb-10"
          >
            <span className="w-6 h-px bg-current" /> All neighborhoods
          </Link>
          <p className="rf-eyebrow text-rf-accent mb-6">Neighborhood Guide</p>
          <h1 className="rf-display text-rf-heading mb-8">{n.name}</h1>
          <p className="rf-body-serif text-rf-text max-w-3xl">{n.tagline}</p>
        </PageSection>

        <PageSection className="bg-rf-surface" width="lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-7">
              {n.intro.map((p) => (
                <p key={p.slice(0, 30)} className="rf-body mb-6">
                  {p}
                </p>
              ))}
            </div>
            <div className="md:col-span-5">
              <p className="rf-eyebrow text-rf-accent mb-4">Known for</p>
              <ul className="border-t border-rf-border">
                {n.highlights.map((h) => (
                  <li key={h} className="font-serif text-xl text-rf-heading py-3 border-b border-rf-border">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </PageSection>

        {n.insiderNotes.length > 0 && (
          <PageSection className="bg-rf-page" width="md">
            <p className="rf-eyebrow text-rf-accent mb-4">{AGENT.firstName}&apos;s take</p>
            {n.insiderNotes.map((note) => (
              <p key={note.slice(0, 30)} className="rf-body-serif text-rf-heading mb-6">
                {note}
              </p>
            ))}
          </PageSection>
        )}

        {pulse && (
          <PageSection className="bg-rf-page" width="full">
            <p className="rf-eyebrow text-rf-accent mb-3">Market Pulse</p>
            <h2 className="rf-h2 mb-4">The last 30 days in {n.name}.</h2>
            <p className="rf-body text-rf-muted max-w-2xl mb-10">
              Residential activity across all brokerages in {scope}, straight
              from the MLS and refreshed every few hours.
            </p>
            <AreaPulse pulse={pulse} />
          </PageSection>
        )}

        {listings.length > 0 && (
          <PageSection className="bg-rf-surface" width="full">
            <p className="rf-eyebrow text-rf-accent mb-3">For Sale</p>
            <h2 className="rf-h2 mb-12">{AGENT.firstName}&apos;s listings in {n.name}.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {listings.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          </PageSection>
        )}

        {sales.length > 0 && (
          <PageSection className="bg-rf-page" width="full">
            <p className="rf-eyebrow text-rf-accent mb-3">Recently Sold</p>
            <h2 className="rf-h2 mb-12">{AGENT.firstName}&apos;s sales in {n.name}.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {sales.map((p) => (
                <PropertyCard key={p.slug} property={p} />
              ))}
            </div>
          </PageSection>
        )}

        {(pulse || listings.length > 0 || sales.length > 0) && <FeedDisclaimer />}

        <CTASection
          eyebrow={`Buying or selling in ${n.name}?`}
          heading="Start with a conversation."
          body={`${AGENT.name} can walk you through recent sales, pricing and what makes each street in ${n.name} different.`}
          primaryCta={`Contact ${AGENT.name}`}
          primaryHref="/contact"
          secondaryCta="What's my home worth?"
          secondaryHref="/contact?interest=valuation"
        />
      </main>
      <SiteFooter />
    </>
  );
}
