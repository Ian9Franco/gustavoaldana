"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Check } from "lucide-react";
import { easings, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface CustomSelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface CustomSelectProps<T extends string = string> {
  options: CustomSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
  prefix?: string;
  placeholder?: string;
  tone?: "light" | "smoked";
  placement?: "bottom" | "top";
  className?: string;
  id?: string;
}

export function CustomSelect<T extends string = string>({
  options,
  value,
  onChange,
  label,
  prefix,
  placeholder = "Seleccionar",
  tone = "light",
  placement = "bottom",
  className,
  id,
}: CustomSelectProps<T>) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );

  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setHighlightedIndex(
          (prev) => (prev - 1 + options.length) % options.length
        );
      } else if (event.key === "Enter") {
        event.preventDefault();
        const target = options[highlightedIndex];
        if (target) {
          onChange(target.value);
          setOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, highlightedIndex, options, onChange]);

  const isSmoked = tone === "smoked";

  return (
    <div ref={containerRef} className={cn("relative flex flex-col gap-2", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className={cn(
            "mono-label",
            isSmoked ? "text-white/65" : "text-ink-secondary"
          )}
        >
          {label}
        </label>
      )}

      <button
        id={fieldId}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          setHighlightedIndex(
            Math.max(
              0,
              options.findIndex((o) => o.value === value)
            )
          );
          setOpen((prev) => !prev);
        }}
        className={cn(
          "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-none border px-4 text-left transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-2",
          isSmoked
            ? "mono-label h-12 border-white/25 bg-[#0C192E]/65 text-[11px] text-white hover:border-gold hover:bg-[#0C192E]/85 focus-visible:outline-gold"
            : "h-[46px] border-hairline bg-elevated/70 text-sm text-ink hover:border-inverse hover:bg-elevated focus-visible:outline-ink",
          open && (isSmoked ? "border-gold bg-[#0C192E]/90" : "border-inverse bg-elevated")
        )}
      >
        <span className="truncate">
          {prefix && (
            <span className={cn("mr-1.5", isSmoked ? "text-gold-light/85" : "text-ink-muted")}>
              {prefix}
            </span>
          )}
          <span>{selectedOption?.label ?? placeholder}</span>
        </span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={transitions.fast}
          className={cn(
            "shrink-0 transition-colors",
            isSmoked
              ? "text-gold-light group-hover:text-gold"
              : "text-ink-secondary group-hover:text-ink"
          )}
        >
          <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.6} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{
              opacity: 0,
              y: placement === "top" ? 8 : -8,
              scale: 0.985,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: placement === "top" ? 6 : -6,
              scale: 0.985,
            }}
            transition={{ duration: 0.22, ease: easings.architectural }}
            className={cn(
              "absolute left-0 right-0 z-50 max-h-64 overflow-y-auto py-1",
              placement === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5",
              isSmoked
                ? "glass-smoked-sheen text-white"
                : "border border-hairline-strong bg-canvas text-ink"
            )}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isHighlighted = index === highlightedIndex;
              return (
                <motion.li
                  key={option.value}
                  role="option"
                  aria-selected={isSelected}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.18,
                    delay: Math.min(index * 0.02, 0.14),
                    ease: easings.architectural,
                  }}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "relative flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 transition-colors duration-150",
                    isSmoked ? "mono-label text-[11px]" : "text-sm",
                    isSmoked
                      ? isHighlighted || isSelected
                        ? "bg-gold/18 text-gold-light"
                        : "text-white/80 hover:bg-gold/12 hover:text-white"
                      : isHighlighted || isSelected
                        ? "bg-inverse text-ink-inverse"
                        : "text-ink hover:bg-subtle"
                  )}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={transitions.fast}
                      className="shrink-0 text-gold"
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={1.85} />
                    </motion.span>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
