import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import LangSwitcher from "./LangSwitcher";
import DataSaverToggle from "./DataSaverToggle";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const base = `/${locale}`;
  const enlaces: Array<[string, string]> = [
    [dict.nav.sobreNosotros, "sobre-nosotros"],
    [dict.nav.equipo, "equipo"],
    [dict.nav.publicaciones, "publicaciones"],
    [dict.nav.blog, "blog"],
    [dict.nav.eventos, "eventos"],
    [dict.nav.impacto, "impacto"],
    [dict.nav.certificados, "certificados"],
    [dict.nav.glosario, "glosario"],
    [dict.nav.retos, "retos"],
    [dict.nav.colaborar, "colaborar"],
    [dict.nav.contacto, "contacto"],
  ];

  return (
    <header className="sitio">
      <div className="contenedor barra">
        <Link href={base} className="marca">
          Cátedra UNESCO · REDEC
        </Link>
        <nav>
          {enlaces.map(([etiqueta, ruta]) => (
            <Link key={ruta} href={`${base}/${ruta}`}>
              {etiqueta}
            </Link>
          ))}
        </nav>
        <div className="controles">
          <DataSaverToggle etiqueta={dict.dataSaver.label} />
          <LangSwitcher locale={locale} />
        </div>
      </div>
    </header>
  );
}
