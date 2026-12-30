import type { Metadata } from "next";
import { AppraisalClient } from "@/components/sections/AppraisalClient";
import { absoluteUrl } from "@/lib/site";

const TITLE = "Tasaciones en Ituzaingó y Zona Oeste";
const DESCRIPTION =
  "Solicitá una tasación profesional para vender o alquilar tu propiedad con Gustavo Aldana Propiedades en Ituzaingó.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/tasaciones" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/tasaciones"),
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function TasacionesPage() {
  return <AppraisalClient />;
}
