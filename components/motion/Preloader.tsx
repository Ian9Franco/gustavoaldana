"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { easings } from "@/lib/motion";
import { brandInfo } from "@/lib/tokens";

let hasPlayedThisLoad = false;

interface PreloaderProps {
  onComplete?: () => void;
}

/**
 * Architectural intro preloader inspired by fluid.glass:
 * Warm limestone canvas, geometric GA monogram, masked wordmark reveal,
 * fine Gold progress hairline, and dramatic vertical curtain wipe.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !hasPlayedThisLoad);

  useEffect(() => {
    if (prefersReduced || hasPlayedThisLoad) {
      hasPlayedThisLoad = true;
      setVisible(false);
      onComplete?.();
      return;
    }

    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      hasPlayedThisLoad = true;
      setVisible(false);
      document.body.style.overflow = "";
      onComplete?.();
    }, 1350);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ga-preloader"
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: easings.dramatic }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas text-ink"
        >
          <div className="flex flex-col items-center px-6 text-center">
            {/* Geometric GA Monogram */}
            <motion.svg
              viewBox="0 0 36 32"
              fill="none"
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: easings.outQuart }}
              className="h-14 w-16 text-inverse"
            >
              <path
                d="M17.2 3L3 11.2V26.5L17.2 24.2V14.2H11.5V17.4H13.8V21.1L6.6 22.3V13.1L17.2 7V3Z"
                fill="currentColor"
              />
              <path
                d="M18.8 3L33 11.2V26.5L29.2 25.8V20.5L22.5 19.2V24.5L18.8 23.8V3ZM22.5 10.6V15.9L29.2 17.2V13.1L22.5 10.6Z"
                fill="#E1B857"
              />
            </motion.svg>

            {/* Masked Wordmark Reveal */}
            <div className="mt-6 overflow-hidden">
              <motion.p
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: 0.14,
                  ease: easings.outQuart,
                }}
                className="text-2xl font-light tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Gustavo <span className="text-gold-deep">Aldana</span>{" "}
                <span className="opacity-70">Propiedades</span>
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32, ease: easings.outQuart }}
              className="mono-label mt-2.5 text-[10px] text-ink-muted"
            >
              + {brandInfo.license} · {brandInfo.address.toUpperCase()}
            </motion.p>

            {/* Architectural 1px Gold Progress Line */}
            <div className="mt-8 h-px w-48 overflow-hidden bg-hairline sm:w-64">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, ease: easings.outQuart }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-gold-deep"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
