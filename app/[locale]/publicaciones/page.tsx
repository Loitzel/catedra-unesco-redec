import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function Publicaciones({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const publicaciones = await prisma.publicacion.findMany({ orderBy: { id: "desc" } });

  return (
    <section className="contenedor">
      <h1>{dict.publicaciones.titulo}</h1>
      <p>{dict.publicaciones.texto}</p>
      <div className="grid-tarjetas">
        {publicaciones.map((p) => (
          <article key={p.id} className="tarjeta">
            <h3>{p.titulo}</h3>
            <p>{p.autores}</p>
            <p>{p.fecha}</p>
            {p.enlace && (
              <a href={p.enlace} target="_blank" rel="noopener noreferrer">
                {p.enlace}
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
