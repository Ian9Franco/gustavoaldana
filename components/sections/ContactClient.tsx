"use client";

import { useState, type FormEvent } from "react";
import { SiteShell } from "@/components/sections/SiteShell";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { InquiryError } from "@/components/ui/InquiryError";
import { TextSplit } from "@/components/motion/TextSplit";
import { brandInfo } from "@/lib/tokens";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

function ContactContent() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = buildWhatsAppUrl({
    intent: "consulta general desde la web",
  });

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: name,
          email: email || undefined,
          telefono: phone,
          mensaje: message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error ?? "No se pudo enviar el mensaje.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Error de conexión al enviar el mensaje.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pb-[calc(var(--floating-nav-space)+2.5rem)] pt-12 sm:pt-16">
      <Container>
        <section className="pb-14">
          <Eyebrow>CONTACTO DIRECTO</Eyebrow>
          <TextSplit
            as="h1"
            text="Escribinos y coordinamos en el día."
            className="display-xl mt-5 max-w-4xl text-ink"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Consultanos por propiedades disponibles, visitas o tasaciones. Tu
            mensaje ingresa directamente a nuestro equipo comercial.
          </p>
        </section>

        <Divider label="CANALES DE ATENCIÓN" />

        <section className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <div className="border border-hairline p-6">
              <Eyebrow tone="muted">WHATSAPP INMEDIATO</Eyebrow>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                La vía más rápida para consultar disponibilidad, recibir fichas o
                coordinar una visita hoy mismo.
              </p>
              <div className="mt-5">
                <Button variant="whatsapp" href={whatsappUrl} external>
                  Abrir WhatsApp
                </Button>
              </div>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline">
              <div className="py-4">
                <p className="mono-label text-[10px] text-ink-muted">
                  OFICINA Y MATRÍCULA
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">
                  {brandInfo.address}
                </p>
                <p className="text-xs text-ink-secondary mt-0.5">
                  {brandInfo.license} · WhatsApp {brandInfo.phoneDisplay}
                </p>
              </div>
              <div className="py-4">
                <p className="mono-label text-[10px] text-ink-muted">
                  HORARIO DE ATENCIÓN
                </p>
                <p className="mt-1.5 text-sm text-ink">
                  Lunes a viernes · 09:30 a 18:30 hs
                </p>
                <p className="text-sm text-ink-secondary">
                  Sábados · Visitas coordinadas con cita previa
                </p>
              </div>
            </div>
          </div>

          <div className="border border-hairline bg-elevated/50 p-6 sm:p-10 lg:col-span-8">
            {submitted ? (
              <div className="py-6">
                <Eyebrow>MENSAJE ENVIADO</Eyebrow>
                <h2 className="display-md mt-3 text-ink">
                  Recibimos tu consulta, {name}.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
                  Te responderemos a la brevedad por el medio indicado. Si
                  necesitás respuesta ahora, escribinos por WhatsApp.
                </p>
                <div className="mt-6">
                  <Button variant="whatsapp" href={whatsappUrl} external>
                    Continuar por WhatsApp
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Nombre y apellido"
                    name="contact-name"
                    required
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Input
                    label="Teléfono / WhatsApp"
                    name="contact-phone"
                    type="tel"
                    required
                    placeholder="+54 9 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <Input
                  label="Email"
                  name="contact-email"
                  type="email"
                  placeholder="nombre@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Textarea
                  label="Mensaje"
                  name="contact-message"
                  required
                  rows={5}
                  placeholder="Contanos en qué podemos ayudarte..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />

                {errorMsg && (
                  <InquiryError message={errorMsg} whatsappUrl={whatsappUrl} />
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submitting}
                >
                  Enviar mensaje
                </Button>
              </form>
            )}
          </div>
        </section>
      </Container>
    </div>
  );
}

export function ContactClient() {
  return (
    <SiteShell topBarTone="dark">
      <ContactContent />
    </SiteShell>
  );
}
