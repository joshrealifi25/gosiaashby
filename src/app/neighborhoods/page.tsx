import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { AGENT } from "@/config/agent";
import { neighborhoods } from "@/data/neighborhoods";

export const metadata: Metadata = {
  title: "Westside Neighborhood Guides",
  description: `${AGENT.name}'s guides to ${neighborhoods
    .slice(0, 6)
    .map((n) => n.name)
    .join(", ")} and more across ${AGENT.region}.`,
  alternates: { canonical: "/neighborhoods" },
};

export default function NeighborhoodsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageSection className="bg-rf-page" width="full" hero>
          <p className="rf-eyebrow text-rf-accent mb-6">Neighborhood Guides</p>
          <h1 className="rf-display text-rf-heading max-w-4xl mb-8">
            Know the place before you call it home.
          </h1>
          <p className="rf-body max-w-2xl">
            Every Westside neighborhood has its own architecture, pace and
            personality. Explore the communities {AGENT.firstName} serves,
            with live market numbers from the MLS.
          </p>
        </PageSection>

        <PageSection className="bg-rf-surface" width="full">
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-rf-border border border-rf-border">
            {neighborhoods.map((n, i) => (
              <li key={n.slug} className="bg-rf-page">
                <Link
                  href={`/neighborhoods/${n.slug}`}
                  className="group flex h-full flex-col gap-10 p-8 md:p-10 hover:bg-white transition-colors duration-300"
                >
                  <span className="font-serif text-xl text-rf-ochre">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-serif text-4xl text-rf-heading group-hover:text-rf-accent transition-colors">
                      {n.name}
                    </span>
                    <span className="block rf-body-sm text-rf-muted mt-3">
                      {n.tagline}
                    </span>
                    <span className="rf-eyebrow text-rf-accent mt-6 inline-flex items-center gap-2">
                      Read the guide <span aria-hidden="true">&rarr;</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            {/* Fill the last row's empty cells so the grid reads as a clean block. */}
            <li
              aria-hidden="true"
              className="hidden bg-rf-surface md:block lg:col-span-2"
            />
          </ul>
        </PageSection>
      </main>
      <SiteFooter />
    </>
  );
}
