import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  surface?: "canvas" | "elevated" | "subtle" | "smoked" | "frosted";
  padded?: boolean;
}

const surfaceStyles = {
  canvas: "bg-canvas border border-hairline text-ink",
  elevated: "bg-elevated border border-hairline text-ink",
  subtle: "bg-subtle border border-hairline text-ink",
  smoked: "glass-smoked-sheen text-ink-inverse",
  frosted: "glass-frosted text-ink-inverse",
};

export function Card({
  surface = "canvas",
  padded = true,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-none",
        surfaceStyles[surface],
        padded && "p-6 sm:p-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
