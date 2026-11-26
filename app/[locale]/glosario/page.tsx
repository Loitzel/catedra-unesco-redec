import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function Glosario({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const items = await prisma.glosarioItem.findMany({ orderBy: { termino: "asc" } });

  return (
    <section className="contenedor">
      <h1>{dict.glosario.titulo}</h1>
      <p>{dict.glosario.texto}</p>
      <div className="grid-tarjetas">
        {items.map((item) => (
          <article key={item.id} className="tarjeta">
            <h3>{item.termino}</h3>
            <p>{item.definicion}</p>
            {item.videoUrl ? (
              <video src={item.videoUrl} controls style={{ maxWidth: "100%" }} />
            ) : (
              <div className="marcador-media">[Video de ~5 min pendiente]</div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
