import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

// Crear retos circulares mensuales: editor o admin.
export async function POST(req: NextRequest) {
  const usuario = await requerirRol(["admin", "editor"]);
  if (!usuario) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  let cuerpo: { titulo?: unknown; descripcion?: unknown; mes?: unknown; ganador?: unknown };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { titulo, descripcion, mes, ganador } = cuerpo;
  if (!titulo || !descripcion) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  try {
    const registro = await prisma.reto.create({
      data: {
        titulo: String(titulo),
        descripcion: String(descripcion),
        mes: mes ? String(mes) : null,
        ganador: ganador ? String(ganador) : null,
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
