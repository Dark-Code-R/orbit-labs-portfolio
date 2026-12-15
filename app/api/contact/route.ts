import { NextResponse } from "next/server";

type ContactPayload = { name?: string; email?: string; company?: string; message?: string };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim();
    const email = body.email?.trim();
    const message = body.message?.trim();
    if (!name || !email || !message) return NextResponse.json({ error: "Completa los campos obligatorios." }, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Introduce un correo válido." }, { status: 400 });
    if (message.length < 20) return NextResponse.json({ error: "Cuéntanos un poco más sobre tu proyecto." }, { status: 400 });

    // Punto de integración para CRM, email transaccional o base de datos.
    console.info("Nueva solicitud de proyecto", { name, email, company: body.company?.trim(), message });
    return NextResponse.json({ ok: true, message: "Recibimos tu mensaje. Te contactaremos pronto." });
  } catch {
    return NextResponse.json({ error: "No pudimos procesar la solicitud." }, { status: 500 });
  }
}
