import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  tone?: "default" | "inverse";
}

export function Divider({
  label,
  tone = "default",
  className,
  ...props
}: DividerProps) {
  const lineClass = tone === "inverse" ? "bg-hairline-inverse" : "bg-hairline";

  if (!label) {
    return (
      <div
        role="separator"
        className={cn("h-px w-full", lineClass, className)}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      className={cn("flex w-full items-center gap-4", className)}
      {...props}
    >
      <span
        className={cn(
          "mono-label shrink-0",
          tone === "inverse" ? "text-ink-inverse/70" : "text-ink-muted"
        )}
      >
        + {label}
      </span>
      <span className={cn("h-px flex-1", lineClass)} />
    </div>
  );
}
