import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";

export default async function SobreNosotros({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  return (
    <section className="contenedor">
      <h1>{dict.sobreNosotros.titulo}</h1>
      <p>{dict.sobreNosotros.texto}</p>
    </section>
  );
}
