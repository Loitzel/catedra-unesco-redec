import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import ColaborarForm from "../components/ColaborarForm";

export default async function Colaborar({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  return (
    <section className="contenedor">
      <h1>{dict.colaborar.titulo}</h1>
      <p>{dict.colaborar.texto}</p>
      <ColaborarForm dict={dict} />
    </section>
  );
}
