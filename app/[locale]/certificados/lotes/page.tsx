import Link from "next/link";
import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function LotesCertificados({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const lotes = await prisma.loteCertificados.findMany({
    orderBy: { id: "desc" },
    include: { _count: { select: { certificados: true } } },
  });

  return (
    <section className="contenedor">
      <h1>{dict.certificados.lotesTitulo}</h1>
      <p>{dict.certificados.lotesTexto}</p>
      {lotes.length === 0 ? (
        <p>{dict.certificados.sinLotes}</p>
      ) : (
        <div className="grid-tarjetas">
          {lotes.map((lote) => (
            <article key={lote.id} className="tarjeta">
              <h3>{lote.titulo}</h3>
              {lote.descripcion && <p>{lote.descripcion}</p>}
              <p>{lote._count.certificados}</p>
              <Link href={`/${locale}/certificados/lotes/${lote.id}`} className="boton secundario">
                {dict.certificados.verLotes}
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
