import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/motion/Reveal";
import { LineReveal } from "@/components/motion/LineReveal";
import { CTASection } from "@/components/shared/MaterialTextureSection";
import { AGENT } from "@/config/agent";
import { SITE } from "@/lib/constants";
import { getNeighborhood } from "@/data/neighborhoods";
import {
  knowBeforeYouMove,
  lifestyleMatches,
  relocationSteps,
} from "@/data/relocation";

export const metadata: Metadata = {
  title: `Relocating to ${AGENT.region} | ${AGENT.name}`,
  description: `A practical guide to moving to ${AGENT.region}: choosing a neighborhood, taxes, insurance, schools and buying from out of town, with ${AGENT.name}.`,
  alternates: { canonical: `${SITE.url}/relocation` },
};

export default function RelocationPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-end overflow-hidden">
          <Image
            src="/images/hero/hero-slide-1.jpg"
            alt="Westside Los Angeles home"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="relative z-10 px-6 md:px-12 lg:px-20 xl:px-32 pb-16 md:pb-24 w-full">
            <div className="max-w-5xl">
              <Reveal>
                <p className="rf-eyebrow text-white/70 mb-6">Relocation Guide</p>
              </Reveal>
              <h1 className="rf-display text-white max-w-4xl">
                <LineReveal delay={0.1}>Moving to the Westside,</LineReveal>
                <LineReveal delay={0.18}>without the guesswork.</LineReveal>
              </h1>
              <Reveal delay={0.2}>
                <p className="rf-body text-white/70 max-w-2xl mt-8">
                  Whether you&apos;re coming from across town, across the
                  country or from overseas, {AGENT.firstName} helps you find the
                  right neighborhood, understand the costs, and buy with
                  confidence, even from a distance.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Choosing a neighborhood */}
        <PageSection className="bg-rf-surface" width="xl">
          <p className="rf-eyebrow text-rf-accent mb-4">Where to start</p>
          <h2 className="rf-h2 max-w-2xl mb-12">
            Match the neighborhood to the life you want.
          </h2>
          <ul className="border-t border-rf-border">
            {lifestyleMatches.map((m) => (
              <li
                key={m.want}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 md:py-8 border-b border-rf-border"
              >
                <p className="md:col-span-5 font-serif text-xl md:text-2xl text-rf-heading">
                  {m.want}
                </p>
                <p className="md:col-span-7 flex flex-wrap gap-x-6 gap-y-2 md:pt-1">
                  {m.slugs.map((slug) => {
                    const n = getNeighborhood(slug);
                    if (!n) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/neighborhoods/${slug}`}
                        className="rf-eyebrow text-rf-accent hover:underline underline-offset-4"
                      >
                        {n.name} &rarr;
                      </Link>
                    );
                  })}
                </p>
              </li>
            ))}
          </ul>
          <p className="rf-body-sm text-rf-muted mt-8">
            Every area has its own guide with live market numbers.{" "}
            <Link href="/neighborhoods" className="text-rf-accent hover:underline">
              See all neighborhood guides
            </Link>
            .
          </p>
        </PageSection>

        {/* Practical knowledge */}
        <PageSection className="bg-rf-page" width="xl">
          <p className="rf-eyebrow text-rf-accent mb-4">Know before you move</p>
          <h2 className="rf-h2 max-w-2xl mb-14">
            The things newcomers wish someone had told them.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {knowBeforeYouMove.map((t, i) => (
              <div key={t.title}>
                <span className="text-rf-ochre font-serif text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="rf-divider-accent mt-4 mb-5" />
                <h3 className="rf-h3 mb-3">{t.title}</h3>
                <p className="rf-body-sm">{t.body}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-rf-muted mt-12 max-w-3xl">
            General information only, not tax, legal or insurance advice.
            Please confirm details with the appropriate professional.
          </p>
        </PageSection>

        {/* Process */}
        <PageSection className="bg-rf-surface">
          <p className="rf-eyebrow text-rf-accent mb-4">How it works</p>
          <h2 className="rf-h2 max-w-2xl mb-12">
            Buying from out of town, step by step.
          </h2>
          <ol>
            {relocationSteps.map((s, i) => (
              <li
                key={s.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-10 border-t border-rf-border first:border-t-0"
              >
                <span className="md:col-span-1 text-rf-accent font-serif text-2xl font-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="md:col-span-3 rf-h3">{s.title}</h3>
                <p className="md:col-span-8 rf-body">{s.body}</p>
              </li>
            ))}
          </ol>
        </PageSection>

        {/* Why Gosia, for movers */}
        <PageSection className="bg-rf-page" width="md">
          <div className="text-center">
            <p className="rf-eyebrow text-rf-accent mb-6">A local guide</p>
            <p className="rf-display-sm font-light">
              Originally from Warsaw, {AGENT.firstName} knows what it takes to
              make a new place home, and has guided Westside buyers since{" "}
              {AGENT.yearStarted}. Fluent in {AGENT.languages.join(" and ")}.
            </p>
          </div>
        </PageSection>

        <CTASection
          eyebrow="Planning a move?"
          heading="Let's map out your move together."
          body={`Book a call with ${AGENT.firstName} to talk through neighborhoods, timing and budget, wherever you're moving from.`}
          primaryCta="Book a consultation"
          primaryHref="/contact#book"
          secondaryCta="Explore neighborhoods"
          secondaryHref="/neighborhoods"
          backgroundImage="/images/hero/hero-slide-3.jpg"
        />
      </main>
      <SiteFooter />
    </>
  );
}
