import { NextResponse } from "next/server";
import { isUuid, resolveInmobiliariaId } from "@/lib/crm/agency";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

interface InquiryBody {
  propiedadId?: string | null;
  nombre?: string;
  email?: string;
  telefono?: string;
  mensaje?: string;
}

const UNAVAILABLE_MESSAGE =
  "No pudimos registrar tu consulta en este momento. Escribinos por WhatsApp y te respondemos a la brevedad.";

function missingConfigResponse() {
  return NextResponse.json({ error: UNAVAILABLE_MESSAGE }, { status: 503 });
}

/**
 * Persist visit & inquiry leads in Supabase (`consultas`), scoped to this agency.
 * Optional Propi CRM forward remains available when those env vars are set,
 * but a missing configuration never returns a fake success.
 */
export async function POST(req: Request) {
  let body: InquiryBody;
  try {
    body = (await req.json()) as InquiryBody;
  } catch {
    return NextResponse.json(
      { error: "Formato de solicitud inválido." },
      { status: 400 }
    );
  }

  const nombre = body.nombre?.trim() ?? "";
  const telefono = body.telefono?.trim() ?? "";
  const mensaje = body.mensaje?.trim() ?? "";
  const email = body.email?.trim() || null;

  if (!nombre || !telefono || !mensaje) {
    return NextResponse.json(
      { error: "Completá nombre, teléfono y mensaje para registrar la consulta." },
      { status: 400 }
    );
  }

  const admin = getSupabaseAdmin();
  if (!admin) {
    return missingConfigResponse();
  }

  try {
    const inmobiliariaId = await resolveInmobiliariaId(admin);
    let propiedadId: string | null = null;

    if (body.propiedadId) {
      if (!isUuid(body.propiedadId)) {
        return NextResponse.json(
          { error: "La propiedad indicada no es válida." },
          { status: 400 }
        );
      }

      const { data: propiedad, error: propiedadError } = await admin
        .from("propiedades")
        .select("id")
        .eq("id", body.propiedadId)
        .eq("inmobiliaria_id", inmobiliariaId)
        .maybeSingle();

      if (propiedadError) {
        return NextResponse.json(
          { error: UNAVAILABLE_MESSAGE },
          { status: 502 }
        );
      }

      if (!propiedad) {
        return NextResponse.json(
          { error: "No encontramos esa propiedad en nuestra cartera." },
          { status: 404 }
        );
      }

      propiedadId = propiedad.id;
    }

    const origen = mensaje.startsWith("[TASACIÓN]")
      ? "tasacion"
      : mensaje.includes("Modalidad:")
        ? "visita"
        : "web";

    const { data, error } = await admin
      .from("consultas")
      .insert({
        inmobiliaria_id: inmobiliariaId,
        propiedad_id: propiedadId,
        nombre,
        email,
        telefono,
        mensaje,
        origen,
      })
      .select("id")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: UNAVAILABLE_MESSAGE },
        { status: 502 }
      );
    }

    const apiUrl = process.env.PROPI_API_URL?.trim();
    const agencySlug = process.env.PROPI_AGENCY_SLUG?.trim();
    if (apiUrl && agencySlug) {
      try {
        await fetch(
          `${apiUrl.replace(/\/$/, "")}/api/public/${encodeURIComponent(
            agencySlug
          )}/consultas`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              propiedadId,
              nombre,
              email: email ?? undefined,
              telefono,
              mensaje,
            }),
          }
        );
      } catch {
        // Persistence already succeeded in Supabase; CRM forward is best-effort.
      }
    }

    return NextResponse.json(
      { ok: true, mode: "supabase", id: data.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: UNAVAILABLE_MESSAGE }, { status: 502 });
  }
}
