import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps extends HTMLAttributes<HTMLParagraphElement> {
  tone?: "default" | "inverse" | "muted";
  symbol?: string;
}

export function Eyebrow({
  children,
  className,
  tone = "default",
  symbol = "+",
  ...props
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "mono-label inline-flex items-center gap-2",
        tone === "default" && "text-ink",
        tone === "muted" && "text-ink-muted",
        tone === "inverse" && "text-ink-inverse/80",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="opacity-65">
        {symbol}
      </span>
      <span>{children}</span>
    </p>
  );
}
