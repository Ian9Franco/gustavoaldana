import type { Metadata } from "next";
import { AboutClient } from "@/components/sections/AboutClient";
import { absoluteUrl } from "@/lib/site";

const TITLE = "Nosotros";
const DESCRIPTION =
  "Conocé el enfoque de Gustavo Aldana Propiedades, inmobiliaria en Ituzaingó y Zona Oeste.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/nosotros" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/nosotros"),
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function NosotrosPage() {
  return <AboutClient />;
}
