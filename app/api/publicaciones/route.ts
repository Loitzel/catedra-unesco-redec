import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

// Crear publicaciones: solo editor o admin (ver dict.panel y app/[locale]/miembros/panel).
export async function POST(req: NextRequest) {
  const usuario = await requerirRol(["admin", "editor"]);
  if (!usuario) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  let cuerpo: {
    titulo?: unknown;
    resumen?: unknown;
    autores?: unknown;
    enlace?: unknown;
    fecha?: unknown;
  };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { titulo, resumen, autores, enlace, fecha } = cuerpo;
  if (!titulo) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  try {
    const registro = await prisma.publicacion.create({
      data: {
        titulo: String(titulo),
        resumen: resumen ? String(resumen) : null,
        autores: autores ? String(autores) : null,
        enlace: enlace ? String(enlace) : null,
        fecha: fecha ? String(fecha) : null,
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
