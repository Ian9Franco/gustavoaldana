"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { easings, durations, viewportOnce } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{
        duration: durations.editorial,
        delay,
        ease: easings.architectural,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
