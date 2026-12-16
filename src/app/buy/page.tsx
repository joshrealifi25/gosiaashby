import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/motion/Reveal";
import { LineReveal } from "@/components/motion/LineReveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { HorizontalReveal } from "@/components/motion/HorizontalReveal";
import { CTASection } from "@/components/shared/MaterialTextureSection";
import { testimonials } from "@/data/testimonials";
import { AGENT } from "@/config/agent";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Buy a Home in ${AGENT.region} | ${AGENT.name}`,
  description: `Buy your next home with ${AGENT.name}. Clear advice, local market knowledge, and steady negotiation from search to keys.`,
  openGraph: {
    title: `Buy a Home | ${AGENT.name}`,
    description:
      "Local market knowledge, steady negotiation, and trusted representation from search to close.",
  },
  alternates: {
    canonical: `${SITE.url}/buy`,
  },
};

// TODO(confirm): draft FAQ copy.
const buyerFaqs = [
  {
    question: `How does ${AGENT.firstName} help buyers?`,
    answer: `${AGENT.firstName} starts by understanding what you need, then helps you search, compare recent sales so you know what a home is really worth, write a strong offer, and manage inspections, appraisal and escrow through closing.`,
  },
  {
    question: `How much does it cost to work with ${AGENT.firstName} as a buyer?`,
    answer: `Buyer agent compensation is often paid by the seller or negotiated as part of the purchase offer. Under current California rules, buyers sign a representation agreement with their agent before touring homes. ${AGENT.firstName} walks through compensation openly before your search begins.`,
  },
  {
    question: `What areas does ${AGENT.firstName} serve?`,
    answer: `${AGENT.firstName} works with buyers across ${AGENT.serviceAreas.join(", ")}. Not sure if your area is covered? Just ask.`,
  },
  {
    question: "How much home can I afford?",
    answer:
      `Start with the mortgage calculator on this site for an estimate of monthly payments, then talk with a lender for pre-approval. ${AGENT.firstName} is happy to introduce trusted local lenders.`,
  },
];

const buyerBenefits = [
  {
    number: "01",
    title: "Market Insight",
    description:
      "Local market dynamics, pricing trends and recent comparable sales, so you know what a home is really worth before you write an offer.",
  },
  {
    number: "02",
    title: "Offer Strategy",
    description:
      `Competitive markets reward preparation. ${AGENT.firstName} structures offers that stand out to sellers while protecting your interests.`,
  },
  {
    number: "03",
    title: "An Eye for Design",
    description:
      "A background in interior architecture means honest perspective on layout, light, construction and potential, not just square footage.",
  },
  {
    number: "04",
    title: "Personal Representation",
    description:
      `You work directly with ${AGENT.firstName} through inspections, appraisal and escrow. Accessible, responsive and personally involved.`,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Consultation & Financing",
    description:
      "I start by learning your goals, timeline and budget, and help you line up pre-approval so you can move quickly when the right home appears.",
  },
  {
    step: "02",
    title: "Search & Neighborhoods",
    description:
      "Homes matched to how you want to live, with candid insight into each Westside neighborhood, its architecture and its lifestyle.",
  },
  {
    step: "03",
    title: "Offer & Negotiation",
    description:
      "A strategy grounded in comparable sales and the seller's situation, then careful negotiation on price and terms.",
  },
  {
    step: "04",
    title: "Inspections, Escrow & Keys",
    description:
      "Inspections, contingencies, appraisal and closing logistics, coordinated so nothing catches you off guard.",
  },
];

const buyerTestimonial = testimonials.find((t) =>
  t.context?.toLowerCase().includes("buyer")
);

const buyFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: buyerFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function BuyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buyFaqJsonLd) }}
      />
      <SiteHeader />
      <main id="main-content">
        {/* Hero with full-bleed property image */}
        <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-end overflow-hidden">
          <Image
            src="/images/hero/hero-slide-2.jpg"
            alt="California home interior"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="relative z-10 px-6 md:px-12 lg:px-20 xl:px-32 pb-16 md:pb-24 w-full">
            <div className="max-w-5xl">
              <Reveal>
                <p className="rf-eyebrow text-white/70 mb-6">Buyer Representation</p>
              </Reveal>
              <h1 className="rf-display text-white max-w-4xl">
                <LineReveal delay={0.1}>
                  Know what it&apos;s worth
                </LineReveal>
                <LineReveal delay={0.18}>
                  before you write the offer.
                </LineReveal>
              </h1>
              <Reveal delay={0.2}>
                <p className="rf-body text-white/70 max-w-2xl mt-8">
                  Buying a home is one of the most significant decisions you
                  will make. {AGENT.firstName} brings pricing clarity, local expertise,
                  and relentless advocacy to every step of the process.
                </p>
              </Reveal>
              <HorizontalReveal from="left" distance={100}>
                <div className="flex flex-col sm:flex-row gap-4 mt-10">
                  <Link href="/contact" className="rf-btn-primary text-white">
                    Start Buying Smarter
                  </Link>
                  <Link href="/properties/sold" className="rf-btn-ghost text-white border-white/30">
                    View Sold Properties
                  </Link>
                </div>
              </HorizontalReveal>
            </div>
          </div>
        </section>

        <PageSection className="bg-rf-surface" width="xl">
          <Reveal>
            <p className="rf-eyebrow mb-4">Why {AGENT.firstName}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="rf-h2 max-w-2xl mb-16">
              Every advantage a buyer deserves, none of the uncertainty.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {buyerBenefits.map((benefit, i) => (
              <TiltCard
                key={benefit.number}
                from={i % 2 === 0 ? "left" : "right"}
              >
                <div className="group">
                  <span className="text-rf-accent font-serif text-3xl font-light">
                    {benefit.number}
                  </span>
                  <div className="rf-divider-accent mt-4 mb-5" />
                  <h3 className="rf-h3 mb-3">{benefit.title}</h3>
                  <p className="rf-body-sm">{benefit.description}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </PageSection>

        {/* Cinematic image break */}
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <Image
            src="/images/properties/1830-westholme.jpg"
            alt="Southern California home"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <PageSection className="bg-rf-page">
          <Reveal>
            <p className="rf-eyebrow mb-4">The Process</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="rf-h2 max-w-2xl mb-16">
              From first conversation to front door.
            </h2>
          </Reveal>
          <div className="space-y-0">
            {processSteps.map((item, i) => (
              <HorizontalReveal
                key={item.step}
                from={i % 2 === 0 ? "left" : "right"}
                distance={100}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-10 border-t border-rf-border first:border-t-0">
                  <div className="md:col-span-1">
                    <span className="text-rf-accent font-serif text-2xl font-light">
                      {item.step}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="rf-h3">{item.title}</h3>
                  </div>
                  <div className="md:col-span-8">
                    <p className="rf-body">{item.description}</p>
                  </div>
                </div>
              </HorizontalReveal>
            ))}
          </div>
        </PageSection>

        {/* Accent image between process and testimonial */}
        <div className="relative h-[35vh] md:h-[45vh] overflow-hidden">
          <Image
            src="/images/properties/2170-sunset-plaza.jpg"
            alt="Southern California home"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {buyerTestimonial && (
          <PageSection className="bg-rf-surface" width="sm">
            <div className="text-center">
              <Reveal>
                <p className="rf-eyebrow mb-8">Client Experience</p>
              </Reveal>
              <HorizontalReveal from="right" distance={140}>
                <blockquote>
                  <p className="rf-display-sm italic font-light">
                    &ldquo;{buyerTestimonial.quote}&rdquo;
                  </p>
                </blockquote>
              </HorizontalReveal>
              <Reveal delay={0.2}>
                <div className="mt-8">
                  <p className="text-rf-heading font-serif text-lg">
                    {buyerTestimonial.author}
                  </p>
                  {buyerTestimonial.context && (
                    <p className="rf-body-sm mt-1">
                      {buyerTestimonial.context}
                    </p>
                  )}
                  <div className="flex items-center justify-center gap-1 mt-3">
                    {Array.from({ length: buyerTestimonial.rating }).map(
                      (_, idx) => (
                        <span key={idx} className="text-rf-accent text-sm">
                          &#9733;
                        </span>
                      )
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </PageSection>
        )}


        <PageSection className="bg-rf-surface">
          <Reveal>
            <p className="rf-eyebrow mb-4">Common Questions</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="rf-h2 max-w-2xl mb-12">
              What California homebuyers ask me most.
            </h2>
          </Reveal>
          <div className="max-w-3xl space-y-4">
            {buyerFaqs.map((faq, i) => (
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
          eyebrow="Ready to Buy?"
          heading="Start buying smarter."
          body={`Schedule a relaxed conversation with ${AGENT.firstName} to talk through the market and find the right home.`}
          primaryCta="Start Buying Smarter"
          primaryHref="/contact"
          secondaryCta={`Call ${AGENT.firstName}`}
          secondaryHref={SITE.phoneHref}
        />
      </main>
      <SiteFooter />
    </>
  );
}
