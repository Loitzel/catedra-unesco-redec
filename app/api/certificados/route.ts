import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

// Emitir certificados: solo admin (el equipo definió esto como aprobación
// formal, no una tarea de edición de contenido como noticias/eventos).
// El código de verificación se genera en el servidor, nunca lo escribe quien
// emite el certificado, para que sea confiable como prueba pública.
function generarCodigo(): string {
  return `CERT-${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
}

export async function POST(req: NextRequest) {
  const admin = await requerirRol(["admin"]);
  if (!admin) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  let cuerpo: {
    nombreTitular?: unknown;
    organizacion?: unknown;
    motivo?: unknown;
    fechaEmision?: unknown;
  };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { nombreTitular, organizacion, motivo, fechaEmision } = cuerpo;
  if (!nombreTitular) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  for (let intento = 0; intento < 5; intento++) {
    try {
      const registro = await prisma.certificado.create({
        data: {
          nombreTitular: String(nombreTitular),
          organizacion: organizacion ? String(organizacion) : null,
          motivo: motivo ? String(motivo) : null,
          fechaEmision: fechaEmision ? String(fechaEmision) : null,
          codigo: generarCodigo(),
        },
      });
      return NextResponse.json({ data: registro }, { status: 201 });
    } catch {
      // Colisión de código (muy improbable) → reintentar con uno nuevo.
    }
  }
  return NextResponse.json({ error: "no se pudo generar un código único" }, { status: 500 });
}
