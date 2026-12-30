"use client";

import Image from "next/image";
import { SiteShell, useVisitDrawer } from "@/components/sections/SiteShell";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { TextSplit } from "@/components/motion/TextSplit";
import { Reveal } from "@/components/motion/Reveal";
import { ParallaxMedia } from "@/components/motion/ParallaxMedia";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const PILLARS = [
  {
    code: "01",
    title: "Criterio y curaduría",
    text: "Priorizamos propiedades con documentación clara, buen potencial y valores alineados al mercado real.",
  },
  {
    code: "02",
    title: "Acompañamiento directo",
    text: "Sin intermediarios anónimos: tratás directamente con nuestro equipo desde la primera consulta hasta la firma.",
  },
  {
    code: "03",
    title: "Tecnología al servicio del cliente",
    text: "Catálogo actualizado desde nuestro CRM para responder rápido, agendar visitas sin fricción y compartir fichas precisas.",
  },
];

function AboutContent() {
  const { openVisitDrawer } = useVisitDrawer();

  return (
    <div className="pb-[calc(var(--floating-nav-space)+2.5rem)] pt-12 sm:pt-16">
      <Container>
        <section className="pb-14">
          <Eyebrow>NOSOTROS · EL ESTUDIO</Eyebrow>
          <TextSplit
            as="h1"
            text="Acompañamos decisiones inmobiliarias con claridad y cercanía."
            className="display-xl mt-5 max-w-4xl text-ink"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary">
            En Gustavo Aldana Propiedades entendemos cada operación como un
            proyecto personal o patrimonial. Combinamos trato directo, lectura
            fina del mercado y procesos ágiles para que comprar, vender o alquilar
            sea simple y transparente.
          </p>
        </section>

        <ParallaxMedia className="aspect-[16/9] border border-hairline">
          <Image
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85"
            alt="Arquitectura interior contemporánea"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </ParallaxMedia>

        <Divider label="FORMA DE TRABAJO" className="mt-20" />

        <section className="grid border-b border-hairline md:grid-cols-3 md:divide-x md:divide-hairline">
          {PILLARS.map((pillar) => (
            <Reveal
              key={pillar.code}
              className="py-10 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <span className="mono-label text-ink-muted">+ {pillar.code}</span>
              <h2 className="display-md mt-4 text-ink">{pillar.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {pillar.text}
              </p>
            </Reveal>
          ))}
        </section>

        <section className="mt-16 grid items-center gap-8 border border-hairline bg-canvas p-8 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>CONVERSEMOS</Eyebrow>
            <h2 className="display-md mt-3 text-ink">
              ¿Buscás tu próxima propiedad o querés asesorarte?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button variant="primary" onClick={() => openVisitDrawer(null)}>
              Agendar visita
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

export function AboutClient() {
  return (
    <SiteShell topBarTone="dark">
      <AboutContent />
    </SiteShell>
  );
}
