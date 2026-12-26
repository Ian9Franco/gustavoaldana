"use client";

import { motion } from "motion/react";
import { transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string = string> {
  items: TabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  layoutId?: string;
  className?: string;
}

export function Tabs<T extends string = string>({
  items,
  activeId,
  onChange,
  layoutId = "architectural-tabs",
  className,
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex flex-wrap items-center border border-hairline bg-elevated/40 p-1",
        className
      )}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              "mono-label relative cursor-pointer px-4 py-2.5 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink",
              isActive ? "text-ink-inverse" : "text-ink-secondary hover:text-ink"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={transitions.base}
                className="absolute inset-0 bg-inverse"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              <span>{item.label}</span>
              {typeof item.count === "number" && (
                <span className="tabular-nums opacity-65">({item.count})</span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
