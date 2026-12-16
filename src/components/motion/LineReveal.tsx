"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SOFT_EASE = [0.25, 0.1, 0.25, 1] as const;

interface LineRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export function LineReveal({
  children,
  delay = 0,
  duration = 1,
  className,
}: LineRevealProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <span ref={ref} className={`block ${className ?? ""}`}>
      {/* A soft fade rather than the template's masked slide-up. */}
      <motion.span
        className="block"
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration, delay, ease: SOFT_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface MultiLineRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  baseDelay?: number;
  stagger?: number;
}

export function MultiLineReveal({
  text,
  as: Tag = "h2",
  className,
  lineClassName,
  baseDelay = 0,
  stagger = 0.08,
}: MultiLineRevealProps) {
  const words = text.split("\n").filter(Boolean);
  return (
    <Tag className={className}>
      {words.map((line, i) => (
        <LineReveal key={i} delay={baseDelay + i * stagger} className={lineClassName}>
          {line}
        </LineReveal>
      ))}
    </Tag>
  );
}
