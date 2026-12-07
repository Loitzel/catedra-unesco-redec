import Link from "next/link";
import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function Certificados({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ codigo?: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const { codigo } = await searchParams;
  const dict = getDictionary(locale);

  const certificados = codigo
    ? await prisma.certificado.findMany({ where: { codigo } })
    : await prisma.certificado.findMany({ orderBy: { id: "desc" }, take: 20 });

  return (
    <section className="contenedor">
      <h1>{dict.certificados.titulo}</h1>
      <p>{dict.certificados.texto}</p>
      <p>
        <Link href={`/${locale}/certificados/lotes`} className="boton secundario">
          {dict.certificados.verLotes}
        </Link>
      </p>
      <form method="get" className="formulario" style={{ flexDirection: "row" }}>
        <input
          type="text"
          name="codigo"
          defaultValue={codigo}
          placeholder={dict.certificados.buscarPlaceholder}
        />
        <button type="submit" className="boton">
          🔍
        </button>
      </form>
      <div className="grid-tarjetas">
        {certificados.map((c) => (
          <article key={c.id} className="tarjeta">
            <h3>{c.nombreTitular}</h3>
            <p>{c.motivo}</p>
            <p>{c.organizacion}</p>
            <p>
              <code>{c.codigo}</code>
            </p>
            <p>{c.fechaEmision}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
