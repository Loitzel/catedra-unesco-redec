import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";
import { usuarioActual } from "@/lib/auth";

export default async function Blog({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const usuario = await usuarioActual();
  // Las noticias "solo miembros" (notificaciones de oportunidades) quedan
  // ocultas en el blog público para quien no tiene sesión iniciada.
  const noticias = await prisma.noticia.findMany({
    where: usuario ? {} : { soloMiembros: false },
    orderBy: { id: "desc" },
  });

  return (
    <section className="contenedor">
      <h1>{dict.blog.titulo}</h1>
      <p>{dict.blog.texto}</p>
      <div className="grid-tarjetas">
        {noticias.map((n) => (
          <article key={n.id} id={`noticia-${n.id}`} className="tarjeta">
            <span>{n.tipo}</span>
            {n.soloMiembros && <span> · {dict.blog.etiquetaSoloMiembros}</span>}
            <h3>{n.titulo}</h3>
            <p>{n.contenido}</p>
            <p>
              {n.autor} · {n.fecha}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
