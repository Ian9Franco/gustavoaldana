import type { Metadata } from "next";
import { HomePreviewClient } from "@/components/sections/HomePreviewClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPropertyRepository } from "@/lib/crm";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  absoluteUrl,
  getSiteUrl,
} from "@/lib/site";
import { brandInfo } from "@/lib/tokens";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: getSiteUrl(),
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default async function HomePage() {
  const repository = getPropertyRepository();
  const [featured, allResult] = await Promise.all([
    repository.getFeatured(3),
    repository.list(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: brandInfo.name,
    url: getSiteUrl(),
    image: absoluteUrl("/opengraph-image"),
    telephone: `+${brandInfo.whatsappNumber}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Olavarría 488",
      addressLocality: "Ituzaingó",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
    areaServed: [
      { "@type": "City", name: "Ituzaingó" },
      { "@type": "AdministrativeArea", name: "Zona Oeste, Buenos Aires" },
    ],
    priceRange: "$$",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomePreviewClient featured={featured} allProperties={allResult.items} />
    </>
  );
}
