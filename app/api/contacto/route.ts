import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  let cuerpo: { nombre?: unknown; email?: unknown; asunto?: unknown; mensaje?: unknown };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { nombre, email, asunto, mensaje } = cuerpo;
  if (!nombre || !email || !mensaje) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  try {
    const registro = await prisma.mensajeContacto.create({
      data: {
        nombre: String(nombre),
        email: String(email),
        asunto: String(asunto ?? "general"),
        mensaje: String(mensaje),
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
