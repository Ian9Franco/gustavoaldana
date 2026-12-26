import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "solid"
  | "gold"
  | "subtle"
  | "frosted"
  | "exclusive"
  | "reserved";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "border border-hairline text-ink-secondary bg-transparent",
  solid: "border border-inverse bg-inverse text-ink-inverse",
  gold: "border border-gold bg-gold text-ink font-medium",
  subtle: "border border-hairline bg-subtle text-ink",
  frosted: "glass-frosted text-ink-inverse",
  exclusive: "border border-gold-deep/45 bg-gold/20 text-ink",
  reserved: "border border-danger/30 bg-danger/10 text-danger",
};

/**
 * Pill-shaped monospace tag — the intentional rounded accent in an otherwise sharp 0px grid.
 */
export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "mono-label inline-flex items-center rounded-full px-3 py-1 text-[10px]",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
