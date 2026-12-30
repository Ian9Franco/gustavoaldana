import type { Metadata } from "next";
import { CatalogClient } from "@/components/sections/CatalogClient";
import { getPropertyRepository } from "@/lib/crm";
import { absoluteUrl } from "@/lib/site";
import type {
  PropertyFilterParams,
  PropertyOperation,
  PropertyType,
} from "@/lib/types/property";

export const dynamic = "force-dynamic";

const CATALOG_TITLE = "Propiedades en Ituzaingó y Zona Oeste";
const CATALOG_DESCRIPTION =
  "Explorá el catálogo de propiedades en venta y alquiler de Gustavo Aldana Propiedades en Ituzaingó y Zona Oeste.";

export const metadata: Metadata = {
  title: CATALOG_TITLE,
  description: CATALOG_DESCRIPTION,
  alternates: { canonical: "/propiedades" },
  openGraph: {
    title: CATALOG_TITLE,
    description: CATALOG_DESCRIPTION,
    url: absoluteUrl("/propiedades"),
  },
  twitter: {
    card: "summary_large_image",
    title: CATALOG_TITLE,
    description: CATALOG_DESCRIPTION,
  },
};

interface PropiedadesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function pickString(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : Array.isArray(value) ? value[0] : undefined;
}

export default async function PropiedadesPage({
  searchParams,
}: PropiedadesPageProps) {
  const sp = await searchParams;
  const op = pickString(sp.operacion) as PropertyOperation | undefined;
  const tipo = pickString(sp.tipo) as PropertyType | undefined;
  const q = pickString(sp.q);
  const amb = pickString(sp.ambientesMin);

  const initialFilters: PropertyFilterParams = {
    operation: op && ["venta", "alquiler", "temporario"].includes(op) ? op : "all",
    propertyType:
      tipo &&
      [
        "casa",
        "departamento",
        "ph",
        "terreno",
        "local",
        "oficina",
        "cochera",
        "quinta",
      ].includes(tipo)
        ? tipo
        : "all",
    query: q,
    minRooms: amb ? Number(amb) || undefined : undefined,
  };

  const repository = getPropertyRepository();
  const result = await repository.list();

  return (
    <CatalogClient
      initialProperties={result.items}
      initialFilters={initialFilters}
      source={result.source}
    />
  );
}
