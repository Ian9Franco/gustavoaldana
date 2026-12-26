"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { easings } from "@/lib/motion";
import {
  OPERATION_LABELS,
  PROPERTY_TYPE_LABELS,
  STATUS_LABELS,
  type Property,
} from "@/lib/types/property";
import { cn, formatArea, formatCurrency } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface PropertyCardProps {
  property: Property;
  onScheduleVisit?: (property: Property) => void;
  className?: string;
}

export function PropertyCard({
  property,
  onScheduleVisit,
  className,
}: PropertyCardProps) {
  const prefersReduced = useReducedMotion();
  const cover = property.images[0];
  const whatsappUrl = buildWhatsAppUrl({
    propertyTitle: property.title,
    crmCode: property.crmCode,
  });

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -5 }}
      transition={{ duration: 0.35, ease: easings.architectural }}
      className={cn(
        "group relative flex flex-col border border-hairline bg-canvas transition-colors duration-300 hover:border-inverse",
        className
      )}
    >
      {/* Animated Brand Gold top accent line on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 z-20 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <Link
        href={`/propiedades/${property.slug}`}
        data-cursor="VER FICHA"
        className="relative block aspect-[4/3] w-full overflow-hidden bg-subtle"
      >
        {cover && (
          <Image
            src={cover.url}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.165,0.84,0.44,1)] group-hover:scale-[1.09]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C192E]/75 via-transparent to-[#0C192E]/25 transition-opacity duration-300 group-hover:opacity-90"
        />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge variant="gold">{OPERATION_LABELS[property.operation]}</Badge>
            {property.status !== "disponible" && (
              <Badge
                variant={
                  property.status === "exclusiva" ? "solid" : "reserved"
                }
              >
                {STATUS_LABELS[property.status]}
              </Badge>
            )}
          </div>
          <span className="mono-label text-[10px] text-white/90">
            {property.crmCode}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
          <p className="tabular-nums text-xl font-normal tracking-tight sm:text-2xl">
            {formatCurrency(property.price, property.currency)}
          </p>
          <span className="mono-label glass-smoked px-3 py-1.5 text-[10px] text-gold-light opacity-0 translate-y-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
            → VER FICHA
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="mono-label text-[10px] text-ink-muted">
              + {PROPERTY_TYPE_LABELS[property.propertyType]} ·{" "}
              {property.locationLabel}
            </span>
          </div>

          <h3 className="mt-2.5 text-xl font-normal tracking-tight text-ink">
            <Link
              href={`/propiedades/${property.slug}`}
              className="transition-colors duration-200 group-hover:text-gold-deep"
            >
              {property.title}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
            {property.subtitle}
          </p>
        </div>

        <div className="mt-5 border-t border-hairline pt-4">
          {(property.specs.totalArea > 0 ||
            property.specs.rooms > 0 ||
            property.specs.bedrooms > 0 ||
            property.specs.garages > 0) && (
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary tabular-nums">
              {property.specs.totalArea > 0 && (
                <span>{formatArea(property.specs.totalArea)} tot.</span>
              )}
              {property.specs.rooms > 0 && (
                <span>{property.specs.rooms} amb.</span>
              )}
              {property.specs.bedrooms > 0 && (
                <span>{property.specs.bedrooms} dorm.</span>
              )}
              {property.specs.garages > 0 && (
                <span>{property.specs.garages} coch.</span>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {onScheduleVisit ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onScheduleVisit(property)}
              >
                Agendar visita
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                href={`/propiedades/${property.slug}`}
              >
                Ver propiedad
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              prefixArrow="right"
              href={whatsappUrl}
              external
              className="text-ink-secondary hover:text-ink"
            >
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
