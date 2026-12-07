import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sincronizarSuscriptor } from "@/lib/mailerlite";

// Guarda la suscripción en la base local y la sincroniza con MailerLite si
// hay una API key configurada (ver lib/mailerlite.ts y pregunta 10). La base
// local sigue siendo la fuente de verdad: un fallo de MailerLite no impide
// guardar la suscripción.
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
    await sincronizarSuscriptor(String(email));
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo suscribir" }, { status: 500 });
  }
}
