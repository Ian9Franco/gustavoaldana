"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, List } from "lucide-react";
import { SiteShell, useVisitDrawer } from "@/components/sections/SiteShell";
import { PropertyIndexList } from "@/components/sections/PropertyIndexList";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { Tabs } from "@/components/ui/Tabs";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { easings, transitions } from "@/lib/motion";
import {
  PROPERTY_TYPE_LABELS,
  type Property,
  type PropertyFilterParams,
  type PropertyOperation,
  type PropertyType,
} from "@/lib/types/property";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const TYPE_FILTER_OPTIONS: { value: PropertyType | "all"; label: string }[] = [
  { value: "all", label: "Todos los tipos" },
  ...(Object.entries(PROPERTY_TYPE_LABELS) as [PropertyType, string][]).map(
    ([value, label]) => ({ value, label })
  ),
];

const ROOMS_OPTIONS = [
  { value: "", label: "Indistinto" },
  { value: "1", label: "1+ amb." },
  { value: "2", label: "2+ amb." },
  { value: "3", label: "3+ amb." },
  { value: "4", label: "4+ amb." },
  { value: "5", label: "5+ amb." },
];

const SORT_OPTIONS: {
  value: NonNullable<PropertyFilterParams["sort"]>;
  label: string;
}[] = [
  { value: "recent", label: "Más recientes" },
  { value: "price_asc", label: "Menor precio" },
  { value: "price_desc", label: "Mayor precio" },
  { value: "area_desc", label: "Mayor superficie" },
];

interface CatalogClientProps {
  initialProperties: Property[];
  initialFilters: PropertyFilterParams;
  source: "crm-mock" | "propi-api" | "supabase";
}

function CatalogContent({
  initialProperties,
  initialFilters,
  source,
}: CatalogClientProps) {
  const { openVisitDrawer } = useVisitDrawer();

  const [operation, setOperation] = useState<PropertyOperation | "all">(
    initialFilters.operation ?? "all"
  );
  const [propertyType, setPropertyType] = useState<PropertyType | "all">(
    initialFilters.propertyType ?? "all"
  );
  const [minRooms, setMinRooms] = useState<string>(
    initialFilters.minRooms ? String(initialFilters.minRooms) : ""
  );
  const [query, setQuery] = useState<string>(initialFilters.query ?? "");
  const [sort, setSort] = useState<NonNullable<PropertyFilterParams["sort"]>>(
    initialFilters.sort ?? "recent"
  );
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");

  const filtered = useMemo(() => {
    let list = [...initialProperties];

    if (operation !== "all") {
      list = list.filter((item) => item.operation === operation);
    }
    if (propertyType !== "all") {
      list = list.filter((item) => item.propertyType === propertyType);
    }
    if (minRooms) {
      const roomsNum = Number(minRooms);
      if (!Number.isNaN(roomsNum)) {
        list = list.filter((item) => item.specs.rooms >= roomsNum);
      }
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.crmCode.toLowerCase().includes(q) ||
          item.locationLabel.toLowerCase().includes(q) ||
          item.amenities.some((a) => a.toLowerCase().includes(q))
      );
    }

    switch (sort) {
      case "price_asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "area_desc":
        list.sort((a, b) => b.specs.totalArea - a.specs.totalArea);
        break;
      case "recent":
      default:
        list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        break;
    }

    return list;
  }, [initialProperties, operation, propertyType, minRooms, query, sort]);

  const hasActiveFilters =
    operation !== "all" ||
    propertyType !== "all" ||
    minRooms !== "" ||
    query.trim() !== "";

  function resetFilters() {
    setOperation("all");
    setPropertyType("all");
    setMinRooms("");
    setQuery("");
    setSort("recent");
  }

  return (
    <div className="pb-[calc(var(--floating-nav-space)+2.5rem)] pt-12 sm:pt-16">
      <Container>
        {/* Header */}
        <section className="pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow>
              CATÁLOGO DE PROPIEDADES ·{" "}
              {source === "supabase"
                ? "SUPABASE EN VIVO"
                : source === "propi-api"
                  ? "PROPI CRM EN VIVO"
                  : "VISTA PREVIA CRM"}
            </Eyebrow>
            <span className="mono-label text-ink-muted tabular-nums">
              {filtered.length}{" "}
              {filtered.length === 1 ? "PROPIEDAD" : "PROPIEDADES"}
            </span>
          </div>

          <h1 className="display-lg mt-4 max-w-3xl text-ink">
            Explorá nuestra cartera disponible.
          </h1>
        </section>

        {/* Operation Tabs + View Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
          <Tabs
            layoutId="catalog-operation-tabs"
            activeId={operation}
            onChange={setOperation}
            items={[
              { id: "all", label: "Todas", count: initialProperties.length },
              {
                id: "venta",
                label: "Venta",
                count: initialProperties.filter((p) => p.operation === "venta")
                  .length,
              },
              {
                id: "alquiler",
                label: "Alquiler",
                count: initialProperties.filter(
                  (p) => p.operation === "alquiler"
                ).length,
              },
              {
                id: "temporario",
                label: "Temporario",
                count: initialProperties.filter(
                  (p) => p.operation === "temporario"
                ).length,
              },
            ]}
          />

          <div className="inline-flex border border-hairline">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Vista en grilla"
              aria-pressed={viewMode === "grid"}
              className={cn(
                "mono-label inline-flex cursor-pointer items-center gap-2 px-3.5 py-2.5 text-[10px] transition-colors",
                viewMode === "grid"
                  ? "bg-inverse text-ink-inverse"
                  : "text-ink-secondary hover:text-ink"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Grilla</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-label="Vista en índice"
              aria-pressed={viewMode === "index"}
              className={cn(
                "mono-label inline-flex cursor-pointer items-center gap-2 border-l border-hairline px-3.5 py-2.5 text-[10px] transition-colors",
                viewMode === "index"
                  ? "bg-inverse text-ink-inverse"
                  : "text-ink-secondary hover:text-ink"
              )}
            >
              <List className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Índice</span>
            </button>
          </div>
        </div>

        {/* Architectural Filter Bar */}
        <section
          aria-label="Filtros de propiedades"
          className="mt-6 grid gap-4 border border-hairline bg-elevated/45 p-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <Input
              label="Buscar"
              name="catalog-q"
              placeholder="Título, código CRM, amenities..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="lg:col-span-3">
            <CustomSelect
              id="catalog-type"
              label="Tipo de propiedad"
              value={propertyType}
              onChange={setPropertyType}
              options={TYPE_FILTER_OPTIONS}
            />
          </div>

          <div className="lg:col-span-2">
            <CustomSelect
              id="catalog-rooms"
              label="Ambientes mín."
              value={minRooms}
              onChange={setMinRooms}
              options={ROOMS_OPTIONS}
            />
          </div>

          <div className="lg:col-span-3">
            <CustomSelect
              id="catalog-sort"
              label="Ordenar por"
              value={sort}
              onChange={setSort}
              options={SORT_OPTIONS}
            />
          </div>

          {hasActiveFilters && (
            <div className="flex items-center justify-between border-t border-hairline pt-3 sm:col-span-2 lg:col-span-12">
              <span className="mono-label text-[10px] text-ink-muted">
                FILTROS ACTIVOS APLICADOS
              </span>
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                Limpiar filtros
              </Button>
            </div>
          )}
        </section>

        {/* Results with Motion AnimatePresence transitions */}
        <section className="mt-10">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={transitions.base}
                className="border border-hairline bg-elevated/40 p-10 text-center sm:p-16"
              >
                <Eyebrow className="justify-center">SIN RESULTADOS</Eyebrow>
                <h2 className="display-md mt-4 text-ink">
                  No encontramos propiedades con esos filtros.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
                  Probá ampliando los criterios de búsqueda o escribinos por
                  WhatsApp: muchas oportunidades se gestionan antes de publicarse.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button variant="outline" onClick={resetFilters}>
                    Restablecer filtros
                  </Button>
                  <Button
                    variant="whatsapp"
                    href={buildWhatsAppUrl({
                      intent: "búsqueda personalizada de propiedad",
                    })}
                    external
                  >
                    Consultar por WhatsApp
                  </Button>
                </div>
              </motion.div>
            ) : viewMode === "grid" ? (
              <motion.div
                key={`grid-${operation}-${propertyType}-${sort}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: easings.architectural }}
                className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((property, index) => (
                  <motion.div
                    key={property.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(index * 0.05, 0.25),
                      ease: easings.architectural,
                    }}
                    className="flex h-full"
                  >
                    <PropertyCard
                      property={property}
                      onScheduleVisit={(p) => openVisitDrawer(p)}
                      className="w-full"
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`index-${operation}-${propertyType}-${sort}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: easings.architectural }}
              >
                <PropertyIndexList properties={filtered} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        <Divider className="mt-20" />

        {/* Bottom Assisted Search Banner */}
        <section className="mt-12 grid items-center gap-6 border border-hairline bg-canvas p-8 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>BÚSQUEDA ASISTIDA</Eyebrow>
            <h2 className="display-md mt-3 text-ink">
              ¿Buscás algo específico que no figura en el listado?
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Dejanos tus criterios o escribinos directo y te avisamos apenas
              ingrese una propiedad acorde.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button variant="primary" onClick={() => openVisitDrawer(null)}>
              Dejar búsqueda
            </Button>
            <Button variant="whatsapp" href={buildWhatsAppUrl()} external>
              WhatsApp
            </Button>
          </div>
        </section>
      </Container>
    </div>
  );
}

export function CatalogClient(props: CatalogClientProps) {
  return (
    <SiteShell topBarTone="dark">
      <CatalogContent {...props} />
    </SiteShell>
  );
}
