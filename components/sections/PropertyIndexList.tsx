"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Badge } from "@/components/ui/Badge";
import { easings } from "@/lib/motion";
import {
  OPERATION_LABELS,
  PROPERTY_TYPE_LABELS,
  type Property,
} from "@/lib/types/property";
import { cn, formatArea, formatCurrency } from "@/lib/utils";

interface PropertyIndexListProps {
  properties: Property[];
}

/**
 * fluid.glass Featured Projects pattern adapted for Gustavo Aldana Propiedades:
 * Rows rest in a subtle dimmed architectural baseline and illuminate to full
 * contrast on hover, revealing the Gold indicator bar and floating photo preview.
 */
export function PropertyIndexList({ properties }: PropertyIndexListProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div
      className="relative divide-y divide-hairline border-y border-hairline"
      onMouseLeave={() => setHoveredId(null)}
    >
      {properties.map((property) => {
        const isHovered = hoveredId === property.id;
        const cover = property.images[0];

        return (
          <Link
            key={property.id}
            href={`/propiedades/${property.slug}`}
            data-cursor="VER FICHA"
            onMouseEnter={() => setHoveredId(property.id)}
            onFocus={() => setHoveredId(property.id)}
            className={cn(
              "group relative grid grid-cols-1 items-center gap-4 py-6 pl-4 transition-colors duration-300 md:grid-cols-12 md:py-7",
              isHovered ? "border-b-hairline-strong" : ""
            )}
          >
            {/* Shared-layout animated Brand Gold bar appearing on hovered row */}
            {isHovered && (
              <motion.span
                layoutId="property-index-gold-bar"
                transition={{ duration: 0.36, ease: easings.outQuart }}
                aria-hidden="true"
                className="absolute bottom-2 left-0 top-2 w-[3px] bg-gold"
              />
            )}

            <motion.div
              animate={{
                x: isHovered ? 8 : 0,
                opacity: isHovered ? 1 : 0.48,
              }}
              transition={{ duration: 0.32, ease: easings.outQuart }}
              className="md:col-span-5"
            >
              <span className="mono-label block text-[10px] text-ink-muted">
                {property.crmCode} · {PROPERTY_TYPE_LABELS[property.propertyType]}
              </span>
              <h3 className="mt-1 text-xl font-normal tracking-tight text-ink sm:text-2xl">
                {property.title}
              </h3>
            </motion.div>

            <motion.div
              animate={{ opacity: isHovered ? 1 : 0.45 }}
              transition={{ duration: 0.28, ease: easings.outQuart }}
              className="flex flex-wrap items-center gap-2 md:col-span-4"
            >
              <Badge variant={isHovered ? "gold" : "default"}>
                {OPERATION_LABELS[property.operation]}
              </Badge>
              {property.specs.rooms > 0 && (
                <Badge variant="default">{property.specs.rooms} AMB</Badge>
              )}
              {property.specs.totalArea > 0 && (
                <Badge variant="default">
                  {formatArea(property.specs.totalArea)}
                </Badge>
              )}
              {property.specs.rooms === 0 && property.specs.totalArea === 0 && (
                <Badge variant="default">{property.locationLabel}</Badge>
              )}
            </motion.div>

            <motion.div
              animate={{ opacity: isHovered ? 1 : 0.45 }}
              transition={{ duration: 0.28, ease: easings.outQuart }}
              className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end"
            >
              <span className="tabular-nums text-base font-medium text-ink">
                {formatCurrency(property.price, property.currency)}
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ x: isHovered ? 6 : 0, opacity: isHovered ? 1 : 0.35 }}
                transition={{ duration: 0.28, ease: easings.outQuart }}
                className={cn(
                  "mono-label text-base",
                  isHovered ? "text-gold-deep" : "text-ink"
                )}
              >
                →
              </motion.span>
            </motion.div>

            {/* Floating architectural photo preview appearing smoothly on hover */}
            <AnimatePresence>
              {isHovered && cover && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 6 }}
                  transition={{ duration: 0.32, ease: easings.outQuart }}
                  className="pointer-events-none absolute right-14 top-1/2 z-20 hidden h-44 w-60 -translate-y-1/2 overflow-hidden border border-gold bg-inverse lg:block"
                >
                  <Image
                    src={cover.url}
                    alt={cover.alt}
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
        );
      })}
    </div>
  );
}
