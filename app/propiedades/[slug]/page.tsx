import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PropertyDetailClient } from "@/components/sections/PropertyDetailClient";
import { getPropertyRepository } from "@/lib/crm";
import { OPERATION_LABELS } from "@/lib/types/property";
import { formatCurrency } from "@/lib/utils";

export const dynamic = "force-dynamic";

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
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

  return {
    title: `${property.title} (${OPERATION_LABELS[property.operation]})`,
    description: `${property.subtitle} · ${formatCurrency(
      property.price,
      property.currency
    )} · Ref. ${property.crmCode}`,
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

  return <PropertyDetailClient property={property} related={related} />;
}
