import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const TAMANO_MAXIMO = 5 * 1024 * 1024; // 5MB acordado con el equipo (pregunta 9)

// El adjunto se guarda en public/uploads/colaboraciones (almacenamiento
// local). La migración a Google Drive queda pendiente de que el equipo
// comparta el enlace/carpeta de la Cátedra (ver REPORTE-ESTADO.md).
export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "formulario inválido" }, { status: 400 });
  }

  const titulo = form.get("titulo");
  const nombre = form.get("nombre");
  const email = form.get("email");
  const descripcion = form.get("descripcion");
  const archivo = form.get("archivo");

  if (!titulo || !nombre || !email || !descripcion) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  if (archivo instanceof File && archivo.size > TAMANO_MAXIMO) {
    return NextResponse.json({ error: "el archivo supera los 5MB" }, { status: 400 });
  }

  let archivoUrl: string | null = null;
  if (archivo instanceof File && archivo.size > 0) {
    const bytes = Buffer.from(await archivo.arrayBuffer());
    const nombreArchivo = `${Date.now()}-${archivo.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
    const destino = path.join(
      process.cwd(),
      "public",
      "uploads",
      "colaboraciones",
      nombreArchivo,
    );
    await fs.mkdir(path.dirname(destino), { recursive: true });
    await fs.writeFile(destino, bytes);
    archivoUrl = `/uploads/colaboraciones/${nombreArchivo}`;
  }

  try {
    const registro = await prisma.propuestaColaboracion.create({
      data: {
        titulo: String(titulo),
        nombre: String(nombre),
        email: String(email),
        descripcion: String(descripcion),
        archivoUrl,
      },
    });
    return NextResponse.json({ data: registro }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "no se pudo guardar" }, { status: 500 });
  }
}
