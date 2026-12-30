"use client";

import { useState } from "react";
import Image from "next/image";
import { SiteShell, useVisitDrawer } from "@/components/sections/SiteShell";
import { PropertyIndexList } from "@/components/sections/PropertyIndexList";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Input, Textarea } from "@/components/ui/Input";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { ChipToggleGroup } from "@/components/ui/ChipToggle";
import { Tabs } from "@/components/ui/Tabs";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { TextSplit } from "@/components/motion/TextSplit";
import { ParallaxMedia } from "@/components/motion/ParallaxMedia";
import { Magnetic } from "@/components/motion/Magnetic";
import { colors, typography } from "@/lib/tokens";
import type { Property } from "@/lib/types/property";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface StyleguideClientProps {
  properties: Property[];
}

function StyleguideContent({ properties }: StyleguideClientProps) {
  const { openVisitDrawer } = useVisitDrawer();
  const [activeTab, setActiveTab] = useState<"all" | "venta" | "alquiler">("all");
  const [chipValue, setChipValue] = useState<"presencial" | "videollamada" | "whatsapp">(
    "presencial"
  );
  const [sampleOp, setSampleOp] = useState<"venta" | "alquiler" | "temporario">("venta");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered =
    activeTab === "all"
      ? properties
      : properties.filter((p) => p.operation === activeTab);

  const swatches = [
    { name: "Canvas (Stone)", hex: colors.surface.canvas, cls: "bg-canvas text-ink" },
    { name: "Subtle Surface", hex: colors.surface.subtle, cls: "bg-subtle text-ink" },
    { name: "Brand Navy", hex: colors.surface.inverse, cls: "bg-inverse text-ink-inverse" },
    { name: "Midnight Navy", hex: colors.surface.inverseDeep, cls: "bg-inverse-deep text-ink-inverse" },
    { name: "Brand Gold", hex: colors.accent.gold, cls: "bg-gold text-ink" },
    { name: "Gold Deep", hex: colors.accent.goldDeep, cls: "bg-gold-deep text-white" },
  ];

  return (
    <div className="pb-[calc(var(--floating-nav-space)+2.5rem)] pt-12 sm:pt-16">
      <Container>
        {/* Header */}
        <section className="pb-14">
          <Eyebrow>SISTEMA DE DISEÑO · ETAPA 2</Eyebrow>
          <TextSplit
            as="h1"
            text="Lenguaje arquitectónico y vidrio ahumado."
            className="display-xl mt-5 max-w-4xl text-ink"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Inspirado en el minimalismo editorial de fluid.glass: esquinas rectas
            de 0px, líneas arquitectónicas de 1px, superficies de vidrio ahumado y
            esmerilado (backdrop-filter: blur(32px)), y tipografía técnica en
            monoespaciado para acciones y datos CRM.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => openVisitDrawer(properties[0])}>
              Probar panel de visita
            </Button>
            <Button variant="outline" onClick={() => setModalOpen(true)}>
              Probar modal ahumado
            </Button>
            <Button variant="whatsapp" href={buildWhatsAppUrl()} external>
              Probar enlace WhatsApp
            </Button>
          </div>
        </section>

        <Divider label="01 · PALETA Y SUPERFICIES DE VIDRIO" />

        {/* Colors & Glass Surfaces */}
        <section className="py-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {swatches.map((swatch) => (
              <div
                key={swatch.name}
                className="flex flex-col border border-hairline"
              >
                <div className={`h-24 w-full ${swatch.cls}`} />
                <div className="bg-canvas p-3">
                  <p className="text-xs font-medium text-ink">{swatch.name}</p>
                  <p className="mono-label mt-1 text-[10px] text-ink-muted">
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Live Glassmorphism over Photography */}
          <div className="relative mt-8 overflow-hidden border border-hairline">
            <div className="relative h-72 w-full sm:h-80">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85"
                alt="Demostración de superficies de vidrio sobre fotografía arquitectónica"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/25" />
              <div className="relative z-10 grid h-full items-end gap-4 p-6 sm:grid-cols-2 sm:p-10">
                <Card surface="smoked" padded>
                  <Eyebrow tone="inverse">GLASS-SMOKED-SHEEN</Eyebrow>
                  <p className="mt-2 text-sm text-white/80">
                    80–90% negro carbón + blur(32px) + brillo diagonal sutil. Usado
                    en la barra flotante inferior y el menú expandido.
                  </p>
                </Card>
                <Card surface="frosted" padded>
                  <Eyebrow tone="inverse">GLASS-FROSTED</Eyebrow>
                  <p className="mt-2 text-sm text-white/90">
                    Gradiente blanco translúcido (16–24%) + blur(32px). Usado en
                    CTAs sobre fotografía/video y badges flotantes.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <Divider label="02 · TIPOGRAFÍA" />

        {/* Typography */}
        <section className="divide-y divide-hairline py-10">
          {Object.values(typography.scale).map((item) => (
            <div
              key={item.label}
              className="grid items-baseline gap-4 py-6 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <p className="mono-label text-ink-muted">{item.label}</p>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  {item.size} · w{item.weight}
                </p>
              </div>
              <div className="md:col-span-9">
                {item.label === "Display XL" && (
                  <p className="display-xl">Arquitectura para habitar.</p>
                )}
                {item.label === "Display LG" && (
                  <p className="display-lg">Propiedades seleccionadas</p>
                )}
                {item.label === "Display MD" && (
                  <p className="display-md">
                    Asesoramiento directo y visitas coordinadas
                  </p>
                )}
                {item.label === "Body LG" && (
                  <p className="text-lg text-ink-secondary">
                    Catálogo conectado a CRM con datos actualizados de superficie,
                    valor y disponibilidad.
                  </p>
                )}
                {item.label === "Body" && (
                  <p className="text-[15px] leading-relaxed text-ink-secondary">
                    Espacios pensados con luz natural, proporciones equilibradas y
                    materialidad noble. Precio de referencia: USD 485.000 · 420 m².
                  </p>
                )}
                {item.label === "Mono Label (+ / ↳)" && (
                  <p className="mono-label">
                    + PROPIEDADES DESTACADAS · ↳ AGENDAR VISITA · → VER FICHA
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>

        <Divider label="03 · BOTONES, BADGES Y CONTROLES" />

        {/* Controls */}
        <section className="grid gap-10 py-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div>
              <Eyebrow tone="muted">VARIANTES DE BOTÓN</Eyebrow>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button variant="primary">Primary Navy</Button>
                <Button variant="accent">Accent Gold</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="whatsapp">WhatsApp</Button>
                <Button variant="ghost">Ghost link</Button>
                <Button variant="primary" loading>
                  Cargando
                </Button>
              </div>
              <div className="mt-4 flex flex-wrap gap-3 bg-inverse p-5">
                <Button variant="frosted">Frosted Glass</Button>
                <Button variant="smoked">Smoked Glass</Button>
              </div>
            </div>

            <div>
              <Eyebrow tone="muted">BADGES (ÚNICO ELEMENTO PILL)</Eyebrow>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="default">Venta</Badge>
                <Badge variant="solid">Exclusiva</Badge>
                <Badge variant="subtle">4 Ambientes</Badge>
                <Badge variant="exclusive">Destacada</Badge>
                <Badge variant="reserved">Reservada</Badge>
              </div>
            </div>

            <div>
              <Eyebrow tone="muted">CHIP TOGGLES (ESTILO DRAWER)</Eyebrow>
              <div className="mt-4">
                <ChipToggleGroup
                  value={chipValue}
                  onChange={setChipValue}
                  options={[
                    { value: "presencial", label: "Visita presencial" },
                    { value: "videollamada", label: "Videollamada" },
                    { value: "whatsapp", label: "Solo WhatsApp" },
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="border border-hairline bg-elevated/40 p-6 sm:p-8 lg:col-span-6">
            <Eyebrow tone="muted">FORMULARIOS ARQUITECTÓNICOS</Eyebrow>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input label="Nombre" placeholder="Ej. Martín Gómez" />
              <CustomSelect
                label="Operación"
                value={sampleOp}
                onChange={setSampleOp}
                options={[
                  { value: "venta", label: "Venta" },
                  { value: "alquiler", label: "Alquiler" },
                  { value: "temporario", label: "Temporario" },
                ]}
              />
              <div className="sm:col-span-2">
                <Input
                  label="Email con error"
                  defaultValue="correo-invalido"
                  error="Ingresá un correo electrónico válido."
                />
              </div>
              <div className="sm:col-span-2">
                <Textarea
                  label="Mensaje"
                  placeholder="Consultá disponibilidad o días preferidos para visitar..."
                />
              </div>
            </div>
          </div>
        </section>

        <Divider label="04 · COMPONENTES DE PROPIEDAD (CRM-READY)" />

        {/* Tabs + PropertyCard Grid */}
        <section className="py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow>FILTRO CON MOTION LAYOUTID</Eyebrow>
            <Tabs
              activeId={activeTab}
              onChange={setActiveTab}
              items={[
                { id: "all", label: "Todas", count: properties.length },
                {
                  id: "venta",
                  label: "Venta",
                  count: properties.filter((p) => p.operation === "venta").length,
                },
                {
                  id: "alquiler",
                  label: "Alquiler",
                  count: properties.filter((p) => p.operation === "alquiler").length,
                },
              ]}
            />
          </div>

          <StaggerGroup className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, 3).map((property) => (
              <StaggerItem key={property.id}>
                <PropertyCard
                  property={property}
                  onScheduleVisit={(p) => openVisitDrawer(p)}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-16">
            <Eyebrow className="mb-6">
              ÍNDICE INTERACTIVO CON PREVIEW FLOTANTE (HOVER EN DESKTOP)
            </Eyebrow>
            <PropertyIndexList properties={properties.slice(0, 4)} />
          </div>
        </section>

        <Divider label="05 · PRIMITIVOS DE MOVIMIENTO" />

        {/* Motion Showcase */}
        <section className="grid items-center gap-8 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>MOTION + GSAP SCROLLTRIGGER</Eyebrow>
              <h2 className="display-md mt-4">
                Desaceleración arquitectónica sin rebotes artificiales.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Todas las animaciones respetan prefers-reduced-motion y operan
                exclusivamente sobre transform y opacity.
              </p>
              <div className="mt-6 inline-block">
                <Magnetic>
                  <Button variant="primary" onClick={() => openVisitDrawer(null)}>
                    CTA Magnético sutil
                  </Button>
                </Magnetic>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <ParallaxMedia className="aspect-[16/10] border border-hairline">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
                alt="Parallax arquitectónico controlado con GSAP ScrollTrigger"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </ParallaxMedia>
          </div>
        </section>
      </Container>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="+ MODAL VIDRIO AHUMADO"
        tone="smoked"
      >
        <p className="text-sm leading-relaxed text-white/80">
          Superficie glass-smoked-sheen preparada para galería lightbox, detalles
          rápidos o confirmaciones de agenda.
        </p>
        <div className="mt-6 flex justify-end">
          <Button variant="frosted" onClick={() => setModalOpen(false)}>
            Entendido
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export function StyleguideClient({ properties }: StyleguideClientProps) {
  return (
    <SiteShell topBarTone="dark">
      <StyleguideContent properties={properties} />
    </SiteShell>
  );
}
