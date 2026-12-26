import { NextResponse } from "next/server";

interface InquiryBody {
  propiedadId?: string | null;
  nombre?: string;
  email?: string;
  telefono?: string;
  mensaje?: string;
}

/**
 * Server-side proxy for submitting visit & inquiry leads to Propi CRM:
 * POST {PROPI_API_URL}/api/public/{PROPI_AGENCY_SLUG}/consultas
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

  if (!body.nombre?.trim() || !body.telefono?.trim() || !body.mensaje?.trim()) {
    return NextResponse.json(
      { error: "Completá nombre, teléfono y mensaje para registrar la consulta." },
      { status: 400 }
    );
  }

  const apiUrl = process.env.PROPI_API_URL?.trim();
  const agencySlug = process.env.PROPI_AGENCY_SLUG?.trim();

  if (!apiUrl || !agencySlug) {
    return NextResponse.json(
      {
        ok: true,
        mode: "mock",
        id: `local-${Date.now()}`,
      },
      { status: 201 }
    );
  }

  try {
    const endpoint = `${apiUrl.replace(/\/$/, "")}/api/public/${encodeURIComponent(
      agencySlug
    )}/consultas`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        propiedadId: body.propiedadId ?? null,
        nombre: body.nombre.trim(),
        email: body.email?.trim() || undefined,
        telefono: body.telefono.trim(),
        mensaje: body.mensaje.trim(),
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { error: data.error ?? "No se pudo registrar la consulta en Propi CRM." },
        { status: res.status }
      );
    }

    return NextResponse.json(
      { ok: true, mode: "propi", id: data.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Error de conexión con Propi CRM." },
      { status: 502 }
    );
  }
}
