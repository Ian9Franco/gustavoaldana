import { brandInfo } from "@/lib/tokens";

export const DEFAULT_SITE_URL = "https://gustavoaldana.vercel.app";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) {
    return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }

  return DEFAULT_SITE_URL;
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const HOME_TITLE =
  "Gustavo Aldana Propiedades · Inmobiliaria en Ituzaingó y Zona Oeste";

export const HOME_DESCRIPTION =
  "Inmobiliaria en Ituzaingó, Zona Oeste. Casas, departamentos y tasaciones con asesoramiento directo. Catálogo actualizado, visitas coordinadas y atención por WhatsApp.";

export const DEFAULT_OG_IMAGE_PATH = "/opengraph-image";

export function defaultOpenGraph(path = "/") {
  const url = absoluteUrl(path);
  return {
    type: "website" as const,
    locale: "es_AR",
    siteName: brandInfo.name,
    url,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  };
}
