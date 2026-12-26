"use client";

import { cn } from "@/lib/utils";

export interface ChipOption<T extends string = string> {
  value: T;
  label: string;
}

interface ChipToggleGroupProps<T extends string = string> {
  options: ChipOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

/**
 * Sharp-cornered rectangular toggle chips inspired by fluid.glass's Quote drawer.
 */
export function ChipToggleGroup<T extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: ChipToggleGroupProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn("flex flex-wrap gap-2", className)}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "mono-label cursor-pointer rounded-none border px-4 py-2.5 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink",
              active
                ? "border-inverse bg-inverse text-ink-inverse"
                : "border-hairline bg-transparent text-ink hover:border-ink"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
