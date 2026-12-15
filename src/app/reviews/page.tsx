import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { AGENT } from "@/config/agent";
import { testimonials } from "@/data/testimonials";
import { ReviewLinks } from "./ReviewLinks";

export const metadata: Metadata = {
  title: `Reviews for ${AGENT.name}`,
  description: `Read and leave reviews for ${AGENT.name} on Zillow, Realtor.com, Yelp and Google.`,
};

export default function ReviewsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageSection className="bg-rf-page" width="lg" hero>
          <p className="rf-eyebrow text-rf-accent mb-6">Client Reviews</p>
          <h1 className="rf-display text-rf-heading max-w-3xl mb-8">
            In their own words.
          </h1>
          <p className="rf-body max-w-2xl">
            {AGENT.firstName}&apos;s business is built on relationships and
            referrals. Read what clients have shared, or if you&apos;ve worked
            with {AGENT.firstName}, leave a review on the site you use most.
            Each one takes just a minute and means a great deal.
          </p>
        </PageSection>

        {testimonials.length > 0 && (
          <PageSection className="bg-rf-surface" width="lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {testimonials.map((t) => (
                <figure key={t.quote.slice(0, 40)} className="border-t border-rf-border pt-6">
                  <blockquote className="rf-body-serif text-rf-heading">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="rf-eyebrow text-rf-muted mt-4">
                    {t.author}
                    {t.context ? ` · ${t.context}` : ""}
                  </figcaption>
                </figure>
              ))}
            </div>
          </PageSection>
        )}

        <PageSection className="bg-rf-surface" width="lg">
          <p className="rf-eyebrow text-rf-accent mb-4">Leave a Review</p>
          <h2 className="rf-h2 mb-10">Share your experience.</h2>
          <ReviewLinks sites={AGENT.reviews} />
          <p className="rf-body-sm text-rf-muted mt-8">
            Questions first?{" "}
            <Link href="/contact" className="text-rf-accent underline underline-offset-4">
              Contact {AGENT.name}
            </Link>
            .
          </p>
        </PageSection>
      </main>
      <SiteFooter />
    </>
  );
}
