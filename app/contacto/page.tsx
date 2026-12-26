import type { Metadata } from "next";
import { ContactClient } from "@/components/sections/ContactClient";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá a Gustavo Aldana Propiedades por formulario o WhatsApp para consultas y visitas.",
};

export default function ContactoPage() {
  return <ContactClient />;
}
