"use client";

import { motion, useReducedMotion } from "motion/react";
import { easings, durations, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TextSplitProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function TextSplit({
  text,
  as = "h2",
  className,
  delay = 0,
  immediate,
}: TextSplitProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;
  const animateOnMount = immediate ?? as === "h1";

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const words = text.split(" ");

  return (
    <Tag className={cn("flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]", className)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em]">
          <motion.span
            className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            {...(animateOnMount
              ? { animate: { y: "0%", opacity: 1 } }
              : {
                  whileInView: { y: "0%", opacity: 1 },
                  viewport: viewportOnce,
                })}
            transition={{
              duration: durations.editorial,
              delay: delay + index * 0.04,
              ease: easings.architectural,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
