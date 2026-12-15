"use client";

import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { LineReveal } from "@/components/motion/LineReveal";
import { AGENT, YEARS_EXPERIENCE } from "@/config/agent";
import type { AgentStat } from "@/lib/trestle";

/** `stats` come from the MLS; pass an empty array to hide the row. */
export function BeliefSection({ stats }: { stats: AgentStat[] }) {
  return (
    <section className="rf-section bg-rf-page text-rf-heading py-20 md:py-32 relative">
      <Reveal>
        <span className="rf-block-name text-rf-accent">Philosophy</span>
      </Reveal>

      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <h2 className="rf-display-sm text-rf-heading mb-10 max-w-3xl">
          <LineReveal delay={0}>A home is much more</LineReveal>
          <LineReveal delay={0.1}>than a property.</LineReveal>
        </h2>

        <Reveal delay={0.15}>
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
            <p className="rf-body-serif text-rf-text">
              It&apos;s the place that inspires us, shapes our everyday
              experiences, and gives us the opportunity to live our best lives.
            </p>
            <p className="rf-body text-rf-muted">
              {AGENT.firstName} brings {YEARS_EXPERIENCE} years of Westside
              experience, a background in interior architecture and design, and
              the perspective of a former Broker of Record to every client. You
              work with her directly, from the first conversation through
              closing and beyond.
            </p>
          </div>
        </Reveal>

        {stats.length > 0 && <div className="h-px bg-rf-border mb-12 md:mb-16" />}

        {/* Stats row — live MLS numbers */}
        <div className="grid grid-cols-2 gap-6 md:gap-12">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="font-serif leading-none text-rf-heading text-4xl sm:text-5xl md:text-6xl mb-3">
                <CountUp
                  end={stat.end}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="font-serif leading-none text-rf-heading text-4xl sm:text-5xl md:text-6xl"
                />
              </div>
              <p className="rf-eyebrow text-rf-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
