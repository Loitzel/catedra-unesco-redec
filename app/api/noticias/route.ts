import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

// Crear noticias/convocatorias: solo editor o admin (ver dict.panel y
// app/[locale]/miembros/panel). La lectura pública sigue en /blog.
export async function POST(req: NextRequest) {
  const usuario = await requerirRol(["admin", "editor"]);
  if (!usuario) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  let cuerpo: {
    titulo?: unknown;
    contenido?: unknown;
    tipo?: unknown;
    fecha?: unknown;
    soloMiembros?: unknown;
  };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { titulo, contenido, tipo, fecha, soloMiembros } = cuerpo;
  if (!titulo || !contenido) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  try {
    const registro = await prisma.noticia.create({
      data: {
        titulo: String(titulo),
        contenido: String(contenido),
        tipo: tipo === "convocatoria" ? "convocatoria" : "noticia",
        autor: usuario.nombre,
        fecha: fecha ? String(fecha) : null,
        soloMiembros: Boolean(soloMiembros),
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
