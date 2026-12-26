import type { PropertyRepository } from "@/lib/crm/repository";
import type { Property, PropertyFilterParams, PropertyListResult } from "@/lib/types/property";

/**
 * Curated architectural placeholder dataset matching the future CRM schema.
 * Geographic zone labels remain intentionally generic until synced from the CRM DB.
 */
export const MOCK_PROPERTIES: Property[] = [
  {
    id: "prop-001",
    crmCode: "GA-1042",
    slug: "residencia-pabellon-vidrio",
    title: "Residencia Pabellón Vidrio",
    subtitle: "Hormigón visto, carpintería piso-techo y parque privado",
    operation: "venta",
    propertyType: "casa",
    status: "exclusiva",
    price: 485000,
    currency: "USD",
    locationLabel: "Sector Residencial · CRM",
    specs: {
      totalArea: 420,
      coveredArea: 285,
      rooms: 5,
      bedrooms: 4,
      bathrooms: 4,
      garages: 2,
    },
    amenities: ["Piscina climatizada", "Galería con parrilla", "Doble altura", "Losa radiante", "Domótica"],
    description:
      "Vivienda contemporánea de líneas puras desarrollada en dos plantas. Grandes paños vidriados integran el estar principal con la galería semicubierta y el jardín parquizado.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
        alt: "Fachada contemporánea de hormigón y vidrio",
      },
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
        alt: "Estar comedor con grandes ventanales hacia el jardín",
      },
    ],
    featured: true,
    updatedAt: "2026-12-20T14:00:00Z",
  },
  {
    id: "prop-002",
    crmCode: "GA-1048",
    slug: "piso-panoramico-terraza",
    title: "Piso Panorámico con Terraza",
    subtitle: "Planta libre luminosa con expansión semicubierta",
    operation: "venta",
    propertyType: "departamento",
    status: "disponible",
    price: 310000,
    currency: "USD",
    expenses: 240000,
    locationLabel: "Corredor Urbano · CRM",
    specs: {
      totalArea: 168,
      coveredArea: 132,
      rooms: 4,
      bedrooms: 3,
      bathrooms: 3,
      garages: 2,
    },
    amenities: ["Terraza propia", "Palier privado", "Cochera doble", "Seguridad 24h", "Baulera"],
    description:
      "Departamento de categoría con orientación norte, carpinterías DVH de piso a techo y cocina integrada con isla en piedra natural.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
        alt: "Interior luminoso de departamento contemporáneo",
      },
      {
        url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",
        alt: "Cocina minimalista con isla central",
      },
    ],
    featured: true,
    updatedAt: "2026-12-22T11:30:00Z",
  },
  {
    id: "prop-003",
    crmCode: "GA-1051",
    slug: "casa-patio-madera-piedra",
    title: "Casa Patio en Madera y Piedra",
    subtitle: "Arquitectura cálida en una sola planta alrededor de patio central",
    operation: "venta",
    propertyType: "casa",
    status: "disponible",
    price: 390000,
    currency: "USD",
    locationLabel: "Barrio Abierto · CRM",
    specs: {
      totalArea: 540,
      coveredArea: 230,
      rooms: 4,
      bedrooms: 3,
      bathrooms: 3,
      garages: 2,
    },
    amenities: ["Patio interno", "Quincho cerrado", "Calefacción central", "Riego automático"],
    description:
      "Proyecto de una planta que prioriza la luz natural y la ventilación cruzada, combinando piedra natural, madera tratada y cerramientos de aluminio negro.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
        alt: "Casa moderna con revestimiento en madera y piscina",
      },
    ],
    featured: true,
    updatedAt: "2026-12-23T09:15:00Z",
  },
  {
    id: "prop-004",
    crmCode: "GA-1055",
    slug: "loft-estudio-doble-altura",
    title: "Loft Estudio en Doble Altura",
    subtitle: "Espacio versátil con ventanal industrial y terraza",
    operation: "alquiler",
    propertyType: "departamento",
    status: "disponible",
    price: 1650,
    currency: "USD",
    expenses: 180000,
    locationLabel: "Distrito Creativo · CRM",
    specs: {
      totalArea: 112,
      coveredArea: 94,
      rooms: 2,
      bedrooms: 1,
      bathrooms: 2,
      garages: 1,
    },
    amenities: ["Doble altura", "Apto profesional", "Balcón terraza", "Aire central"],
    description:
      "Unidad singular de 5 metros de altura libre, entrepiso en estructura metálica y excelente ingreso de luz natural durante todo el día.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
        alt: "Loft contemporáneo con doble altura y luz natural",
      },
    ],
    featured: true,
    updatedAt: "2026-12-24T16:45:00Z",
  },
  {
    id: "prop-005",
    crmCode: "GA-1060",
    slug: "ph-reciclado-patio-verde",
    title: "PH Reciclado con Patio Verde",
    subtitle: "Sin expensas, reforma integral de diseño arquitectónico",
    operation: "venta",
    propertyType: "ph",
    status: "reservada",
    price: 245000,
    currency: "USD",
    locationLabel: "Entorno Consolidado · CRM",
    specs: {
      totalArea: 145,
      coveredArea: 110,
      rooms: 3,
      bedrooms: 2,
      bathrooms: 2,
      garages: 0,
    },
    amenities: ["Sin expensas", "Patio arbolado", "Terraza con parrilla", "Lavadero independiente"],
    description:
      "PH totalmente reciclado a nuevo conservando proporciones clásicas e incorporando carpinterías contemporáneas y un patio protagonista.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85",
        alt: "Interior minimalista reciclado con patio luminoso",
      },
    ],
    featured: false,
    updatedAt: "2026-12-21T10:00:00Z",
  },
];

class MockPropertyRepository implements PropertyRepository {
  async list(filters: PropertyFilterParams = {}): Promise<PropertyListResult> {
    let items = [...MOCK_PROPERTIES];

    if (filters.operation && filters.operation !== "all") {
      items = items.filter((item) => item.operation === filters.operation);
    }

    if (filters.propertyType && filters.propertyType !== "all") {
      items = items.filter((item) => item.propertyType === filters.propertyType);
    }

    if (typeof filters.minPrice === "number") {
      items = items.filter((item) => item.price >= filters.minPrice!);
    }

    if (typeof filters.maxPrice === "number") {
      items = items.filter((item) => item.price <= filters.maxPrice!);
    }

    if (typeof filters.minRooms === "number") {
      items = items.filter((item) => item.specs.rooms >= filters.minRooms!);
    }

    if (filters.query && filters.query.trim().length > 0) {
      const q = filters.query.trim().toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.crmCode.toLowerCase().includes(q) ||
          item.locationLabel.toLowerCase().includes(q)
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
      source: "crm-mock",
    };
  }

  async getBySlug(slug: string): Promise<Property | null> {
    return MOCK_PROPERTIES.find((item) => item.slug === slug) ?? null;
  }

  async getFeatured(limit = 4): Promise<Property[]> {
    return MOCK_PROPERTIES.filter((item) => item.featured).slice(0, limit);
  }

  async getRelated(property: Property, limit = 3): Promise<Property[]> {
    return MOCK_PROPERTIES.filter(
      (item) => item.id !== property.id && item.operation === property.operation
    ).slice(0, limit);
  }
}

export const propertyRepository: PropertyRepository = new MockPropertyRepository();
