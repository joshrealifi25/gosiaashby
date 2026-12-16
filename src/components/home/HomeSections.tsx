import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { AGENT } from "@/config/agent";
import { SITE } from "@/lib/constants";
import { neighborhoods } from "@/data/neighborhoods";
import type { SoldProperty } from "@/types/property";

const shell = "px-6 md:px-12 lg:px-20 xl:px-32";

/** Her philosophy, in her own words from the intake, with a short bio. */
export function IntroSection() {
  return (
    <section className={`bg-rf-surface py-20 md:py-28 ${shell}`}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        <Reveal className="md:col-span-7">
          <span aria-hidden="true" className="block font-serif text-7xl leading-none text-rf-ochre">
            &ldquo;
          </span>
          <p className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-light text-rf-heading leading-tight -mt-4">
            A home is much more than a property or a financial investment.
            It&apos;s the place that inspires us and shapes our everyday
            experiences.
          </p>
          <p className="rf-eyebrow text-rf-muted mt-8">&mdash; {AGENT.name}</p>
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-5 md:pt-6">
          <p className="rf-body text-rf-text">
            I bring a background in interior architecture and design, a deep
            read of the Westside market, and the perspective of a former Broker
            of Record who led roughly 450 agents. You work with me directly,
            from the first conversation through closing and beyond.
          </p>
          <p className="rf-body text-rf-text mt-4">
            I&apos;m originally from Warsaw and work in English and Polish.
          </p>
          <Link href="/about" className="rf-btn-text mt-8">
            More about me <span aria-hidden="true">&rarr;</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Buying",
    body: "Clear guidance on financing, pricing and offer strategy, then careful negotiation through inspections and escrow.",
    href: "/buy",
    cta: "The buyer's guide",
  },
  {
    title: "Selling",
    body: "Pricing grounded in real comparable sales, thoughtful preparation and presentation, and marketing that reaches the right buyers.",
    href: "/sell",
    cta: "The seller's guide",
  },
  {
    title: "Life transitions",
    body: "Downsizing, relocation, probate and trust sales, and divorce sales, handled with discretion and care.",
    href: "/relocation",
    cta: "Relocating? Start here",
  },
];

/** Three ways she helps, as quiet text columns. */
export function ServicesSection() {
  return (
    <section className={`bg-rf-page py-20 md:py-28 ${shell}`}>
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="rf-h2 text-rf-heading max-w-2xl mb-14">
            How I can help
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="border-t-2 border-rf-ochre pt-6 h-full flex flex-col">
                <h3 className="font-serif text-2xl text-rf-heading mb-3">{s.title}</h3>
                <p className="rf-body-sm text-rf-muted flex-1">{s.body}</p>
                <Link href={s.href} className="rf-btn-text mt-6">
                  {s.cta} <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const reasons = [
  {
    title: "Experience and leadership",
    body: "As former Broker of Record for Keller Williams Santa Monica, Brentwood and Pacific Palisades, I bring that vantage point to every transaction.",
  },
  {
    title: "Market insight",
    body: "A close read of local pricing, buyer behavior and timing, so decisions are made on evidence rather than guesswork.",
  },
  {
    title: "An eye for design",
    body: "Honest perspective on layout, light, construction and potential, from a background in interior architecture.",
  },
  {
    title: "Personal representation",
    body: "Accessible, responsive and personally involved. You'll always know where things stand.",
  },
];

/** Why clients choose her, as a simple two-column list. */
export function WhySection() {
  return (
    <section className={`bg-rf-surface py-20 md:py-28 ${shell}`}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <p className="rf-eyebrow text-rf-accent mb-4">Why clients choose me</p>
          <h2 className="rf-h2 text-rf-heading">
            Calm, careful advice when the stakes are high.
          </h2>
        </Reveal>
        <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <dt className="flex items-center gap-3 font-serif text-xl text-rf-heading mb-2">
                <span aria-hidden="true" className="inline-block w-2 h-2 rounded-full bg-rf-accent" />
                {r.title}
              </dt>
              <dd className="rf-body-sm text-rf-muted">{r.body}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** The 13 areas she serves, linking to each guide. */
export function NeighborhoodsTeaser() {
  return (
    <section className={`bg-rf-page py-20 md:py-28 ${shell}`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <p className="rf-eyebrow text-rf-accent mb-4">Where I work</p>
            <h2 className="rf-h2 text-rf-heading max-w-xl">
              Thirteen Westside neighborhoods, each with its own guide.
            </h2>
          </Reveal>
          <Link href="/neighborhoods" className="rf-btn-ghost text-rf-heading self-start md:self-auto">
            All neighborhood guides
          </Link>
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-rf-border">
          {neighborhoods.map((n) => (
            <li key={n.slug} className="border-b border-rf-border">
              <Link
                href={`/neighborhoods/${n.slug}`}
                className="group flex items-center justify-between gap-3 py-4 pr-4 font-serif text-lg md:text-xl text-rf-heading hover:text-rf-accent transition-colors"
              >
                {n.name}
                <span aria-hidden="true" className="text-rf-ochre transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A few recent closings as plain cards. */
export function RecentSales({ properties }: { properties: SoldProperty[] }) {
  const recent = properties.slice(0, 3);
  if (recent.length === 0) return null;
  return (
    <section className={`bg-rf-surface py-20 md:py-28 ${shell}`}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal>
            <p className="rf-eyebrow text-rf-accent mb-4">Recently sold</p>
            <h2 className="rf-h2 text-rf-heading">A few recent closings.</h2>
          </Reveal>
          <Link href="/properties/sold" className="rf-btn-ghost text-rf-heading self-start md:self-auto">
            See all sales
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recent.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <PropertyCard property={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Closing invitation on a deep red band. */
export function ClosingCTA() {
  return (
    <section className={`bg-rf-accent text-white py-20 md:py-24 ${shell}`}>
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <h2 className="rf-display text-white">
            Let&apos;s talk about your <span className="italic">next move.</span>
          </h2>
          <p className="rf-body text-white/80 mt-6 max-w-xl mx-auto">
            Whether you&apos;re buying, selling or just thinking it over, start
            with a no-pressure conversation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link
              href="/contact#book"
              className="rf-btn-solid bg-white border-white text-rf-accent hover:bg-rf-black hover:border-rf-black hover:text-white"
            >
              Book a consultation
            </Link>
            <a href={SITE.phoneHref} className="rf-btn-ghost text-white">
              Call {SITE.phoneFormatted}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
