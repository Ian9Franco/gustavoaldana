import type { Metadata } from "next";
import { ContactClient } from "@/components/sections/ContactClient";
import { absoluteUrl } from "@/lib/site";

const TITLE = "Contacto";
const DESCRIPTION =
  "Contactá a Gustavo Aldana Propiedades en Ituzaingó por formulario o WhatsApp para consultas y visitas.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contacto" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/contacto"),
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ContactoPage() {
  return <ContactClient />;
}
