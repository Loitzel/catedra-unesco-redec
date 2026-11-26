import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { requerirRol } from "@/lib/auth";
import NoticiaForm from "../../components/NoticiaForm";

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
      <NoticiaForm dict={dict} />
    </section>
  );
}
