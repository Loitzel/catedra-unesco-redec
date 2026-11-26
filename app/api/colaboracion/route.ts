import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// El adjunto llega aquí solo como nombre de archivo (ver ColaborarForm.tsx);
// el almacenamiento real de los documentos está pendiente de definir.
export async function POST(req: NextRequest) {
  let cuerpo: {
    nombre?: unknown;
    email?: unknown;
    descripcion?: unknown;
    archivoUrl?: unknown;
  };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { nombre, email, descripcion, archivoUrl } = cuerpo;
  if (!nombre || !email || !descripcion) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  try {
    const registro = await prisma.propuestaColaboracion.create({
      data: {
        nombre: String(nombre),
        email: String(email),
        descripcion: String(descripcion),
        archivoUrl: archivoUrl ? String(archivoUrl) : null,
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
