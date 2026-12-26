import type { Transition } from "motion/react";

/**
 * Exact architectural motion tokens calibrated from fluid.glass (Exo Ape):
 * Measured exponential deceleration, silky hover reveals, GPU-only properties.
 */
export const easings = {
  /** Primary fluid.glass reveal & hover ease (--ease-out-quart) */
  architectural: [0.165, 0.84, 0.44, 1] as const,
  outQuart: [0.165, 0.84, 0.44, 1] as const,
  outCubic: [0.215, 0.61, 0.355, 1] as const,
  dramatic: [0.77, 0, 0.175, 1] as const,
  /** Directional underline wipe ease */
  wipe: [1, 0, 0, 1] as const,
  linear: [0, 0, 1, 1] as const,
};

export const durations = {
  fast: 0.2,
  base: 0.42,
  hover: 0.52,
  editorial: 0.78,
  slow: 1.1,
} as const;

export const transitions: Record<
  "fast" | "base" | "hover" | "editorial" | "drawer",
  Transition
> = {
  fast: {
    duration: durations.fast,
    ease: easings.outQuart,
  },
  base: {
    duration: durations.base,
    ease: easings.outQuart,
  },
  hover: {
    duration: durations.hover,
    ease: easings.outQuart,
  },
  editorial: {
    duration: durations.editorial,
    ease: easings.outQuart,
  },
  drawer: {
    duration: 0.56,
    ease: easings.dramatic,
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.16,
} as const;
