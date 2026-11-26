import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Guarda la suscripción en la base local. El envío real del boletín
// mensual depende de elegir un proveedor de email (pendiente).
export async function POST(req: NextRequest) {
  let cuerpo: { email?: unknown };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { email } = cuerpo;
  if (!email) {
    return NextResponse.json({ error: "falta el correo" }, { status: 400 });
  }

  try {
    const registro = await prisma.suscripcionNewsletter.upsert({
      where: { email: String(email) },
      update: {},
      create: { email: String(email) },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo suscribir" }, { status: 500 });
  }
}
