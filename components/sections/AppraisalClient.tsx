"use client";

import { useState, type FormEvent } from "react";
import { SiteShell } from "@/components/sections/SiteShell";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { ChipToggleGroup } from "@/components/ui/ChipToggle";
import { Input, Textarea } from "@/components/ui/Input";
import { InquiryError } from "@/components/ui/InquiryError";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { TextSplit } from "@/components/motion/TextSplit";
import { Reveal } from "@/components/motion/Reveal";
import {
  PROPERTY_TYPE_LABELS,
  type PropertyType,
} from "@/lib/types/property";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const STEPS = [
  {
    number: "01",
    title: "Relevamiento y análisis",
    description:
      "Evaluamos estado constructivo, luminosidad, distribución, superficie y valor diferencial de la propiedad.",
  },
  {
    number: "02",
    title: "Valuación con datos reales",
    description:
      "Comparamos operaciones cerradas y oferta vigente para definir un precio competitivo que acelere la venta o alquiler.",
  },
  {
    number: "03",
    title: "Presentación y difusión",
    description:
      "Producción visual cuidada, publicación sincronizada desde nuestro CRM y filtrado calificado de interesados.",
  },
];

function AppraisalContent() {
  const [goal, setGoal] = useState<"vender" | "alquilar" | "ambos">("vender");
  const [propertyType, setPropertyType] = useState<PropertyType>("casa");
  const [location, setLocation] = useState("");
  const [area, setArea] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildWhatsAppUrl({
    intent: `solicitud de tasación (${goal} · ${PROPERTY_TYPE_LABELS[propertyType]})`,
  });

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const mensaje = [
      `[TASACIÓN] Objetivo: ${goal}`,
      `Tipo: ${PROPERTY_TYPE_LABELS[propertyType]}`,
      location ? `Ubicación: ${location}` : null,
      area ? `Superficie aprox.: ${area} m²` : null,
      notes.trim() ? `Detalles: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const res = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name,
          email: email || undefined,
          telefono: phone,
          mensaje,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error ?? "No se pudo registrar la tasación.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Error de conexión al enviar la solicitud.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pb-[calc(var(--floating-nav-space)+2.5rem)] pt-12 sm:pt-16">
      <Container>
        <section className="pb-14">
          <Eyebrow>TASACIONES PROFESIONALES</Eyebrow>
          <TextSplit
            as="h1"
            text="Conocé el valor real de tu propiedad antes de salir al mercado."
            className="display-xl mt-5 max-w-4xl text-ink"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Acompañamos a propietarios con informes claros, estrategia de precio y
            seguimiento personalizado en cada etapa.
          </p>
        </section>

        <Divider label="PROCESO EN 3 ETAPAS" />

        <section className="grid border-b border-hairline md:grid-cols-3 md:divide-x md:divide-hairline">
          {STEPS.map((step) => (
            <Reveal key={step.number} className="py-10 md:px-8 first:md:pl-0 last:md:pr-0">
              <span className="mono-label text-ink-muted">+ {step.number}</span>
              <h2 className="display-md mt-4 text-ink">{step.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {step.description}
              </p>
            </Reveal>
          ))}
        </section>

        <section className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>SOLICITAR TASACIÓN</Eyebrow>
            <h2 className="display-md mt-3 text-ink">
              Contanos sobre tu propiedad.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Completá el formulario y coordinamos la visita de relevamiento sin
              cargo. También podés enviarnos fotos y datos directamente por
              WhatsApp.
            </p>
            <div className="mt-6">
              <Button variant="whatsapp" href={whatsappUrl} external>
                Tasar por WhatsApp
              </Button>
            </div>
          </div>

          <div className="border border-hairline bg-elevated/50 p-6 sm:p-10 lg:col-span-8">
            {submitted ? (
              <div className="py-6">
                <Eyebrow>SOLICITUD RECIBIDA</Eyebrow>
                <h3 className="display-md mt-3 text-ink">
                  Gracias, {name}. Ya registramos tu pedido de tasación.
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
                  Nuestro equipo se pondrá en contacto para coordinar la visita y
                  preparar el informe de valuación.
                </p>
                <div className="mt-6">
                  <Button variant="whatsapp" href={whatsappUrl} external>
                    Adelantar fotos por WhatsApp
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <p className="mono-label mb-3 text-ink-secondary">
                    ¿QUÉ OPERACIÓN QUERÉS REALIZAR?
                  </p>
                  <ChipToggleGroup
                    value={goal}
                    onChange={setGoal}
                    options={[
                      { value: "vender", label: "Vender" },
                      { value: "alquilar", label: "Alquilar" },
                      { value: "ambos", label: "Evaluar opciones" },
                    ]}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <CustomSelect
                    id="appraisal-type"
                    label="Tipo de inmueble"
                    value={propertyType}
                    onChange={setPropertyType}
                    options={(
                      Object.entries(PROPERTY_TYPE_LABELS) as [
                        PropertyType,
                        string,
                      ][]
                    ).map(([value, label]) => ({ value, label }))}
                  />
                  <Input
                    label="Superficie aproximada (m²)"
                    name="appraisal-area"
                    placeholder="Ej. 180"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                  <div className="sm:col-span-2">
                    <Input
                      label="Ubicación o dirección aproximada"
                      name="appraisal-location"
                      required
                      placeholder="Barrio, calle o referencia"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                  <Input
                    label="Nombre y apellido"
                    name="appraisal-name"
                    required
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Input
                    label="Teléfono / WhatsApp"
                    name="appraisal-phone"
                    type="tel"
                    required
                    placeholder="+54 9 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <div className="sm:col-span-2">
                    <Input
                      label="Email"
                      name="appraisal-email"
                      type="email"
                      placeholder="nombre@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Textarea
                      label="Detalles adicionales"
                      name="appraisal-notes"
                      placeholder="Ambientes, estado general, mejoras recientes o plazos estimados..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <InquiryError message={errorMsg} whatsappUrl={whatsappUrl} />
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submitting}
                >
                  Enviar solicitud de tasación
                </Button>
              </form>
            )}
          </div>
        </section>
      </Container>
    </div>
  );
}

export function AppraisalClient() {
  return (
    <SiteShell topBarTone="dark">
      <AppraisalContent />
    </SiteShell>
  );
}
