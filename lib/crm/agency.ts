import type { SupabaseClient } from "@supabase/supabase-js";
import { brandInfo } from "@/lib/tokens";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isUuid(value: string | null | undefined): value is string {
  return Boolean(value && UUID_RE.test(value));
}

export function getConfiguredInmobiliariaId(): string | null {
  const fromEnv = process.env.SUPABASE_INMOBILIARIA_ID?.trim();
  return isUuid(fromEnv) ? fromEnv : null;
}

/**
 * Agency identifier used by the public site.
 * Prefer SUPABASE_INMOBILIARIA_ID; otherwise resolve the row whose nombre
 * matches the brand already used across the site.
 */
export async function resolveInmobiliariaId(
  client: SupabaseClient
): Promise<string> {
  const configured = getConfiguredInmobiliariaId();
  if (configured) return configured;

  const { data, error } = await client
    .from("inmobiliarias")
    .select("id, nombre")
    .eq("nombre", brandInfo.name)
    .maybeSingle();

  if (error) {
    throw new Error(`No se pudo resolver la inmobiliaria: ${error.message}`);
  }

  if (!data?.id) {
    throw new Error(
      "No se encontró la inmobiliaria del sitio. Configurá SUPABASE_INMOBILIARIA_ID."
    );
  }

  return data.id as string;
}
