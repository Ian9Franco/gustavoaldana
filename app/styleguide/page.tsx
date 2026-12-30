import type { Metadata } from "next";
import { StyleguideClient } from "@/components/sections/StyleguideClient";
import { getPropertyRepository } from "@/lib/crm";

export const metadata: Metadata = {
  title: "Styleguide & Design System",
  description:
    "Sistema de diseño vivo, tokens visuales y componentes de Gustavo Aldana Propiedades.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: { canonical: "/styleguide" },
};

export default async function StyleguidePage() {
  const repository = getPropertyRepository();
  const { items } = await repository.list();
  return <StyleguideClient properties={items} />;
}
