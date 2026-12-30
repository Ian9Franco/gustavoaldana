import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyDetailClient } from "@/components/sections/PropertyDetailClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPropertyRepository } from "@/lib/crm";
import { absoluteUrl } from "@/lib/site";
import { OPERATION_LABELS } from "@/lib/types/property";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
}

function coverImage(property: { images: { url: string; isCover?: boolean }[] }) {
  return (
    property.images.find((image) => image.isCover)?.url ??
    property.images[0]?.url
  );
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const repository = getPropertyRepository();
  const property = await repository.getBySlug(slug);

  if (!property) {
    return { title: "Propiedad no encontrada" };
  }

  const title = `${property.title} (${OPERATION_LABELS[property.operation]})`;
  const description = `${property.subtitle} · ${formatCurrency(
    property.price,
    property.currency
  )} · Ref. ${property.crmCode}`;
  const url = absoluteUrl(`/propiedades/${property.slug}`);
  const image = coverImage(property);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: image
        ? [{ url: image, alt: property.images[0]?.alt || property.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: PropertyPageProps) {
  const { slug } = await params;
  const repository = getPropertyRepository();
  const property = await repository.getBySlug(slug);

  if (!property) {
    notFound();
  }

  const related = await repository.getRelated(property, 3);
  const image = coverImage(property);
  const url = absoluteUrl(`/propiedades/${property.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    url,
    description: property.description,
    image: image ? [image] : undefined,
    datePosted: property.updatedAt,
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: property.currency,
      availability: "https://schema.org/InStock",
      businessFunction:
        property.operation === "alquiler"
          ? "http://purl.org/goodrelations/v1#LeaseOut"
          : "http://purl.org/goodrelations/v1#Sell",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: property.ciudad || property.locationLabel,
      addressRegion: property.provincia || "Buenos Aires",
      addressCountry: "AR",
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PropertyDetailClient property={property} related={related} />
    </>
  );
}
