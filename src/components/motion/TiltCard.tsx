"use client";

import { Reveal } from "@/components/motion/Reveal";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for call-site compatibility; cards simply fade up. */
  tilt?: number;
  from?: "left" | "right";
}

export function TiltCard({ children, className }: TiltCardProps) {
  return <Reveal className={className}>{children}</Reveal>;
}
