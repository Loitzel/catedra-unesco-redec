import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import ContactoForm from "../components/ContactoForm";

export default async function Contacto({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  return (
    <section className="contenedor">
      <h1>{dict.contacto.titulo}</h1>
      <p>{dict.contacto.texto}</p>
      <ContactoForm dict={dict} />
    </section>
  );
}
