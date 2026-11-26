import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

// Crear eventos: solo editor o admin (ver dict.panel y app/[locale]/miembros/panel).
export async function POST(req: NextRequest) {
  const usuario = await requerirRol(["admin", "editor"]);
  if (!usuario) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  let cuerpo: {
    titulo?: unknown;
    descripcion?: unknown;
    lugar?: unknown;
    fecha?: unknown;
    cupos?: unknown;
  };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { titulo, descripcion, lugar, fecha, cupos } = cuerpo;
  if (!titulo) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  const cuposNumero = Number(cupos);

  try {
    const registro = await prisma.evento.create({
      data: {
        titulo: String(titulo),
        descripcion: descripcion ? String(descripcion) : null,
        lugar: lugar ? String(lugar) : null,
        fecha: fecha ? String(fecha) : null,
        cupos: Number.isFinite(cuposNumero) && cupos ? Math.round(cuposNumero) : null,
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
