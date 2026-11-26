import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function Retos({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const retos = await prisma.reto.findMany({ orderBy: { id: "desc" } });

  return (
    <section className="contenedor">
      <h1>{dict.retos.titulo}</h1>
      <p>{dict.retos.texto}</p>
      <div className="grid-tarjetas">
        {retos.map((r) => (
          <article key={r.id} className="tarjeta">
            <span>{r.mes}</span>
            <h3>{r.titulo}</h3>
            <p>{r.descripcion}</p>
            {r.ganador && <p>🏆 {r.ganador}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
