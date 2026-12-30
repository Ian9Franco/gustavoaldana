"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SiteShell, useVisitDrawer } from "@/components/sections/SiteShell";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { InquiryError } from "@/components/ui/InquiryError";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { transitions } from "@/lib/motion";
import {
  OPERATION_LABELS,
  PROPERTY_TYPE_LABELS,
  STATUS_LABELS,
  type Property,
} from "@/lib/types/property";
import { cn, formatArea, formatCurrency } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface PropertyDetailClientProps {
  property: Property;
  related: Property[];
}

function PropertyDetailContent({
  property,
  related,
}: PropertyDetailClientProps) {
  const { openVisitDrawer } = useVisitDrawer();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Inline sticky booking form state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(
    `Hola, me interesa "${property.title}" (${property.crmCode}) y quisiera coordinar una visita.`
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const images = property.images;
  const activeImage = images[activeIndex] ?? images[0];

  const whatsappUrl = buildWhatsAppUrl({
    propertyTitle: property.title,
    crmCode: property.crmCode,
  });

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight" && images.length > 1) {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxOpen, images.length]);

  async function handleQuickInquiry(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/consultas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propiedadId: property.id,
          nombre: name,
          email: email || undefined,
          telefono: phone,
          mensaje: message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error ?? "No se pudo enviar la consulta.");
        return;
      }
      setSubmitted(true);
    } catch {
      setErrorMsg("Error de conexión al enviar la consulta.");
    } finally {
      setSubmitting(false);
    }
  }

  const specsList = [
    property.specs.totalArea > 0
      ? { label: "Superficie total", value: formatArea(property.specs.totalArea) }
      : null,
    property.specs.coveredArea > 0
      ? {
          label: "Superficie cubierta",
          value: formatArea(property.specs.coveredArea),
        }
      : null,
    property.specs.rooms > 0
      ? { label: "Ambientes", value: String(property.specs.rooms) }
      : null,
    property.specs.bedrooms > 0
      ? { label: "Dormitorios", value: String(property.specs.bedrooms) }
      : null,
    property.specs.bathrooms > 0
      ? { label: "Baños", value: String(property.specs.bathrooms) }
      : null,
    property.specs.garages > 0
      ? { label: "Cocheras", value: String(property.specs.garages) }
      : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="pb-[calc(var(--floating-nav-space)+2.5rem)] pt-10 sm:pt-14">
      <Container>
        {/* Top Breadcrumb + CRM Ref */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <Link
            href="/propiedades"
            className="mono-label text-ink-secondary transition-opacity hover:text-ink"
          >
            ← VOLVER A PROPIEDADES
          </Link>
          <span className="mono-label text-ink-muted">
            REF. CRM {property.crmCode}
          </span>
        </div>

        {/* Title & Price Header */}
        <section className="grid items-end gap-6 py-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="solid">
                {OPERATION_LABELS[property.operation]}
              </Badge>
              <Badge variant="subtle">
                {PROPERTY_TYPE_LABELS[property.propertyType]}
              </Badge>
              {property.status !== "disponible" && (
                <Badge
                  variant={
                    property.status === "exclusiva" ? "exclusive" : "reserved"
                  }
                >
                  {STATUS_LABELS[property.status]}
                </Badge>
              )}
            </div>

            <h1 className="display-lg mt-4 text-ink">{property.title}</h1>
            <p className="mono-label mt-3 text-ink-muted">
              + {property.locationLabel}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="mono-label text-ink-muted">VALOR</p>
            <p className="tabular-nums mt-1 text-3xl font-light tracking-tight text-ink sm:text-4xl">
              {formatCurrency(property.price, property.currency)}
            </p>
            {typeof property.expenses === "number" && property.expenses > 0 && (
              <p className="mono-label mt-1.5 text-[10px] text-ink-muted tabular-nums">
                EXPENSAS APROX. {formatCurrency(property.expenses, "ARS")}
              </p>
            )}
          </div>
        </section>

        {/* Immersive Gallery */}
        {activeImage && (
          <section aria-label="Galería de fotos">
            <div className="group relative aspect-[16/9] w-full overflow-hidden border border-hairline bg-subtle">
              <Image
                src={activeImage.url}
                alt={activeImage.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="mono-label glass-frosted absolute right-4 bottom-4 inline-flex cursor-pointer items-center gap-2 px-4 py-2.5 text-[11px] text-white transition-colors hover:bg-white/25"
              >
                <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>
                  VER GALERÍA ({activeIndex + 1}/{images.length})
                </span>
              </button>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Foto anterior"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + images.length) % images.length
                      )
                    }
                    className="glass-smoked absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center text-white transition-opacity hover:opacity-80"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto siguiente"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % images.length)
                    }
                    className="glass-smoked absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center text-white transition-opacity hover:opacity-80"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
                {images.map((img, idx) => (
                  <button
                    key={img.id ?? img.url}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "relative aspect-[4/3] cursor-pointer overflow-hidden border transition-opacity",
                      idx === activeIndex
                        ? "border-ink opacity-100"
                        : "border-hairline opacity-60 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Main 2-column layout: Specs + Description | Sticky Visit Card */}
        <section className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-7">
            {/* Hairline Specs Grid */}
            {specsList.length > 0 && (
              <div>
                <Eyebrow>FICHA TÉCNICA</Eyebrow>
                <dl className="mt-5 grid grid-cols-2 border-l border-t border-hairline sm:grid-cols-3">
                  {specsList.map((spec) => (
                    <div
                      key={spec.label}
                      className="border-b border-r border-hairline p-5"
                    >
                      <dt className="mono-label text-[10px] text-ink-muted">
                        {spec.label}
                      </dt>
                      <dd className="tabular-nums mt-2 text-lg font-normal text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Video tour (Supabase Storage MP4) */}
            {property.videoUrl && (
              <div>
                <Eyebrow>RECORRIDO EN VIDEO</Eyebrow>
                <div className="mt-4 overflow-hidden border border-hairline bg-inverse">
                  <video
                    src={property.videoUrl}
                    poster={activeImage?.url}
                    controls
                    playsInline
                    preload="none"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <Eyebrow>DESCRIPCIÓN</Eyebrow>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <div>
                <Eyebrow>CARACTERÍSTICAS Y AMENITIES</Eyebrow>
                <div className="mt-5 flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <Badge key={amenity} variant="subtle">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Visit & WhatsApp Booking Card */}
          <aside className="lg:col-span-5">
            <div className="sticky top-8 border border-hairline bg-elevated/60 p-6 sm:p-8">
              <Eyebrow>CONSULTA Y VISITA</Eyebrow>
              <h2 className="display-md mt-2 text-ink">
                ¿Te interesa esta propiedad?
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">
                Coordiná una visita presencial o videollamada, o escribinos
                directo por WhatsApp.
              </p>

              <div className="mt-5 flex flex-col gap-2.5">
                <Button
                  variant="whatsapp"
                  size="lg"
                  href={whatsappUrl}
                  external
                  className="w-full"
                >
                  Consultar por WhatsApp
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => openVisitDrawer(property)}
                  className="w-full"
                >
                  Elegir día y franja horaria
                </Button>
              </div>

              <Divider label="O DEJANOS TU CONSULTA" className="my-6" />

              {submitted ? (
                <div className="border border-hairline bg-canvas p-5">
                  <p className="mono-label text-ink">+ CONSULTA ENVIADA</p>
                  <p className="mt-2 text-sm text-ink-secondary">
                    Recibimos tus datos para{" "}
                    <strong className="font-medium text-ink">
                      {property.title}
                    </strong>
                    . Te contactaremos a la brevedad.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickInquiry} className="space-y-4">
                  <Input
                    label="Nombre"
                    name="detail-name"
                    required
                    placeholder="Tu nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Input
                    label="Teléfono / WhatsApp"
                    name="detail-phone"
                    type="tel"
                    required
                    placeholder="+54 9 ..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Input
                    label="Email"
                    name="detail-email"
                    type="email"
                    placeholder="nombre@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Textarea
                    label="Mensaje"
                    name="detail-message"
                    required
                    rows={3}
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
                    className="w-full"
                  >
                    Enviar consulta
                  </Button>
                </form>
              )}
            </div>
          </aside>
        </section>

        {/* Related Properties */}
        {related.length > 0 && (
          <section className="mt-24">
            <Divider label="PROPIEDADES SIMILARES" />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PropertyCard
                  key={item.id}
                  property={item}
                  onScheduleVisit={(p) => openVisitDrawer(p)}
                />
              ))}
            </div>
          </section>
        )}
      </Container>

      {/* Full-Screen Smoked-Glass Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activeImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Galería ampliada"
            className="fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-6 py-4 text-white">
              <span className="mono-label text-white/80">
                {property.title} · {activeIndex + 1} / {images.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar galería"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white hover:bg-white hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center p-4 sm:p-10">
              <motion.div
                key={activeImage.url}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={transitions.fast}
                className="relative h-full max-h-[78vh] w-full max-w-6xl"
              >
                <Image
                  src={activeImage.url}
                  alt={activeImage.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Imagen anterior"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + images.length) % images.length
                      )
                    }
                    className="glass-frosted absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-white"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Imagen siguiente"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % images.length)
                    }
                    className="glass-frosted absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-white"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PropertyDetailClient(props: PropertyDetailClientProps) {
  return (
    <SiteShell topBarTone="dark">
      <PropertyDetailContent {...props} />
    </SiteShell>
  );
}
