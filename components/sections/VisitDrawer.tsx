"use client";

import { useState, type FormEvent } from "react";
import { SlideOver } from "@/components/ui/SlideOver";
import { ChipToggleGroup } from "@/components/ui/ChipToggle";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { InquiryError } from "@/components/ui/InquiryError";
import type { Property } from "@/lib/types/property";
import { formatCurrency } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface VisitDrawerProps {
  open: boolean;
  onClose: () => void;
  property?: Property | null;
}

export function VisitDrawer({ open, onClose, property }: VisitDrawerProps) {
  const [visitMode, setVisitMode] = useState<"presencial" | "videollamada" | "consulta">(
    "presencial"
  );
  const [operation, setOperation] = useState<"venta" | "alquiler" | "tasacion">(
    property?.operation === "alquiler" ? "alquiler" : "venta"
  );
  const [timeSlot, setTimeSlot] = useState<"manana" | "mediodia" | "tarde">("tarde");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildWhatsAppUrl({
    propertyTitle: property?.title,
    crmCode: property?.crmCode,
    intent: `${visitMode} (${operation}) · horario ${timeSlot}`,
  });

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const composedMessage = [
      `Modalidad: ${visitMode}`,
      `Interés: ${operation}`,
      `Franja horaria: ${timeSlot}`,
      notes.trim() ? `Comentarios: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const res = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propiedadId: property?.id ?? null,
          nombre: name,
          email: email || undefined,
          telefono: phone,
          mensaje: composedMessage,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error ?? "No se pudo enviar la solicitud.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Error de conexión al enviar la solicitud.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleResetAndClose() {
    setSubmitted(false);
    onClose();
  }

  return (
    <SlideOver
      open={open}
      onClose={handleResetAndClose}
      eyebrow="AGENDA Y ASESORAMIENTO"
      title={property ? "Agendar visita" : "Coordiná tu visita"}
    >
      {property && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-hairline bg-elevated/60 p-4">
          <div>
            <p className="mono-label text-[10px] text-ink-muted">
              + PROPIEDAD SELECCIONADA · {property.crmCode}
            </p>
            <p className="mt-1 text-base font-medium text-ink">{property.title}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="subtle">{property.operation}</Badge>
            <span className="tabular-nums text-sm font-medium text-ink">
              {formatCurrency(property.price, property.currency)}
            </span>
          </div>
        </div>
      )}

      {submitted ? (
        <div className="border border-hairline bg-elevated/60 p-8">
          <p className="mono-label text-ink-muted">+ SOLICITUD REGISTRADA</p>
          <h3 className="display-md mt-3 text-ink">
            Recibimos tu solicitud de visita.
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
            Un asesor de Gustavo Aldana Propiedades te va a contactar a la brevedad
            para confirmar día y horario. Si preferís respuesta inmediata, podés
            continuar directamente por WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="whatsapp" href={whatsappUrl} external>
              Continuar por WhatsApp
            </Button>
            <Button variant="outline" onClick={handleResetAndClose}>
              Cerrar panel
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="divide-y divide-hairline">
          <div className="grid gap-4 pb-7 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="mono-label text-ink-secondary">MODALIDAD</p>
              <p className="mt-1.5 text-xs text-ink-muted">
                Elegí cómo preferís recorrer o consultar.
              </p>
            </div>
            <div className="md:col-span-8">
              <ChipToggleGroup
                ariaLabel="Modalidad de visita"
                value={visitMode}
                onChange={setVisitMode}
                options={[
                  { value: "presencial", label: "Visita presencial" },
                  { value: "videollamada", label: "Videollamada" },
                  { value: "consulta", label: "Solo consultar" },
                ]}
              />
            </div>
          </div>

          <div className="grid gap-4 py-7 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="mono-label text-ink-secondary">INTERÉS PRINCIPAL</p>
            </div>
            <div className="md:col-span-8">
              <ChipToggleGroup
                ariaLabel="Tipo de operación"
                value={operation}
                onChange={setOperation}
                options={[
                  { value: "venta", label: "Compra" },
                  { value: "alquiler", label: "Alquiler" },
                  { value: "tasacion", label: "Tasación" },
                ]}
              />
            </div>
          </div>

          <div className="grid gap-4 py-7 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="mono-label text-ink-secondary">FRANJA HORARIA</p>
            </div>
            <div className="md:col-span-8">
              <ChipToggleGroup
                ariaLabel="Franja horaria preferida"
                value={timeSlot}
                onChange={setTimeSlot}
                options={[
                  { value: "manana", label: "Mañana (09–12h)" },
                  { value: "mediodia", label: "Mediodía (12–15h)" },
                  { value: "tarde", label: "Tarde (15–19h)" },
                ]}
              />
            </div>
          </div>

          <div className="grid gap-4 py-7 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="mono-label text-ink-secondary">TUS DATOS</p>
              <p className="mt-1.5 text-xs text-ink-muted">
                Te confirmamos disponibilidad en el día.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 md:col-span-8">
              <Input
                label="Nombre y apellido"
                name="name"
                required
                placeholder="Ej. Laura Méndez"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label="Teléfono / WhatsApp"
                name="phone"
                type="tel"
                required
                placeholder="+54 9 ..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <div className="sm:col-span-2">
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="nombre@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <Textarea
                  label="Comentarios o días preferidos"
                  name="notes"
                  placeholder="Indicá qué días te resultan más cómodos o si tenés consultas puntuales..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>
          </div>

          {errorMsg && (
            <div className="py-4">
              <InquiryError message={errorMsg} whatsappUrl={whatsappUrl} />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-7">
            <Button type="submit" variant="primary" size="lg" loading={submitting}>
              Solicitar visita
            </Button>
            <Button variant="whatsapp" size="lg" href={whatsappUrl} external>
              Escribir por WhatsApp
            </Button>
          </div>
        </form>
      )}
    </SlideOver>
  );
}
