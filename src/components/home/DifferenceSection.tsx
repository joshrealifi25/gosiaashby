"use client";

import { Reveal } from "@/components/motion/Reveal";
import { LineReveal } from "@/components/motion/LineReveal";
import { AGENT } from "@/config/agent";

// From Gosia's intake: what makes her different.
const features = [
  {
    number: "01",
    title: "Experience & Leadership",
    description:
      `As former Broker of Record for Keller Williams Santa Monica, Brentwood and Pacific Palisades, ${AGENT.firstName} oversaw roughly 450 agents. That vantage point shows in every transaction.`,
  },
  {
    number: "02",
    title: "Market Insight",
    description:
      "A deep understanding of local market dynamics, buyer behavior and pricing trends to recognize opportunities, anticipate shifts and make well-informed decisions.",
  },
  {
    number: "03",
    title: "Relationships",
    description:
      "Strong professional relationships across the real estate community, and a reputation for integrity and follow-through, keep transactions moving forward.",
  },
  {
    number: "04",
    title: "Personal Representation",
    description:
      `You work directly with ${AGENT.firstName}. Accessible, responsive, proactive and personally involved from the first conversation through closing and beyond.`,
  },
];

export function DifferenceSection() {
  return (
    <section className="bg-rf-page py-20 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <Reveal>
          <span className="rf-block-name text-rf-accent">The Difference</span>
        </Reveal>

        <div className="pt-20">
          <h2 className="rf-display text-rf-heading mb-6 max-w-5xl">
            <LineReveal delay={0}>Why clients choose</LineReveal>
            <LineReveal delay={0.08}>{AGENT.name}.</LineReveal>
          </h2>

          <div className="h-px bg-rf-accent/40 mb-12 md:mb-16" />

          {/* 2x2 feature grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {features.map((feature, i) => (
              <Reveal key={feature.number} delay={i * 0.08}>
                <div className="bg-white border border-rf-border p-6 sm:p-8 md:p-12 flex flex-col justify-between min-h-[200px] md:min-h-[280px] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-rf-accent/40">
                  <span className="font-serif text-5xl md:text-6xl text-rf-ochre/70 select-none">
                    {feature.number}
                  </span>

                  <div className="mt-auto">
                    <p className="font-serif text-2xl text-rf-heading mb-3">
                      {feature.title}
                    </p>
                    <p className="rf-body-sm text-rf-text">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
