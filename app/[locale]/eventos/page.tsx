import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function Eventos({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const eventos = await prisma.evento.findMany({ orderBy: { id: "desc" } });

  return (
    <section className="contenedor">
      <h1>{dict.eventos.titulo}</h1>
      <p>{dict.eventos.texto}</p>
      <div className="grid-tarjetas">
        {eventos.map((e) => (
          <article key={e.id} className="tarjeta">
            <h3>{e.titulo}</h3>
            <p>{e.descripcion}</p>
            <p>{e.lugar}</p>
            <p>{e.fecha}</p>
            {e.cupos != null && <p>Cupos: {e.cupos}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
