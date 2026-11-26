import Link from "next/link";
import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";
import NewsletterForm from "./components/NewsletterForm";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const base = `/${locale}`;

  const [noticias, eventos] = await Promise.all([
    prisma.noticia.findMany({ orderBy: { id: "desc" }, take: 3 }),
    prisma.evento.findMany({ orderBy: { id: "desc" }, take: 3 }),
  ]);

  return (
    <>
      <section className="contenedor">
        <h1>{dict.home.heroTitulo}</h1>
        <p>{dict.home.heroSubtitulo}</p>
        <div className="marcador-media">[Imagen/video de portada]</div>
        <p>
          <Link href={`${base}/sobre-nosotros`} className="boton">
            {dict.home.heroCtaPrincipal}
          </Link>{" "}
          <a href="#newsletter" className="boton secundario">
            {dict.home.heroCtaSecundario}
          </a>
        </p>
      </section>

      <section className="contenedor">
        <h2>{dict.home.queEsTitulo}</h2>
        <p>{dict.home.queEsTexto}</p>
      </section>

      <section className="contenedor">
        <h2>{dict.home.impactoTitulo}</h2>
        <p>
          <Link href={`${base}/impacto`}>{dict.impacto.titulo} →</Link>
        </p>
      </section>

      <section className="contenedor">
        <h2>{dict.home.noticiasTitulo}</h2>
        <div className="grid-tarjetas">
          {noticias.length === 0 && <p>{dict.blog.texto}</p>}
          {noticias.map((n) => (
            <article key={n.id} className="tarjeta">
              <h3>{n.titulo}</h3>
              <p>{n.fecha}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contenedor">
        <h2>{dict.home.eventosTitulo}</h2>
        <div className="grid-tarjetas">
          {eventos.length === 0 && <p>{dict.eventos.texto}</p>}
          {eventos.map((e) => (
            <article key={e.id} className="tarjeta">
              <h3>{e.titulo}</h3>
              <p>{e.lugar}</p>
              <p>{e.fecha}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contenedor">
        <h2>{dict.home.uneteTitulo}</h2>
        <p>{dict.home.uneteTexto}</p>
        <p>
          <Link href={`${base}/colaborar`} className="boton">
            {dict.colaborar.titulo}
          </Link>
        </p>
        <h3>{dict.newsletter.titulo}</h3>
        <p>{dict.newsletter.texto}</p>
        <NewsletterForm dict={dict} />
      </section>
    </>
  );
}
