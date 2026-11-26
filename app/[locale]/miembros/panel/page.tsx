import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { requerirRol } from "@/lib/auth";
import NoticiaForm from "../../components/NoticiaForm";
import EventoForm from "../../components/EventoForm";
import PublicacionForm from "../../components/PublicacionForm";

export default async function Panel({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const usuario = await requerirRol(["admin", "editor"]);

  if (!usuario) {
    return (
      <section className="contenedor">
        <h1>{dict.panel.titulo}</h1>
        <p>{dict.auth.noAutorizado}</p>
      </section>
    );
  }

  return (
    <section className="contenedor">
      <h1>{dict.panel.titulo}</h1>
      <p>{dict.panel.texto}</p>

      <h2>{dict.panel.seccionNoticias}</h2>
      <NoticiaForm dict={dict} />

      <h2>{dict.panel.seccionEventos}</h2>
      <EventoForm dict={dict} />

      <h2>{dict.panel.seccionPublicaciones}</h2>
      <PublicacionForm dict={dict} />
    </section>
  );
}
