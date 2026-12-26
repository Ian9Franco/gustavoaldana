import type { Property, PropertyFilterParams, PropertyListResult } from "@/lib/types/property";

/**
 * Abstraction layer for consuming properties from a CRM-backed database.
 * Swap the active implementation in `getPropertyRepository()` when the CRM DB is connected.
 */
export interface PropertyRepository {
  list(filters?: PropertyFilterParams): Promise<PropertyListResult>;
  getBySlug(slug: string): Promise<Property | null>;
  getFeatured(limit?: number): Promise<Property[]>;
  getRelated(property: Property, limit?: number): Promise<Property[]>;
}
