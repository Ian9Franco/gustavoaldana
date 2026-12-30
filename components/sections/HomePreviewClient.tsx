"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Pause, Play, Search } from "lucide-react";
import { SiteShell, useVisitDrawer } from "@/components/sections/SiteShell";
import { PropertyIndexList } from "@/components/sections/PropertyIndexList";
import { Preloader } from "@/components/motion/Preloader";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { TextSplit } from "@/components/motion/TextSplit";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { ParallaxMedia } from "@/components/motion/ParallaxMedia";
import { easings } from "@/lib/motion";
import { brandInfo } from "@/lib/tokens";
import {
  PROPERTY_TYPE_LABELS,
  type Property,
  type PropertyOperation,
  type PropertyType,
} from "@/lib/types/property";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const HERO_VIDEO_URL =
  "https://videos.pexels.com/video-files/7578552/7578552-uhd_2560_1440_30fps.mp4";
const HERO_POSTER_URL =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85";

const SHOWROOM_VIDEO_URL =
  "https://videos.pexels.com/video-files/7578544/7578544-uhd_2560_1440_30fps.mp4";
const SHOWROOM_POSTER_URL =
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=2000&q=85";

interface HomeClientProps {
  featured: Property[];
  allProperties: Property[];
}

const OPERATION_OPTIONS: { value: PropertyOperation | "all"; label: string }[] = [
  { value: "all", label: "TODAS" },
  { value: "venta", label: "VENTA" },
  { value: "alquiler", label: "ALQUILER" },
  { value: "temporario", label: "TEMPORARIO" },
];

const TYPE_OPTIONS: { value: PropertyType | "all"; label: string }[] = [
  { value: "all", label: "TODOS" },
  ...(Object.entries(PROPERTY_TYPE_LABELS) as [PropertyType, string][]).map(
    ([value, label]) => ({ value, label: label.toUpperCase() })
  ),
];

function HomeContent({ featured, allProperties }: HomeClientProps) {
  const router = useRouter();
  const { openVisitDrawer } = useVisitDrawer();
  const heroRef = useRef<HTMLElement>(null);
  const consultBandRef = useRef<HTMLElement>(null);
  const showroomVideoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const [showroomPlaying, setShowroomPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: consultProgress } = useScroll({
    target: consultBandRef,
    offset: ["start end", "center center"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);
  const consultScale = useTransform(consultProgress, [0, 1], [0.88, 1]);
  const consultRuleScale = useTransform(consultProgress, [0.1, 0.95], [0, 1]);

  const [operation, setOperation] = useState<PropertyOperation | "all">("all");
  const [propertyType, setPropertyType] = useState<PropertyType | "all">("all");
  const [query, setQuery] = useState("");

  const whatsappUrl = buildWhatsAppUrl();

  function handleQuickSearch(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (operation !== "all") params.set("operacion", operation);
    if (propertyType !== "all") params.set("tipo", propertyType);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.push(`/propiedades${qs ? `?${qs}` : ""}`);
  }

  function toggleShowroomVideo() {
    const video = showroomVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setShowroomPlaying(true);
    } else {
      video.pause();
      setShowroomPlaying(false);
    }
  }

  return (
    <>
      <Preloader />

      {/* 1. Full-bleed Architectural Video Hero (fluid.glass editorial composition) */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full flex-col overflow-x-clip bg-inverse text-ink-inverse"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={prefersReduced ? undefined : { y: bgY }}
            initial={prefersReduced ? false : { scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: easings.outQuart }}
            className="relative h-full w-full"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={HERO_POSTER_URL}
              className="h-full w-full object-cover"
            >
              <source src={HERO_VIDEO_URL} type="video/mp4" />
            </video>
          </motion.div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0C192E]/55 via-[#12233F]/20 to-[#0C192E]/82"
          />
        </div>

        <div className="relative z-10 flex min-h-[100svh] flex-1 flex-col">
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { y: contentY, opacity: contentOpacity }
          }
          className="relative z-10 w-full"
        >
          <Container className="hero-copy pb-4 pt-20 sm:pb-6 sm:pt-28">
            {/* Centered Stacked Editorial Headline (exact fluid.glass cadence) */}
            <div className="mx-auto max-w-4xl text-center">
              <TextSplit
                as="h1"
                delay={0.2}
                text="Propiedades pensadas para quienes eligen con visión."
                className="display-xl hero-title justify-center text-white"
              />
            </div>

            {/* fluid.glass Hairline Split Statement beneath Headline */}
            <div className="mx-auto mt-6 max-w-4xl sm:mt-10">
              <motion.div
                initial={prefersReduced ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.35,
                  ease: easings.outQuart,
                }}
                style={{ transformOrigin: "left" }}
                className="h-px w-full bg-white/30"
              />

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: 0.45,
                  ease: easings.outQuart,
                }}
                className="mt-6 grid items-start gap-6 sm:grid-cols-12"
              >
                <div className="sm:col-span-5">
                  <p className="mono-label inline-flex items-center gap-2 text-gold-light">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rotate-45 bg-gold"
                    />
                    <span>ESPECIALISTAS INMOBILIARIOS</span>
                  </p>
                </div>
                <div className="sm:col-span-7">
                  <p className="text-sm leading-relaxed text-white/90 sm:text-[15px]">
                    Seleccionamos casas, departamentos y oportunidades únicas
                    con criterio arquitectónico. Cada operación refleja nuestro
                    compromiso con la claridad, la calidad y el trato directo.
                  </p>
                </div>
              </motion.div>
            </div>
          </Container>
        </motion.div>

        <div className="min-h-4 flex-1" aria-hidden="true" />

        {/* Quick search sits inside the hero, above the floating nav */}
        <div className="relative z-20 w-full pb-[var(--floating-nav-space)]">
          <Container>
            <motion.form
              onSubmit={handleQuickSearch}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: easings.outQuart }}
              className="hero-search glass-smoked-sheen mx-auto grid max-w-5xl gap-3 p-3.5 sm:grid-cols-2 sm:p-4 lg:grid-cols-12"
            >
            <div className="lg:col-span-3">
              <CustomSelect
                id="hero-op"
                tone="smoked"
                placement="top"
                prefix="OPERACIÓN:"
                value={operation}
                onChange={setOperation}
                options={OPERATION_OPTIONS}
              />
            </div>

            <div className="lg:col-span-3">
              <CustomSelect
                id="hero-type"
                tone="smoked"
                placement="top"
                prefix="TIPO:"
                value={propertyType}
                onChange={setPropertyType}
                options={TYPE_OPTIONS}
              />
            </div>

            <div className="relative sm:col-span-2 lg:col-span-4">
              <label htmlFor="hero-query" className="sr-only">
                Buscar propiedad
              </label>
              <Search
                aria-hidden="true"
                strokeWidth={1.5}
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45"
              />
              <input
                id="hero-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Palabra clave o código..."
                className="h-12 w-full border border-hairline-inverse bg-[#0C192E]/65 pl-10 pr-4 text-sm text-white placeholder:text-white/50 transition-colors duration-200 hover:border-gold focus:border-gold focus:bg-[#0C192E]/90 focus:outline-none"
              />
            </div>

            <motion.div
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="sm:col-span-2 lg:col-span-2"
            >
              <Button
                type="submit"
                variant="accent"
                className="h-12 w-full"
                prefixArrow="right"
              >
                Buscar
              </Button>
            </motion.div>
            </motion.form>
          </Container>
        </div>
        </div>
      </section>

      {/* 2. Editorial Statement + Centered Architectural Parallax (fluid.glass band) */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">ASESORAMIENTO A MEDIDA</Eyebrow>
            <Reveal>
              <h2 className="display-lg mt-5 text-ink">
                Seleccionamos propiedades con valor real y te acompañamos en cada
                visita.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-secondary">
                Desde la búsqueda inicial hasta la coordinación de visitas y la
                negociación, trabajamos con información transparente, respuesta
                directa y catálogo sincronizado en tiempo real.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button variant="primary" href="/propiedades">
                  Ver propiedades
                </Button>
                <Button variant="outline" href="/nosotros">
                  Sobre el estudio
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <ParallaxMedia className="aspect-[16/9] border border-hairline">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
                alt="Interior luminoso de arquitectura contemporánea"
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
            </ParallaxMedia>
          </div>
        </Container>
      </section>

      <Container>
        <Divider label="PROPIEDADES DESTACADAS" />
      </Container>

      {/* 3. Featured Property Cards */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>SELECCIÓN ACTUAL</Eyebrow>
              <h2 className="display-md mt-3 text-ink">
                Oportunidades destacadas en cartera.
              </h2>
            </div>
            <div className="flex lg:col-span-5 lg:justify-end">
              <Button variant="outline" href="/propiedades">
                Ver catálogo completo ({allProperties.length})
              </Button>
            </div>
          </div>

          <StaggerGroup className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 3).map((property) => (
              <StaggerItem key={property.id} className="flex h-full">
                <PropertyCard
                  property={property}
                  onScheduleVisit={(p) => openVisitDrawer(p)}
                  className="w-full"
                />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* 4. Full-bleed Showroom Ambient Video Band (fluid.glass Showroom section) */}
      <section
        ref={consultBandRef}
        data-cursor={showroomPlaying ? "PAUSAR" : "PLAY"}
        onClick={toggleShowroomVideo}
        className="relative cursor-pointer overflow-hidden bg-inverse py-24 text-ink-inverse sm:py-36"
      >
        <motion.div
          style={prefersReduced ? undefined : { scale: consultScale }}
          className="pointer-events-none absolute inset-0"
        >
          <video
            ref={showroomVideoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={SHOWROOM_POSTER_URL}
            className="h-full w-full object-cover opacity-55"
          >
            <source src={SHOWROOM_VIDEO_URL} type="video/mp4" />
          </video>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C192E]/88 via-[#12233F]/55 to-[#0C192E]/85"
          />
        </motion.div>

        <Container className="relative z-10">
          <div className="flex items-center gap-4">
            <span className="mono-label shrink-0 text-gold-light">
              + ATENCIÓN PERSONALIZADA
            </span>
            <motion.span
              style={
                prefersReduced
                  ? undefined
                  : { scaleX: consultRuleScale, transformOrigin: "left" }
              }
              className="h-px flex-1 bg-gold/55"
            />
          </div>

          <div className="mt-12 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="display-lg text-white">
                Un espacio donde la precisión y el asesoramiento conectan.
              </h2>
            </div>
            <div
              className="lg:col-span-5"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="mono-label text-[10px] text-gold-light">
                OFICINA · {brandInfo.license}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                {brandInfo.address} · WhatsApp {brandInfo.phoneDisplay}.
                Coordiná tu visita presencial o por videollamada en minutos.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => openVisitDrawer(null)}
                >
                  Agendar visita
                </Button>
                <Button
                  variant="smoked"
                  size="lg"
                  href={whatsappUrl}
                  external
                >
                  WhatsApp directo
                </Button>
                <button
                  type="button"
                  onClick={toggleShowroomVideo}
                  aria-label={showroomPlaying ? "Pausar video" : "Reproducir video"}
                  className="glass-frosted inline-flex h-13 w-13 cursor-pointer items-center justify-center text-white transition-colors hover:border-gold hover:text-gold-light"
                >
                  {showroomPlaying ? (
                    <Pause className="h-4 w-4" strokeWidth={1.6} />
                  ) : (
                    <Play className="h-4 w-4" strokeWidth={1.6} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Interactive Hairline Index List (fluid.glass Featured Projects style) */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="mb-12 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>ÍNDICE DE PROPIEDADES</Eyebrow>
            </div>
            <div className="lg:col-span-8">
              <h2 className="display-md text-ink">
                Vista rápida de propiedades disponibles.
              </h2>
              <p className="mt-3 max-w-xl text-sm text-ink-secondary">
                Pasá el cursor sobre cada fila para previsualizar la propiedad o
                ingresá directamente a su ficha técnica completa.
              </p>
            </div>
          </div>

          <PropertyIndexList properties={allProperties} />
        </Container>
      </section>

      {/* 6. Closing 1px-Bordered Architectural CTA Box (Tasaciones & Contacto) */}
      <section className="pb-[calc(var(--floating-nav-space)+2rem)]">
        <Container>
          <div className="grid items-center gap-10 border border-hairline bg-canvas p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
            <div className="lg:col-span-7">
              <Eyebrow>PROPIETARIOS · TASACIONES</Eyebrow>
              <h2 className="display-lg mt-4 text-ink">
                ¿Pensás en vender o alquilar tu propiedad?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                Realizamos tasaciones precisas basadas en valores reales de
                cierre, presentación fotográfica cuidada y difusión estratégica.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button variant="primary" size="lg" href="/tasaciones">
                  Solicitar tasación
                </Button>
                <Button variant="ghost" href="/contacto">
                  Ir a contacto
                </Button>
              </div>
            </div>

            {/* Minimalist architectural isometric line art */}
            <div
              aria-hidden="true"
              className="hidden justify-end lg:col-span-5 lg:flex"
            >
              <svg
                viewBox="0 0 280 220"
                fill="none"
                className="w-full max-w-[260px] text-ink/25"
              >
                <polygon
                  points="140,14 256,78 256,162 140,206 24,162 24,78"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <polyline
                  points="24,78 140,126 256,78"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="140"
                  y1="126"
                  x2="140"
                  y2="206"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <line
                  x1="82"
                  y1="46"
                  x2="198"
                  y2="102"
                  stroke="#E1B857"
                  strokeWidth="0.9"
                  strokeDasharray="4 4"
                />
                <line
                  x1="82"
                  y1="102"
                  x2="82"
                  y2="184"
                  stroke="currentColor"
                  strokeWidth="0.75"
                />
                <line
                  x1="198"
                  y1="102"
                  x2="198"
                  y2="184"
                  stroke="currentColor"
                  strokeWidth="0.75"
                />
              </svg>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function HomePreviewClient({
  featured,
  allProperties,
}: HomeClientProps) {
  return (
    <SiteShell topBarTone="light">
      <HomeContent featured={featured} allProperties={allProperties} />
    </SiteShell>
  );
}
