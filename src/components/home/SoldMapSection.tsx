"use client";

import Image from "next/image";
import Link from "next/link";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import type { SoldProperty } from "@/types/property";
import { ListingCredit } from "@/components/idx/ListingCredit";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);

function SoldCard({ property }: { property: SoldProperty }) {
  return (
    <Link href={`/listings/${property.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.image}
          alt={property.address}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ transitionTimingFunction: "cubic-bezier(0.83, 0, 0.17, 1)" }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute top-0 right-0 bg-rf-accent text-white px-3 py-1.5 text-[10px] tracking-[0.16em] font-semibold uppercase">
          SOLD
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <p className="font-serif text-3xl text-white">
            {formatPrice(property.soldPrice)}
          </p>
          <p className="rf-eyebrow text-white mt-2">{property.address}</p>
          {property.agent?.representation && (
            <p className="text-[10px] tracking-[0.16em] uppercase text-white/70 mt-2">
              Represented the{" "}
              {property.agent.representation === "both"
                ? "buyer & seller"
                : property.agent.representation}
            </p>
          )}
          <p className="rf-body-sm text-white/75 mt-1">
            {property.city}, {property.state}
          </p>
        </div>
      </div>
      {/* CRMLS listing credit, adjacent to price (required on sold too) */}
      <ListingCredit property={property} className="rf-body-sm text-rf-muted mt-3" />
    </Link>
  );
}

export function SoldMapSection({ properties }: { properties: SoldProperty[] }) {
  const featured = properties.slice(0, 6);
  if (featured.length === 0) return null;

  return (
    <div className="bg-rf-surface">
      <section className="rf-section py-20 md:py-32">
        <div className="px-6 md:px-12">
          <p className="rf-eyebrow text-rf-accent mb-4">Recently Sold</p>
          <h2 className="rf-display text-rf-heading mb-16 md:mb-24 max-w-3xl">
            <LineReveal delay={0.1}>Thoughtfully</LineReveal>
            <LineReveal delay={0.2}>represented sales.</LineReveal>
          </h2>

          {/* Sold grid — mirrors the featured listings grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {featured.map((property, i) => (
              <Reveal key={property.slug} delay={(i % 3) * 0.08}>
                <SoldCard property={property} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 md:mt-20">
              <Link
                href="/properties/sold"
                className="rf-btn-ghost text-rf-heading border-rf-heading"
              >
                View All Sold &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
