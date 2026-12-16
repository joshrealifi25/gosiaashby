"use client";

import { Reveal } from "@/components/motion/Reveal";

interface WipeRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for call-site compatibility; content simply fades up. */
  direction?: "up" | "down" | "left" | "right";
}

/** A quiet fade-up in place of the template's clip-path wipe. */
export function WipeReveal({ children, className }: WipeRevealProps) {
  return <Reveal className={className}>{children}</Reveal>;
}
