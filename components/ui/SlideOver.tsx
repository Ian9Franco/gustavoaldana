"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SlideOverProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  widthClass?: string;
}

/**
 * Right-side slide-over architectural drawer on warm limestone canvas,
 * directly inspired by fluid.glass's Quote Panel.
 */
export function SlideOver({
  open,
  onClose,
  title,
  eyebrow = "CONSULTA Y VISITAS",
  children,
  widthClass = "w-full max-w-4xl",
}: SlideOverProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transitions.base}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={transitions.drawer}
            className={cn(
              "relative z-10 flex h-full flex-col border-l border-hairline bg-canvas text-ink",
              widthClass
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-6 sm:px-10 sm:py-8">
              <div>
                <p className="mono-label text-ink-muted">+ {eyebrow}</p>
                <h2 className="display-md mt-2 text-ink">{title}</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar panel"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-hairline text-ink transition-colors hover:bg-inverse hover:text-ink-inverse"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
