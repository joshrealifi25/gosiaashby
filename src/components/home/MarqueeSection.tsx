"use client";

import { MarqueeStrip } from "@/components/motion/MarqueeStrip";
import { AGENT } from "@/config/agent";

const LOCATIONS = [...AGENT.serviceAreas];

export function MarqueeSection() {
  return (
    <section className="bg-rf-page py-6 border-y border-rf-border overflow-hidden">
      <MarqueeStrip
        items={LOCATIONS}
        speed={35}
        separator="  ·  "
        className="text-rf-muted"
        itemClassName="rf-display text-[clamp(1rem,2.5vw,2rem)] whitespace-nowrap"
      />
    </section>
  );
}
