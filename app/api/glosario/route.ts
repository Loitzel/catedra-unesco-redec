import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

// Crear términos del glosario: editor o admin.
export async function POST(req: NextRequest) {
  const usuario = await requerirRol(["admin", "editor"]);
  if (!usuario) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  let cuerpo: { termino?: unknown; definicion?: unknown; videoUrl?: unknown };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { termino, definicion, videoUrl } = cuerpo;
  if (!termino || !definicion) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  try {
    const registro = await prisma.glosarioItem.create({
      data: {
        termino: String(termino),
        definicion: String(definicion),
        videoUrl: videoUrl ? String(videoUrl) : null,
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
