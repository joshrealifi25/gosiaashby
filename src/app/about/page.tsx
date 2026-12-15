import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { Reveal } from "@/components/motion/Reveal";
import { LineReveal } from "@/components/motion/LineReveal";
import { HorizontalReveal } from "@/components/motion/HorizontalReveal";
import { WipeReveal } from "@/components/motion/WipeReveal";
import { CountUp } from "@/components/motion/CountUp";
import { CTASection } from "@/components/shared/MaterialTextureSection";
import { AGENT, YEARS_EXPERIENCE } from "@/config/agent";
import { SITE } from "@/lib/constants";
import { getAgentStats, isSampleData } from "@/lib/trestle";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `About ${AGENT.name}`,
  description: AGENT.description,
  openGraph: {
    title: `About ${AGENT.name}`,
    description: AGENT.description,
  },
};

// Bio assembled from Gosia's own intake answers (2026-12-13), lightly edited.
// TODO(confirm): she marked her formal bio "to be provided"; swap in when it arrives.
const bio = [
  "I've always been passionate about real estate because it brings together so many things I value: investment, architecture, design, lifestyle, and community. A home is much more than a property or a financial investment. It's the place that inspires us, shapes our everyday experiences, and gives us the opportunity to live our best lives.",
  "I'm equally fascinated by the investment side of real estate and the way thoughtful decisions create long-term value. I appreciate the architectural character of homes, the stories behind them, and the qualities that make each neighborhood special. My background in interior architecture and design, with a graduate degree from ArtCenter College of Design, shapes how I see every property.",
  "I see my role as more than helping clients buy or sell. It's about thoughtful guidance, protecting your interests, anticipating challenges, and making sure every decision serves your long-term goals. As former Broker of Record for Keller Williams Santa Monica, Brentwood and Pacific Palisades, I oversaw the management, operations and professional development of roughly 450 agents, and that perspective informs how I represent each client.",
  "My clients work directly with me. I believe in being accessible, responsive, proactive and personally involved from the first conversation through closing and beyond.",
];

const personal = [
  "Originally from Warsaw, Poland, I have a natural appreciation for art, architecture, culture, and the beauty of everyday living. Outside of real estate, I enjoy traveling, spending time in my garden, practicing yoga, discovering great food, and exploring the arts.",
  "I'm drawn to a simpler, more thoughtful way of living, with an appreciation for nature, sustainability, and finding beauty in the little things. I'm an animal lover and enjoy time with family and friends, whether exploring a new destination or discovering a hidden neighborhood gem.",
];



export default async function AboutPage() {
  const stats = await getAgentStats();
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        {/* Hero with full-bleed property image */}
        <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-end overflow-hidden">
          <Image
            src="/images/hero/hero-slide-3.jpg"
            alt="Southern California home"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
          <div className="relative z-10 px-6 md:px-12 lg:px-20 xl:px-32 pb-16 md:pb-24 w-full">
            <div className="max-w-5xl">
              <Reveal>
                <p className="rf-eyebrow text-white/70 mb-6">About {AGENT.firstName}</p>
              </Reveal>
              <h1 className="rf-display text-white max-w-4xl">
                <LineReveal delay={0.1}>{AGENT.name}</LineReveal>
              </h1>
              <Reveal delay={0.2}>
                <p className="rf-body text-white/70 max-w-2xl mt-8">
                  {AGENT.title} &middot; {AGENT.subtitle}
                  <br />
                  {AGENT.brokerage.name} &middot; {SITE.dre.agentDisplay}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Bio with headshot */}
        <PageSection className="bg-rf-surface" width="lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
            <div className="md:col-span-5 lg:col-span-4">
              <HorizontalReveal from="left" distance={80}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={AGENT.headshot}
                    alt={AGENT.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                {AGENT.languages.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-6">
                    {AGENT.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rf-eyebrow text-rf-muted border border-rf-border px-4 py-2"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                )}
              </HorizontalReveal>
            </div>
            <div className="md:col-span-7 lg:col-span-8">
              <HorizontalReveal from="right" distance={80}>
                <p className="rf-eyebrow text-rf-accent mb-4">My Story</p>
                <h2 className="rf-h2 mb-8">
                  People, places, and possibilities.
                </h2>
                {bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="rf-body mb-6">
                    {paragraph}
                  </p>
                ))}
              </HorizontalReveal>
            </div>
          </div>
        </PageSection>

        {/* Stats band — live MLS numbers only, hidden while showing samples */}
        {!isSampleData && (
        <section className="bg-rf-surface-alt py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <CountUp
                  end={stat.end}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="rf-display-sm text-rf-heading mb-2"
                />
                <p className="rf-eyebrow text-rf-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        {/* Credentials */}
        {AGENT.credentials.length > 0 && (
        <PageSection className="bg-rf-page" width="lg">
          <Reveal>
            <p className="rf-eyebrow text-rf-accent mb-4">Experience &amp; Leadership</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="rf-h2 max-w-2xl mb-16">
              {`${YEARS_EXPERIENCE} years on the Westside, and a broker's view of the business.`}
            </h2>
          </Reveal>
          <div className="space-y-0">
            {AGENT.credentials.map((credential, i) => (
              <HorizontalReveal
                key={credential}
                from={i % 2 === 0 ? "left" : "right"}
                distance={80}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 md:py-8 border-t border-rf-border first:border-t-0">
                  <div className="md:col-span-1">
                    <span className="text-rf-ochre font-serif text-3xl font-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="md:col-span-11">
                    <p className="rf-body-serif text-rf-heading">{credential}</p>
                  </div>
                </div>
              </HorizontalReveal>
            ))}
          </div>
        </PageSection>
        )}

        {/* Personal + specialties */}
        <PageSection className="bg-rf-page" width="lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-7">
              <Reveal>
                <p className="rf-eyebrow text-rf-accent mb-4">Beyond Real Estate</p>
                <h2 className="rf-h2 mb-8">Warsaw roots, Westside home.</h2>
              </Reveal>
              {personal.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 40)}>
                  <p className="rf-body mb-6">{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <div className="md:col-span-5">
              <Reveal delay={0.1}>
                <p className="rf-eyebrow text-rf-accent mb-6">Specialties</p>
                <ul className="border-t border-rf-border">
                  {AGENT.specialties.map((item) => (
                    <li
                      key={item}
                      className="font-serif text-xl text-rf-heading py-3 border-b border-rf-border"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="rf-eyebrow text-rf-accent mt-10 mb-4">Areas Served</p>
                <p className="rf-body-sm">{AGENT.serviceAreas.join(" · ")}</p>
              </Reveal>
            </div>
          </div>
        </PageSection>

        {/* Cinematic image break */}
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <Image
            src="/images/properties/1825-beverly-glen.jpg"
            alt="Southern California home"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* License block */}
        <PageSection className="bg-rf-surface" width="sm">
          <div className="text-center">
            <Reveal>
              <div className="rf-divider-accent mx-auto mb-8" />
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="rf-h2 mb-6">Licensed &amp; Trusted</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="rf-body max-w-xl mx-auto mb-4">
                {AGENT.name} is a licensed California real estate broker and
                Broker Associate with {AGENT.brokerage.legalName}.{" "}
                {AGENT.brokerage.notice}
              </p>
            </Reveal>
            <WipeReveal direction="up">
              <div className="inline-block border border-rf-border px-8 py-5 mt-4">
                <p className="rf-eyebrow mb-2">
                  California Department of Real Estate
                </p>
                <p className="text-rf-heading font-serif text-xl tracking-wide">
                  {AGENT.name} &middot; {SITE.dre.agentDisplay}
                </p>
                <p className="text-rf-muted font-serif text-base tracking-wide mt-1">
                  {AGENT.brokerage.legalName} &middot; {SITE.dre.brokerageDisplay}
                </p>
              </div>
            </WipeReveal>
            <Reveal delay={0.4}>
              <p className="rf-body-sm max-w-lg mx-auto mt-8">
                {SITE.address.full}
              </p>
            </Reveal>
          </div>
        </PageSection>

        <CTASection
          eyebrow="Let's Connect"
          heading={`Work with ${AGENT.firstName}.`}
          body="Whether you are buying, selling, or weighing your options, start with a conversation. Thoughtful guidance, no pressure."
          primaryCta="Get in Touch"
          primaryHref="/contact"
          secondaryCta="Read Reviews"
          secondaryHref="/reviews"
        />
      </main>
      <SiteFooter />
    </>
  );
}
