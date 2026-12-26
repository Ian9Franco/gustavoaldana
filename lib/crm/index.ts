import { propertyRepository as mockPropertyRepository } from "@/lib/crm/mock-provider";
import { PropiPropertyRepository } from "@/lib/crm/propi-provider";
import type { PropertyRepository } from "@/lib/crm/repository";

/**
 * Returns the active CRM repository.
 * Automatically connects to Propi CRM (`D:\.CodeProjects\propi`) when
 * PROPI_API_URL and PROPI_AGENCY_SLUG are configured; falls back to mock data otherwise.
 */
export function getPropertyRepository(): PropertyRepository {
  const apiUrl = process.env.PROPI_API_URL?.trim();
  const agencySlug = process.env.PROPI_AGENCY_SLUG?.trim();

  if (apiUrl && agencySlug) {
    return new PropiPropertyRepository(apiUrl, agencySlug);
  }

  return mockPropertyRepository;
}
