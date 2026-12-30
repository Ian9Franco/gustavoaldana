import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { resolveInmobiliariaId } from "@/lib/crm/agency";
import type { PropertyRepository } from "@/lib/crm/repository";
import type {
  Property,
  PropertyFilterParams,
  PropertyListResult,
  PropertyOperation,
  PropertyType,
} from "@/lib/types/property";

interface SupabaseFotoRow {
  id: string;
  path: string;
  thumb_path: string;
  orden: number;
}

interface SupabasePropiedadRow {
  id: string;
  inmobiliaria_id: string;
  titulo: string;
  descripcion: string | null;
  operacion: PropertyOperation;
  precio: number | string | null;
  moneda: "USD" | "ARS" | null;
  ciudad: string | null;
  video_path: string | null;
  publicada: boolean;
  creada: string;
  fotos: SupabaseFotoRow[] | null;
}

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
];

function inferPropertyType(titulo: string): PropertyType {
  const t = titulo.toLowerCase();
  if (t.includes("depto") || t.includes("departamento") || t.includes("loft") || t.includes("piso")) {
    return "departamento";
  }
  if (t.includes("ph")) return "ph";
  if (t.includes("lote") || t.includes("terreno")) return "terreno";
  if (t.includes("local")) return "local";
  if (t.includes("oficina")) return "oficina";
  if (t.includes("cochera")) return "cochera";
  if (t.includes("quinta")) return "quinta";
  return "casa";
}

function getFallbackImage(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % FALLBACK_IMAGES.length;
  }
  return FALLBACK_IMAGES[Math.abs(hash)];
}

export class SupabasePropertyRepository implements PropertyRepository {
  private readonly client: SupabaseClient;
  private agencyIdPromise: Promise<string> | null = null;

  constructor(url: string, publishableKey: string) {
    this.client = createClient(url, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  private getAgencyId(): Promise<string> {
    if (!this.agencyIdPromise) {
      this.agencyIdPromise = resolveInmobiliariaId(this.client);
    }
    return this.agencyIdPromise;
  }

  private publicUrl(path: string): string {
    return this.client.storage.from("media").getPublicUrl(path).data.publicUrl;
  }

  private mapRow(row: SupabasePropiedadRow): Property {
    const sortedFotos = [...(row.fotos ?? [])].sort((a, b) => a.orden - b.orden);
    const images =
      sortedFotos.length > 0
        ? sortedFotos.map((f, idx) => ({
            id: f.id,
            url: this.publicUrl(f.path),
            alt: `${row.titulo} — foto ${idx + 1}`,
            isCover: idx === 0,
          }))
        : [
            {
              url: getFallbackImage(row.id),
              alt: row.titulo,
              isCover: true,
            },
          ];

    const shortCode = `GA-${row.id.slice(0, 4).toUpperCase()}`;
    const description =
      row.descripcion?.trim() || "Consultanos por la ficha técnica completa y disponibilidad.";
    const firstSentence = description.split(".")[0]?.trim() || row.ciudad || "Propiedad publicada";

    return {
      id: row.id,
      crmCode: shortCode,
      slug: row.id,
      title: row.titulo,
      subtitle: firstSentence,
      operation: row.operacion === "alquiler" ? "alquiler" : "venta",
      propertyType: inferPropertyType(row.titulo),
      status: "disponible",
      price: Number(row.precio ?? 0),
      currency: row.moneda === "ARS" ? "ARS" : "USD",
      locationLabel: row.ciudad?.trim() || "Consultar ubicación",
      ciudad: row.ciudad ?? undefined,
      specs: {
        totalArea: 0,
        coveredArea: 0,
        rooms: 0,
        bedrooms: 0,
        bathrooms: 0,
        garages: 0,
      },
      amenities: [],
      description,
      images,
      videoUrl: row.video_path ? this.publicUrl(row.video_path) : null,
      featured: true,
      updatedAt: row.creada,
    };
  }

  async list(filters: PropertyFilterParams = {}): Promise<PropertyListResult> {
    const agencyId = await this.getAgencyId();
    let query = this.client
      .from("propiedades")
      .select("id, inmobiliaria_id, titulo, descripcion, operacion, precio, moneda, ciudad, video_path, publicada, creada, fotos(id, path, thumb_path, orden)")
      .eq("publicada", true)
      .eq("inmobiliaria_id", agencyId)
      .order("creada", { ascending: false });

    if (filters.operation && filters.operation !== "all") {
      query = query.eq("operacion", filters.operation);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`Error consultando Supabase: ${error.message}`);
    }

    let items = ((data ?? []) as unknown as SupabasePropiedadRow[]).map((row) =>
      this.mapRow(row)
    );

    if (filters.propertyType && filters.propertyType !== "all") {
      items = items.filter((item) => item.propertyType === filters.propertyType);
    }

    if (filters.query && filters.query.trim()) {
      const q = filters.query.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.locationLabel.toLowerCase().includes(q) ||
          item.crmCode.toLowerCase().includes(q)
      );
    }

    switch (filters.sort) {
      case "price_asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "area_desc":
        items.sort((a, b) => b.specs.totalArea - a.specs.totalArea);
        break;
      case "recent":
      default:
        items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        break;
    }

    return {
      items,
      total: items.length,
      source: "supabase",
    };
  }

  async getBySlug(slug: string): Promise<Property | null> {
    const agencyId = await this.getAgencyId();
    const { data, error } = await this.client
      .from("propiedades")
      .select("id, inmobiliaria_id, titulo, descripcion, operacion, precio, moneda, ciudad, video_path, publicada, creada, fotos(id, path, thumb_path, orden)")
      .eq("id", slug)
      .eq("inmobiliaria_id", agencyId)
      .eq("publicada", true)
      .maybeSingle();

    if (error || !data) return null;
    return this.mapRow(data as unknown as SupabasePropiedadRow);
  }

  async getFeatured(limit = 4): Promise<Property[]> {
    const { items } = await this.list();
    return items.slice(0, limit);
  }

  async getRelated(property: Property, limit = 3): Promise<Property[]> {
    const { items } = await this.list({ operation: property.operation });
    return items.filter((item) => item.id !== property.id).slice(0, limit);
  }
}
