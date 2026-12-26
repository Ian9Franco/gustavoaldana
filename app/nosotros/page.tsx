import type { Metadata } from "next";
import { AboutClient } from "@/components/sections/AboutClient";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé el enfoque y la forma de trabajo de Gustavo Aldana Propiedades.",
};

export default function NosotrosPage() {
  return <AboutClient />;
}
