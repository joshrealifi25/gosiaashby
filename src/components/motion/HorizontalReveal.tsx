"use client";

import { Reveal } from "@/components/motion/Reveal";

interface HorizontalRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for call-site compatibility; the reveal is a gentle fade-up. */
  from?: "left" | "right";
  distance?: number;
  span?: number;
}

/**
 * Gosia's site uses a quiet fade-up everywhere instead of the sideways
 * scroll-linked slides of the original template.
 */
export function HorizontalReveal({ children, className }: HorizontalRevealProps) {
  return <Reveal className={className}>{children}</Reveal>;
}
