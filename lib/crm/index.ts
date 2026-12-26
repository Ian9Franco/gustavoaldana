import { propertyRepository as mockPropertyRepository } from "@/lib/crm/mock-provider";
import { PropiPropertyRepository } from "@/lib/crm/propi-provider";
import { SupabasePropertyRepository } from "@/lib/crm/supabase-provider";
import type { PropertyRepository } from "@/lib/crm/repository";

/**
 * Returns the active CRM repository in priority order:
 * 1. Supabase `propi-demo` (`propiedades` + `fotos` + `media` bucket) when configured.
 * 2. Propi HTTP API when `PROPI_API_URL` and `PROPI_AGENCY_SLUG` are set.
 * 3. Local mock dataset as offline fallback.
 */
export function getPropertyRepository(): PropertyRepository {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (supabaseUrl && supabaseKey) {
    return new SupabasePropertyRepository(supabaseUrl, supabaseKey);
  }

  const apiUrl = process.env.PROPI_API_URL?.trim();
  const agencySlug = process.env.PROPI_AGENCY_SLUG?.trim();

  if (apiUrl && agencySlug) {
    return new PropiPropertyRepository(apiUrl, agencySlug);
  }

  return mockPropertyRepository;
}
