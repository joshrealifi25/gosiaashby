import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { AGENT, YEARS_EXPERIENCE } from "@/config/agent";
import { SITE } from "@/lib/constants";

/** Editorial split hero: copy on cream, photo in an arched frame. */
export function HomeHero() {
  return (
    <section className="bg-rf-page pt-36 md:pt-44 pb-16 md:pb-24 px-6 md:px-12 lg:px-20 xl:px-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="rf-eyebrow text-rf-accent mb-8">
              {AGENT.region} &middot; Since {AGENT.yearStarted}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="rf-display-mega text-rf-heading">
              Thoughtfully
              <br />
              <span className="italic text-rf-accent">Represented.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-serif text-xl md:text-2xl text-rf-text mt-8 max-w-xl leading-snug">
              {AGENT.taglineSupport}
            </p>
            <p className="rf-body text-rf-muted mt-4 max-w-xl">
              I&apos;m {AGENT.name}, a {AGENT.title.replace("REALTOR® · ", "")} with{" "}
              {AGENT.brokerage.name}. {`For ${YEARS_EXPERIENCE} years`} I&apos;ve helped
              Westside buyers and sellers move with clarity and confidence.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-wrap items-center gap-4 mt-10">
              <Link href="/contact#book" className="rf-btn-solid">
                Book a consultation
              </Link>
              <Link href="/contact?interest=valuation" className="rf-btn-ghost text-rf-heading">
                What&apos;s my home worth?
              </Link>
            </div>
            <p className="rf-body-sm text-rf-muted mt-6">
              Or call / text{" "}
              <a href={SITE.phoneHref} className="text-rf-heading underline underline-offset-4 decoration-rf-ochre">
                {SITE.phoneFormatted}
              </a>
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.15}>
            <div className="relative mx-auto max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-rf-border">
                <Image
                  src="/images/hero/hero-main.jpg"
                  alt="Westside Los Angeles home"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-4 md:-left-10 bg-rf-page border border-rf-border px-6 py-4 shadow-sm">
                <p className="font-serif text-lg text-rf-heading leading-tight">{AGENT.name}</p>
                <p className="rf-body-sm text-rf-muted">
                  {AGENT.brokerage.name} &middot; DRE #{AGENT.dre}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
