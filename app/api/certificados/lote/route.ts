import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import * as XLSX from "xlsx";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

// Certificados en lote: el admin sube una plantilla de diseño + un Excel/CSV
// con los datos (acordado con el equipo el 2026-12-02, pregunta 8). Cada fila
// del archivo genera un Certificado; la columna "categoria" agrupa la página
// pública en secciones (ponentes, patrocinadores, etc.). El resto de columnas
// se guarda como datosExtra (JSON) solo para mostrarse en la tabla pública.
// El overlay del nombre sobre el diseño de la plantilla queda como
// placeholder en esta primera versión — falta posicionar los campos con
// precisión sobre la imagen.
function generarCodigo(): string {
  return `CERT-${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
}

const ACENTOS: Record<string, string> = {
  á: "a",
  é: "e",
  í: "i",
  ó: "o",
  ú: "u",
  ñ: "n",
  Á: "a",
  É: "e",
  Í: "i",
  Ó: "o",
  Ú: "u",
  Ñ: "n",
};

function normalizarEncabezado(s: string): string {
  return s
    .split("")
    .map((c) => ACENTOS[c] ?? c)
    .join("")
    .trim()
    .toLowerCase();
}

const CAMPOS_CONOCIDOS = new Set([
  "nombre",
  "categoria",
  "organizacion",
  "motivo",
  "fechaemision",
  "fecha",
]);

export async function POST(req: NextRequest) {
  const admin = await requerirRol(["admin"]);
  if (!admin) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "formulario inválido" }, { status: 400 });
  }

  const titulo = form.get("titulo");
  const descripcion = form.get("descripcion");
  const plantilla = form.get("plantilla");
  const excel = form.get("excel");

  if (!titulo || typeof titulo !== "string") {
    return NextResponse.json({ error: "falta el título" }, { status: 400 });
  }
  if (!(excel instanceof File) || excel.size === 0) {
    return NextResponse.json(
      { error: "falta el archivo de datos (Excel/CSV)" },
      { status: 400 },
    );
  }

  let plantillaUrl: string | null = null;
  if (plantilla instanceof File && plantilla.size > 0) {
    const bytes = Buffer.from(await plantilla.arrayBuffer());
    const nombreArchivo = `${Date.now()}-${plantilla.name.replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
    const destino = path.join(process.cwd(), "public", "uploads", "plantillas", nombreArchivo);
    await fs.mkdir(path.dirname(destino), { recursive: true });
    await fs.writeFile(destino, bytes);
    plantillaUrl = `/uploads/plantillas/${nombreArchivo}`;
  }

  const bytesExcel = Buffer.from(await excel.arrayBuffer());
  let filas: Record<string, unknown>[];
  try {
    const libro = XLSX.read(bytesExcel, { type: "buffer" });
    const hoja = libro.Sheets[libro.SheetNames[0]];
    filas = XLSX.utils.sheet_to_json(hoja, { defval: "" });
  } catch {
    return NextResponse.json({ error: "no se pudo leer el archivo de datos" }, { status: 400 });
  }

  if (filas.length === 0) {
    return NextResponse.json({ error: "el archivo no tiene filas" }, { status: 400 });
  }

  const lote = await prisma.loteCertificados.create({
    data: {
      titulo,
      descripcion: typeof descripcion === "string" && descripcion ? descripcion : null,
      plantillaUrl,
    },
  });

  let creados = 0;
  for (const fila of filas) {
    const porNombreNormalizado: Record<string, unknown> = {};
    for (const [clave, valor] of Object.entries(fila)) {
      porNombreNormalizado[normalizarEncabezado(clave)] = valor;
    }

    const nombreTitular = String(porNombreNormalizado["nombre"] ?? "").trim();
    if (!nombreTitular) continue; // fila vacía o sin columna "nombre": se ignora

    const extra: Record<string, unknown> = {};
    for (const [clave, valor] of Object.entries(fila)) {
      if (!CAMPOS_CONOCIDOS.has(normalizarEncabezado(clave)) && String(valor).trim() !== "") {
        extra[clave] = valor;
      }
    }

    for (let intento = 0; intento < 5; intento++) {
      try {
        await prisma.certificado.create({
          data: {
            nombreTitular,
            organizacion: String(porNombreNormalizado["organizacion"] ?? "").trim() || null,
            motivo: String(porNombreNormalizado["motivo"] ?? "").trim() || null,
            categoria: String(porNombreNormalizado["categoria"] ?? "").trim() || null,
            fechaEmision:
              String(
                porNombreNormalizado["fechaemision"] ?? porNombreNormalizado["fecha"] ?? "",
              ).trim() || null,
            datosExtra: Object.keys(extra).length > 0 ? JSON.stringify(extra) : null,
            codigo: generarCodigo(),
            loteId: lote.id,
          },
        });
        creados++;
        break;
      } catch {
        // Colisión de código (muy improbable) → reintentar con uno nuevo.
      }
    }
  }

  return NextResponse.json({ data: { loteId: lote.id, creados } }, { status: 201 });
}
