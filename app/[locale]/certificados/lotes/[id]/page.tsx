import Link from "next/link";
import { notFound } from "next/navigation";
import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function LoteCertificadosDetalle({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale: localeParam, id } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);

  const lote = await prisma.loteCertificados.findUnique({
    where: { id: Number(id) },
    include: { certificados: { orderBy: { nombreTitular: "asc" } } },
  });

  if (!lote) notFound();

  const grupos = new Map<string, typeof lote.certificados>();
  for (const cert of lote.certificados) {
    const categoria = cert.categoria?.trim() || dict.certificados.categoriaSinAsignar;
    if (!grupos.has(categoria)) grupos.set(categoria, []);
    grupos.get(categoria)!.push(cert);
  }

  // Columnas extra (datosExtra) detectadas entre todos los certificados del
  // lote, para que la tabla pública las muestre además del nombre.
  const columnasExtra = new Set<string>();
  for (const cert of lote.certificados) {
    if (cert.datosExtra) {
      try {
        Object.keys(JSON.parse(cert.datosExtra)).forEach((k) => columnasExtra.add(k));
      } catch {
        // dato corrupto o no-JSON: se ignora silenciosamente en la tabla
      }
    }
  }

  return (
    <section className="contenedor">
      <p>
        <Link href={`/${locale}/certificados/lotes`}>&larr; {dict.certificados.lotesTitulo}</Link>
      </p>
      <h1>{lote.titulo}</h1>
      {lote.descripcion && <p>{lote.descripcion}</p>}
      {lote.plantillaUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={lote.plantillaUrl}
          alt={lote.titulo}
          style={{ maxWidth: "320px", width: "100%" }}
        />
      )}

      {[...grupos.entries()].map(([categoria, certificados]) => (
        <div key={categoria}>
          <h2>{categoria}</h2>
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>{dict.certificados.columnaNombre}</th>
                  {[...columnasExtra].map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {certificados.map((cert) => {
                  let extra: Record<string, unknown> = {};
                  if (cert.datosExtra) {
                    try {
                      extra = JSON.parse(cert.datosExtra);
                    } catch {
                      extra = {};
                    }
                  }
                  return (
                    <tr key={cert.id}>
                      <td>
                        <Link href={`/${locale}/certificados?codigo=${cert.codigo}`}>
                          {cert.nombreTitular}
                        </Link>
                      </td>
                      {[...columnasExtra].map((col) => (
                        <td key={col}>{extra[col] != null ? String(extra[col]) : ""}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  );
}
