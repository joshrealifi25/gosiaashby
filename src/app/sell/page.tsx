import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/motion/Reveal";
import { LineReveal } from "@/components/motion/LineReveal";
import { HorizontalReveal } from "@/components/motion/HorizontalReveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { WipeReveal } from "@/components/motion/WipeReveal";
import { CTASection } from "@/components/shared/MaterialTextureSection";
import { SITE } from "@/lib/constants";
import { AGENT } from "@/config/agent";

export const metadata: Metadata = {
  title: `Sell Your Home in ${AGENT.heroMarkets} | ${AGENT.name}`,
  description: `Sell your home with confidence. ${AGENT.name} delivers data-backed pricing, thoughtful marketing, and steady negotiation.`,
  openGraph: {
    title: `Sell Your Home | ${AGENT.name}`,
    description:
      "Data-backed pricing, thoughtful marketing, and steady negotiation to maximize your result.",
  },
  alternates: {
    canonical: `${SITE.url}/sell`,
  },
};

// TODO(confirm): draft FAQ copy.
const sellerFaqs = [
  {
    question: `How does ${AGENT.firstName} price my home?`,
    answer: `${AGENT.firstName} studies recent comparable sales, current competition, and how quickly homes are selling in your neighborhood, then walks you through a pricing recommendation and the reasoning behind it.`,
  },
  {
    question: "How long does it take to sell a home?",
    answer:
      "It depends on price point, location, condition and the season. Well-prepared, well-priced homes sell fastest. Pricing right from day one is the most important factor, and you'll get a realistic timeline for your home during the consultation.",
  },
  {
    question: `What does ${AGENT.firstName} charge to sell my home?`,
    answer:
      "Commission is discussed openly during your first consultation and reflects the marketing and representation your home needs. Seller and buyer agent compensation are negotiated separately. You'll know every cost before you sign a listing agreement.",
  },
  {
    question: "What marketing is included?",
    answer:
      "Professional photography, a compelling listing description, MLS exposure that syndicates to the major home search sites, open houses, and outreach to local agents with active buyers. Staging and pre-listing repairs are planned together before launch.",
  },
];

const sellerPillars = [
  {
    number: "01",
    title: "Pricing Strategy",
    description:
      "Comparable sales, current competition, and buyer demand guide a price that draws the strongest response.",
  },
  {
    number: "02",
    title: "Listing Preparation",
    description:
      "We guide you on staging, repairs, and presentation. Every detail is considered to ensure your home shows at its absolute best from day one.",
  },
  {
    number: "03",
    title: "Elevated Marketing",
    description:
      "Professional photography, a compelling story, and broad MLS and online exposure. Your home is presented the way it deserves to be seen.",
  },
  {
    number: "04",
    title: "Expert Negotiation",
    description:
      "Multiple offers, contingencies, inspection requests. We navigate every term with precision to protect your equity and your timeline.",
  },
];

const timeline = [
  {
    phase: "Weeks 1 & 2",
    title: "Strategy & Preparation",
    description:
      "Market analysis, pricing strategy, property assessment. We develop a tailored launch plan and coordinate any pre-listing improvements.",
  },
  {
    phase: "Weeks 2 & 3",
    title: "Production & Marketing",
    description:
      "Professional photography, staging consultation, listing copy, and marketing asset creation. Your home is prepared for maximum impact.",
  },
  {
    phase: "Weeks 3 & 4",
    title: "Launch & Showings",
    description:
      "Strategic listing launch, open houses, private showings, and targeted buyer outreach. We create urgency and generate offers.",
  },
  {
    phase: "Week 4+",
    title: "Negotiation & Close",
    description:
      "Offer review, negotiation strategy, escrow management, and closing coordination. We handle every detail through to the finish.",
  },
];

const sellFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: sellerFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function SellPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sellFaqJsonLd) }}
      />
      <SiteHeader />
      <main id="main-content">
        {/* Hero with full-bleed property image */}
        <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-end overflow-hidden">
          <Image
            src="/images/hero/hero-slide-1.jpg"
            alt="California property exterior"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="relative z-10 px-6 md:px-12 lg:px-20 xl:px-32 pb-16 md:pb-24 w-full">
            <div className="max-w-5xl">
              <Reveal>
                <p className="rf-eyebrow text-white/70 mb-6">Seller Representation</p>
              </Reveal>
              <h1 className="rf-display text-white max-w-4xl">
                <LineReveal delay={0.1}>Price with confidence.</LineReveal>
                <LineReveal delay={0.2}>Launch with intention.</LineReveal>
                <LineReveal delay={0.3}>Sell with leverage.</LineReveal>
              </h1>
              <Reveal delay={0.4}>
                <p className="rf-body text-white/70 max-w-2xl mt-8">
                  Your home is more than a listing. It is a financial milestone,
                  a personal chapter, and a strategic opportunity.{" "}
                  {AGENT.firstName} treats it that way.
                </p>
              </Reveal>
              <HorizontalReveal from="left" distance={80}>
                <div className="flex flex-col sm:flex-row gap-4 mt-10">
                  <Link href="/contact" className="rf-btn-primary text-white">
                    Plan Your Sale
                  </Link>
                  <Link href="/properties/sold" className="rf-btn-ghost text-white border-white/30">
                    See Our Results
                  </Link>
                </div>
              </HorizontalReveal>
            </div>
          </div>
        </section>

        <PageSection className="bg-rf-surface" width="md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
            <HorizontalReveal from="left" distance={100}>
              <div>
                <p className="rf-eyebrow mb-4">Pricing Strategy</p>
                <h2 className="rf-h2 mb-6">
                  Price is not a guess. It is a strategy.
                </h2>
                <p className="rf-body mb-6">
                  {AGENT.firstName} builds every pricing recommendation from
                  real market data, so you see exactly where your home stands
                  before it goes live.
                </p>
                <p className="rf-body-sm">
                  Recent comparable sales, active competition, buyer activity,
                  and neighborhood trends all shape a price designed to
                  maximize your result, not just match the market.
                </p>
              </div>
            </HorizontalReveal>
            <HorizontalReveal from="right" distance={100}>
              <div className="space-y-6">
                {[
                  {
                    label: "Comparable Analysis",
                    detail: "Live comp data beyond the basic CMA",
                  },
                  {
                    label: "Market Velocity",
                    detail:
                      "Days on market, absorption rates, and demand signals",
                  },
                  {
                    label: "Price Positioning",
                    detail:
                      "Strategic pricing that attracts the right buyers at the right time",
                  },
                  {
                    label: "Outcome Modeling",
                    detail:
                      "Informed projections for your specific property",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border-l-2 border-rf-accent/40 pl-5 py-1"
                  >
                    <p className="text-rf-heading text-sm font-medium tracking-wide uppercase mb-1">
                      {item.label}
                    </p>
                    <p className="rf-body-sm">{item.detail}</p>
                  </div>
                ))}
              </div>
            </HorizontalReveal>
          </div>
        </PageSection>

        {/* Cinematic image break */}
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <Image
            src="/images/properties/1750-camino-palmero.jpg"
            alt="Camino Palmero luxury property"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <PageSection className="bg-rf-page" width="xl">
          <Reveal>
            <p className="rf-eyebrow mb-4">Our Approach</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="rf-h2 max-w-2xl mb-16">
              Every listing is a campaign. Every detail matters.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {sellerPillars.map((pillar, i) => (
              <TiltCard
                key={pillar.number}
                from={i % 2 === 0 ? "left" : "right"}
                tilt={6}
              >
                <div className="group">
                  <span className="text-rf-accent font-serif text-3xl font-light">
                    {pillar.number}
                  </span>
                  <div className="rf-divider-accent mt-4 mb-5" />
                  <h3 className="rf-h3 mb-3">{pillar.title}</h3>
                  <p className="rf-body-sm">{pillar.description}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </PageSection>

        {/* Accent image break */}
        <div className="relative h-[35vh] md:h-[45vh] overflow-hidden">
          <Image
            src="/images/properties/10933-wellworth.jpg"
            alt="Southern California home"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <PageSection className="bg-rf-surface">
          <Reveal>
            <p className="rf-eyebrow mb-4">The Timeline</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="rf-h2 max-w-2xl mb-16">
              From strategy session to sold sign.
            </h2>
          </Reveal>
          <div className="space-y-0">
            {timeline.map((item, i) => (
              <HorizontalReveal
                key={item.phase}
                from={i % 2 === 0 ? "left" : "right"}
                distance={100}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-10 border-t border-rf-border">
                  <div className="md:col-span-2">
                    <span className="rf-eyebrow">{item.phase}</span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="rf-h3">{item.title}</h3>
                  </div>
                  <div className="md:col-span-7">
                    <p className="rf-body">{item.description}</p>
                  </div>
                </div>
              </HorizontalReveal>
            ))}
          </div>
        </PageSection>

        <PageSection className="bg-rf-page" width="md">
          <WipeReveal direction="up">
            <div className="text-center">
              <div className="rf-divider-accent mx-auto mb-8" />
              <h2 className="rf-h2 mb-6">
                {AGENT.firstName}&apos;s sellers do not just close. They close well.
              </h2>
              <p className="rf-body max-w-xl mx-auto">
                Strategic pricing, elevated marketing, and skilled negotiation
                work together to protect your equity and your timeline. See
                recent closings for the proof.
              </p>
              <div className="mt-8">
                <Link href="/properties/sold" className="rf-btn-text">
                  View Sold Properties
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </WipeReveal>
        </PageSection>

        <PageSection className="bg-rf-surface">
          <Reveal>
            <p className="rf-eyebrow mb-4">Common Questions</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="rf-h2 max-w-2xl mb-12">
              What California home sellers ask us most.
            </h2>
          </Reveal>
          <div className="max-w-3xl space-y-4">
            {sellerFaqs.map((faq, i) => (
              <HorizontalReveal
                key={i}
                from={i % 2 === 0 ? "left" : "right"}
                distance={60}
              >
                <details className="group border border-rf-border p-6">
                  <summary className="cursor-pointer list-none flex items-center justify-between">
                    <h3 className="font-serif text-lg text-rf-heading pr-4">
                      {faq.question}
                    </h3>
                    <span className="text-rf-muted transition-transform group-open:rotate-45 flex-shrink-0 text-xl leading-none">
                      +
                    </span>
                  </summary>
                  <p className="rf-body-sm mt-4 text-rf-text/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              </HorizontalReveal>
            ))}
          </div>
        </PageSection>

        <CTASection
          eyebrow="Ready to Sell?"
          heading="Plan your sale with confidence."
          body={`Schedule a private consultation. ${AGENT.firstName} will walk through your property, the market, and the strategy that fits your goals.`}
          primaryCta="Plan Your Sale"
          primaryHref="/contact"
          secondaryCta={`Call ${AGENT.firstName}`}
          secondaryHref={SITE.phoneHref}
        />
      </main>
      <SiteFooter />
    </>
  );
}
