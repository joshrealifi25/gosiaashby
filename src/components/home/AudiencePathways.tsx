"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { AGENT } from "@/config/agent";

const slides = [
  {
    image: "/images/properties/2170-sunset-plaza.jpg",
    alt: "Home interior",
    label: "For Buyers",
    heading: "Buy with an edge",
    body: "Clear guidance on financing, offer strategy, inspections and escrow, plus strategic offers that stand out in competitive markets.",
  },
  {
    image: "/images/properties/1830-westholme.jpg",
    alt: "Home exterior",
    label: "For Sellers",
    heading: "Sell with intention",
    body: "Pricing grounded in market data, thoughtful preparation and staging, and positioning that attracts the right buyers.",
  },
  {
    image: "/images/properties/1750-camino-palmero.jpg",
    alt: "Neighborhood street",
    label: "Life Transitions",
    heading: "Guidance when it matters",
    body: `Downsizing, relocation, probate and trust sales, and divorce sales, handled with discretion and care by ${AGENT.firstName} personally.`,
  },
];

export function AudiencePathways() {
  return (
    <section className="bg-rf-surface py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
          {slides.map((slide, i) => (
            <Reveal key={slide.label} delay={i * 0.12}>
              <div className="group">
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="rf-eyebrow text-rf-muted mb-3">{slide.label}</p>
                <h3 className="font-serif text-2xl md:text-3xl text-rf-heading mb-3">
                  {slide.heading}
                </h3>
                <p className="rf-body-sm text-rf-muted">{slide.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
