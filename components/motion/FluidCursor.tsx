"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { easings } from "@/lib/motion";

/**
 * Frosted/smoked architectural hover cursor inspired by fluid.glass (.cursor).
 * Appears smoothly whenever the desktop pointer hovers any element with `data-cursor="LABEL"`.
 */
export function FluidCursor() {
  const prefersReduced = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 460, damping: 38, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 460, damping: 38, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX + 20);
      mouseY.set(event.clientY + 20);

      const target = (event.target as HTMLElement | null)?.closest?.(
        "[data-cursor]"
      ) as HTMLElement | null;
      const nextLabel = target?.getAttribute("data-cursor") ?? null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => setLabel(null);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (!enabled) return null;

  const visible = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.88,
      }}
      transition={{ duration: 0.22, ease: easings.outQuart }}
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:flex"
    >
      <div className="glass-smoked-sheen flex h-10 min-w-[116px] items-center justify-center gap-2 px-4 text-gold-light">
        <span className="h-1.5 w-1.5 rotate-45 border border-gold bg-gold/40" />
        <span className="mono-label text-[10px] tracking-[0.12em] text-white">
          {label ?? ""}
        </span>
      </div>
    </motion.div>
  );
}
