"use client";

import Link from "next/link";
import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/motion/Reveal";
import { LineReveal } from "@/components/motion/LineReveal";
import { WipeReveal } from "@/components/motion/WipeReveal";
import { PropertyCard } from "@/components/shared/PropertyCard";
import type { Listing } from "@/types/property";
import { PageHero } from "@/components/layout/PageHero";

export function ListingsPageContent({ listings }: { listings: Listing[] }) {
  return (
    <>
      <PageHero image="/images/properties/1432-camden.jpg" alt="Featured California property">
            <Reveal>
              <p className="rf-eyebrow text-rf-accent mb-6">Current Listings</p>
            </Reveal>
            <h1 className="rf-display text-rf-heading mb-6">
              <LineReveal>Featured properties.</LineReveal>
            </h1>
            <Reveal delay={0.2}>
              <p className="rf-body text-rf-muted max-w-2xl">
                Each property is positioned with intention. Priced with data,
                presented with care, and marketed to create momentum.
              </p>
            </Reveal>
                </PageHero>

      <PageSection className="bg-rf-surface" width="full">
        {/* Inventory renders instantly — no scroll-triggered animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {listings.map((listing) => (
            <PropertyCard key={listing.slug} property={listing} />
          ))}
        </div>

        {listings.length < 4 && (
          <Reveal delay={0.2}>
            <div className="text-center mt-16 py-12 border border-rf-border bg-rf-page">
              <p className="rf-body-sm mb-4">
                {listings.length === 0
                  ? "No homes are listed right now. New listings appear here as soon as they hit the MLS."
                  : "Looking for something specific?"}
              </p>
              <Link href="/contact" className="rf-btn-primary text-xs">
                Tell Me What You Need
              </Link>
            </div>
          </Reveal>
        )}
      </PageSection>

      <PageSection className="bg-rf-page border-t border-rf-border" width="sm">
        <WipeReveal direction="up">
          <div className="text-center">
            <h2 className="rf-h2 mb-6">See what I&apos;ve already sold.</h2>
            <p className="rf-body text-rf-muted mb-8">
              Explore my track record of successfully closed transactions
              across California.
            </p>
            <Link href="/properties/sold" className="rf-btn-ghost">
              View Sold Properties
            </Link>
          </div>
        </WipeReveal>
      </PageSection>
    </>
  );
}
