import { locales, toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { usuarioActual } from "@/lib/auth";
import Header from "./components/Header";
import Footer from "./components/Footer";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const usuario = await usuarioActual();

  return (
    <>
      <Header
        locale={locale}
        dict={dict}
        usuario={usuario ? { nombre: usuario.nombre, rol: usuario.rol } : null}
      />
      <main>{children}</main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
