import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import LangSwitcher from "./LangSwitcher";
import DataSaverToggle from "./DataSaverToggle";
import LogoutButton from "./LogoutButton";

export default function Header({
  locale,
  dict,
  usuario,
}: {
  locale: Locale;
  dict: Dictionary;
  usuario: { nombre: string; rol: string } | null;
}) {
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
          {usuario ? (
            <>
              <Link href={`${base}/miembros`}>
                {dict.miembros.bienvenida}, {usuario.nombre}
              </Link>
              <LogoutButton etiqueta={dict.auth.salir} />
            </>
          ) : (
            <Link href={`${base}/miembros`} className="boton secundario">
              {dict.nav.miembros}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
