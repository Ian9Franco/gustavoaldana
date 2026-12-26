"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxMediaProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

/**
 * Controlled GSAP ScrollTrigger vertical parallax for full-bleed architectural photography.
 * Automatically bypassed when prefers-reduced-motion is enabled.
 */
export function ParallaxMedia({
  children,
  speed = 12,
  className,
}: ParallaxMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const media = mediaRef.current;
    if (!container || !media) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { yPercent: -speed / 2 },
        {
          yPercent: speed / 2,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={containerRef} className={cn("relative overflow-hidden", className)}>
      <div ref={mediaRef} className="h-[114%] w-full -mt-[7%] relative">
        {children}
      </div>
    </div>
  );
}
