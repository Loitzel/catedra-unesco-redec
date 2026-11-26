import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function Privacidad({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const d = dict.privacidad;
  return (
    <section className="contenedor">
      <h1>{d.titulo}</h1>
      <p>{d.intro}</p>

      <h2>{d.queDatos}</h2>
      <p>{d.queDatosTexto}</p>

      <h2>{d.paraQue}</h2>
      <p>{d.paraQueTexto}</p>

      <h2>{d.conQuien}</h2>
      <p>{d.conQuienTexto}</p>

      <h2>{d.proteccion}</h2>
      <p>{d.proteccionTexto}</p>

      <h2>{d.derechos}</h2>
      <p>{d.derechosTexto}</p>
    </section>
  );
}
