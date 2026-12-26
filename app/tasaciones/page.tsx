import type { Metadata } from "next";
import { AppraisalClient } from "@/components/sections/AppraisalClient";

export const metadata: Metadata = {
  title: "Tasaciones",
  description:
    "Solicitá una tasación profesional para vender o alquilar tu propiedad con Gustavo Aldana Propiedades.",
};

export default function TasacionesPage() {
  return <AppraisalClient />;
}
