"use client";

import { useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Loader2 } from "lucide-react";
import { easings } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "accent"
  | "outline"
  | "ghost"
  | "frosted"
  | "smoked"
  | "whatsapp";

type ButtonSize = "sm" | "md" | "lg";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  prefixArrow?: "bent" | "right" | "none";
  loading?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-inverse text-ink-inverse border border-inverse hover:border-gold hover:text-ink",
  accent:
    "bg-gold text-ink border border-gold hover:border-inverse hover:text-ink-inverse",
  outline:
    "bg-transparent text-ink border border-hairline-strong hover:border-inverse hover:text-ink-inverse",
  ghost:
    "bg-transparent text-ink border border-transparent hover:text-gold-deep px-0",
  frosted:
    "glass-frosted text-ink-inverse hover:border-gold hover:text-ink",
  smoked:
    "glass-smoked text-ink-inverse hover:border-gold hover:text-gold-light",
  whatsapp:
    "bg-inverse text-ink-inverse border border-inverse hover:border-whatsapp/70",
};

const sweepStyles: Partial<Record<ButtonVariant, string>> = {
  primary: "bg-gold",
  accent: "bg-inverse",
  outline: "bg-inverse",
  frosted: "bg-gold",
  smoked: "bg-inverse-deep/90",
  whatsapp: "bg-inverse-deep",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[11px]",
  md: "h-11 px-5 text-[11px]",
  lg: "h-13 px-6 text-[12px]",
};

/**
 * fluid.glass signature bent-arrow (↳) that retracts its stem and closes its
 * arrowhead into a hollow geometric diamond (◇) on hover.
 */
function MorphArrow({
  hovered,
  type,
}: {
  hovered: boolean;
  type: "bent" | "right";
}) {
  return (
    <svg
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden="true"
      className="h-3 w-4 shrink-0 overflow-visible"
    >
      <motion.path
        d={type === "bent" ? "M1 1V7H12.5" : "M1 6H12.5"}
        stroke="currentColor"
        strokeWidth="1.15"
        initial={false}
        animate={{ pathLength: hovered ? 0 : 1, opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.42, ease: easings.outQuart }}
      />
      <motion.rect
        x="9.5"
        y={type === "bent" ? "4.5" : "3.5"}
        width="4.8"
        height="4.8"
        transform={
          type === "bent"
            ? "rotate(45 11.9 6.9)"
            : "rotate(45 11.9 5.9)"
        }
        stroke="currentColor"
        strokeWidth="1.15"
        initial={false}
        animate={{
          pathLength: hovered ? 1 : 0.52,
          scale: hovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.48, ease: easings.outQuart }}
      />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  prefixArrow = "bent",
  loading = false,
  children,
  className,
  ...rest
}: ButtonProps) {
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const classes = cn(
    "mono-label group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-none transition-colors duration-400 ease-[cubic-bezier(0.165,0.84,0.44,1)] active:scale-[0.985] focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-45 cursor-pointer select-none",
    variantStyles[variant],
    variant !== "ghost" && sizeStyles[size],
    variant === "ghost" && "py-1.5",
    className
  );

  const sweepClass = sweepStyles[variant];
  const isHovered = hovered && !prefersReduced;

  const content = (
    <>
      {/* Architectural curtain hover sweep */}
      {sweepClass && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover:scale-y-100",
            sweepClass
          )}
        />
      )}

      {/* fluid.glass directional underline wipe on ghost links */}
      {variant === "ghost" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(1,0,0,1)] group-hover:origin-left group-hover:scale-x-100"
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-2.5">
        {loading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : variant === "whatsapp" ? (
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-whatsapp shrink-0 transition-transform duration-300 group-hover:scale-125"
          />
        ) : prefixArrow !== "none" ? (
          <MorphArrow hovered={isHovered} type={prefixArrow} />
        ) : null}

        {/* Dual-line vertical roll inspired by fluid.glass .base-button */}
        <span className="relative inline-flex h-[1.35em] flex-col overflow-hidden">
          <motion.span
            initial={false}
            animate={{ y: isHovered ? "-100%" : "0%" }}
            transition={{ duration: 0.48, ease: easings.outQuart }}
            className="flex h-[1.35em] shrink-0 items-center"
          >
            {children}
          </motion.span>
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ y: isHovered ? "-100%" : "0%" }}
            transition={{ duration: 0.48, ease: easings.outQuart }}
            className="flex h-[1.35em] shrink-0 items-center"
          >
            {children}
          </motion.span>
        </span>
      </span>
    </>
  );

  const hoverHandlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
  };

  if ("href" in rest && typeof rest.href === "string") {
    const { href, external, ...anchorProps } = rest;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...hoverHandlers}
          {...anchorProps}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...hoverHandlers} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      disabled={loading || buttonProps.disabled}
      className={classes}
      {...hoverHandlers}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
