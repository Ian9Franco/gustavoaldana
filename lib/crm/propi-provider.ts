import type { PropertyRepository } from "@/lib/crm/repository";
import type {
  AgencyPublicInfo,
  Property,
  PropertyFilterParams,
  PropertyListResult,
  PropertyOperation,
  PropertyType,
} from "@/lib/types/property";

interface PropiFoto {
  id: string;
  url: string;
  alt: string;
  orden: number;
  portada: boolean;
}

interface PropiPropiedadDTO {
  id: string;
  codigo: string;
  titulo: string;
  descripcion: string;
  operacion: PropertyOperation;
  tipo: PropertyType;
  precio: number;
  moneda: "USD" | "ARS";
  expensasArs?: number | null;
  ubicacion: string;
  barrio: string;
  ciudad: string;
  provincia: string;
  ambientes: number;
  dormitorios: number;
  banos: number;
  cocheras: number;
  superficieTotalM2: number;
  superficieCubiertaM2: number;
  amenities: string[];
  fotos: PropiFoto[];
  destacada: boolean;
  actualizadoEn: string;
}

interface PropiListResponse {
  inmobiliaria: AgencyPublicInfo;
  fuente: string;
  total: number;
  propiedades: PropiPropiedadDTO[];
}

interface PropiDetailResponse {
  inmobiliaria: AgencyPublicInfo;
  fuente: string;
  propiedad: PropiPropiedadDTO;
}

function resolveMediaUrl(url: string, baseUrl: string): string {
  if (!url) return url;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  const cleanBase = baseUrl.replace(/\/$/, "");
  const cleanPath = url.startsWith("/") ? url : `/${url}`;
  return `${cleanBase}${cleanPath}`;
}

function mapPropiToProperty(dto: PropiPropiedadDTO, baseUrl: string): Property {
  const sortedFotos = [...(dto.fotos ?? [])].sort((a, b) => {
    if (a.portada !== b.portada) return a.portada ? -1 : 1;
    return a.orden - b.orden;
  });

  const locationParts = [dto.barrio, dto.ciudad].filter(Boolean);
  const locationLabel =
    locationParts.length > 0
      ? locationParts.join(", ")
      : dto.ubicacion || "Ubicación disponible en ficha";

  const firstSentence =
    dto.descripcion?.split(".")[0]?.trim() || dto.ubicacion || locationLabel;

  return {
    id: dto.id,
    crmCode: dto.codigo,
    /** Use Propi `id` as slug so GET /api/public/[slug]/propiedades/[propiedadId] resolves 1:1 */
    slug: dto.id,
    title: dto.titulo,
    subtitle: firstSentence,
    operation: dto.operacion,
    propertyType: dto.tipo,
    status: dto.destacada ? "exclusiva" : "disponible",
    price: dto.precio,
    currency: dto.moneda,
    expenses: dto.expensasArs ?? null,
    locationLabel,
    barrio: dto.barrio,
    ciudad: dto.ciudad,
    provincia: dto.provincia,
    specs: {
      totalArea: dto.superficieTotalM2,
      coveredArea: dto.superficieCubiertaM2,
      rooms: dto.ambientes,
      bedrooms: dto.dormitorios,
      bathrooms: dto.banos,
      garages: dto.cocheras,
    },
    amenities: dto.amenities ?? [],
    description: dto.descripcion,
    images: sortedFotos.map((foto) => ({
      id: foto.id,
      url: resolveMediaUrl(foto.url, baseUrl),
      alt: foto.alt || dto.titulo,
      isCover: foto.portada,
    })),
    featured: dto.destacada,
    updatedAt: dto.actualizadoEn,
  };
}

export class PropiPropertyRepository implements PropertyRepository {
  private readonly baseUrl: string;
  private readonly agencySlug: string;

  constructor(baseUrl: string, agencySlug: string) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.agencySlug = agencySlug;
  }

  async list(filters: PropertyFilterParams = {}): Promise<PropertyListResult> {
    const params = new URLSearchParams();
    if (filters.operation && filters.operation !== "all") {
      params.set("operacion", filters.operation);
    }
    if (filters.propertyType && filters.propertyType !== "all") {
      params.set("tipo", filters.propertyType);
    }
    if (filters.barrio) params.set("barrio", filters.barrio);
    if (filters.currency) params.set("moneda", filters.currency);
    if (typeof filters.minPrice === "number") {
      params.set("precioMin", String(filters.minPrice));
    }
    if (typeof filters.maxPrice === "number") {
      params.set("precioMax", String(filters.maxPrice));
    }
    if (typeof filters.minRooms === "number") {
      params.set("ambientesMin", String(filters.minRooms));
    }
    if (filters.query) params.set("q", filters.query);

    const qs = params.toString();
    const endpoint = `${this.baseUrl}/api/public/${encodeURIComponent(
      this.agencySlug
    )}/propiedades${qs ? `?${qs}` : ""}`;

    const res = await fetch(endpoint, { next: { revalidate: 60 } });
    if (!res.ok) {
      throw new Error(`Propi CRM respondió con estado ${res.status}`);
    }

    const data = (await res.json()) as PropiListResponse;
    const items = (data.propiedades ?? []).map((dto) =>
      mapPropiToProperty(dto, this.baseUrl)
    );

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
      source: "propi-api",
      agency: data.inmobiliaria,
    };
  }

  async getBySlug(slug: string): Promise<Property | null> {
    const endpoint = `${this.baseUrl}/api/public/${encodeURIComponent(
      this.agencySlug
    )}/propiedades/${encodeURIComponent(slug)}`;

    const res = await fetch(endpoint, { next: { revalidate: 60 } });
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`Propi CRM respondió con estado ${res.status}`);
    }

    const data = (await res.json()) as PropiDetailResponse;
    return mapPropiToProperty(data.propiedad, this.baseUrl);
  }

  async getFeatured(limit = 4): Promise<Property[]> {
    const { items } = await this.list();
    const featured = items.filter((item) => item.featured);
    return (featured.length > 0 ? featured : items).slice(0, limit);
  }

  async getRelated(property: Property, limit = 3): Promise<Property[]> {
    const { items } = await this.list({ operation: property.operation });
    return items.filter((item) => item.id !== property.id).slice(0, limit);
  }
}
