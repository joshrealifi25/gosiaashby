"use client";

import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/types/property";
import { Reveal } from "@/components/motion/Reveal";
import { LineReveal } from "@/components/motion/LineReveal";
import { AGENT } from "@/config/agent";
import { ListingCredit } from "@/components/idx/ListingCredit";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);

export function FeaturedListings({ listings }: { listings: Listing[] }) {
  // No actives right now — skip the section rather than show an empty grid.
  if (listings.length === 0) return null;
  return (
    <section className="rf-section bg-rf-page py-20 md:py-32 relative">
      <div className="px-6 md:px-12">
        {/* Header */}
        <p className="rf-eyebrow text-rf-accent mb-4">Current Listings</p>
        <h2 className="rf-display text-rf-heading mb-4">
          <LineReveal>Homes for sale,</LineReveal>
          <LineReveal delay={0.1}>represented by {AGENT.firstName}.</LineReveal>
        </h2>

        <div className="h-px bg-rf-border mb-16 md:mb-20" />

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {listings.map((listing, i) => (
            <Reveal key={listing.slug} delay={(i % 3) * 0.08}>
              <Link href={`/listings/${listing.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={listing.image}
                    alt={listing.address}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="pt-5 pb-6">
                  <p className="font-serif text-2xl text-rf-heading">
                    {formatPrice(listing.price)}
                  </p>
                  <p className="rf-eyebrow text-rf-heading mt-2">
                    {listing.address}
                  </p>
                  <p className="rf-body-sm text-rf-muted mt-1">
                    {listing.beds} Beds &middot; {listing.baths} Baths &middot;{" "}
                    {listing.sqft.toLocaleString()} Sqft
                  </p>
                  <ListingCredit
                    property={listing}
                    className="rf-body-sm text-rf-muted mt-1"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal>
          <div className="mt-16 md:mt-20">
            <Link href="/listings" className="rf-btn-ghost text-rf-heading border-rf-heading">
              View All Listings &rarr;
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
