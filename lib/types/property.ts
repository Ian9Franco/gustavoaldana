export type PropertyOperation = "venta" | "alquiler" | "temporario";

export type PropertyType =
  | "casa"
  | "departamento"
  | "ph"
  | "terreno"
  | "local"
  | "oficina"
  | "cochera"
  | "quinta";

export type PropertyStatus = "disponible" | "reservada" | "exclusiva";

export interface PropertyImage {
  id?: string;
  url: string;
  alt: string;
  caption?: string;
  isCover?: boolean;
}

export interface PropertySpecs {
  totalArea: number;
  coveredArea: number;
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  garages: number;
}

export interface AgencyPublicInfo {
  slug: string;
  nombre: string;
  ciudad?: string;
  provincia?: string;
  telefono?: string;
  whatsapp?: string;
  email?: string;
}

export interface Property {
  id: string;
  /** External reference code synced from Propi CRM (`codigo`) */
  crmCode: string;
  slug: string;
  title: string;
  subtitle: string;
  operation: PropertyOperation;
  propertyType: PropertyType;
  status: PropertyStatus;
  price: number;
  currency: "USD" | "ARS";
  expenses?: number | null;
  /** Dynamic location fields provided by Propi CRM */
  locationLabel: string;
  barrio?: string;
  ciudad?: string;
  provincia?: string;
  specs: PropertySpecs;
  amenities: string[];
  description: string;
  images: PropertyImage[];
  /** Optional public MP4 URL stored in Supabase Storage `media` bucket (`video_path`) */
  videoUrl?: string | null;
  featured: boolean;
  updatedAt: string;
}

export interface PropertyFilterParams {
  operation?: PropertyOperation | "all";
  propertyType?: PropertyType | "all";
  barrio?: string;
  currency?: "USD" | "ARS";
  minPrice?: number;
  maxPrice?: number;
  minRooms?: number;
  query?: string;
  sort?: "recent" | "price_asc" | "price_desc" | "area_desc";
}

export interface PropertyListResult {
  items: Property[];
  total: number;
  source: "crm-mock" | "propi-api" | "supabase";
  agency?: AgencyPublicInfo;
}

export const OPERATION_LABELS: Record<PropertyOperation, string> = {
  venta: "Venta",
  alquiler: "Alquiler",
  temporario: "Temporario",
};

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  casa: "Casa",
  departamento: "Departamento",
  ph: "PH",
  terreno: "Lote / Terreno",
  local: "Local",
  oficina: "Oficina",
  cochera: "Cochera",
  quinta: "Quinta",
};

export const STATUS_LABELS: Record<PropertyStatus, string> = {
  disponible: "Disponible",
  reservada: "Reservada",
  exclusiva: "Exclusiva",
};
