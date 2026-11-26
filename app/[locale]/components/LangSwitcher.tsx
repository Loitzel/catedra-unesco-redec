"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { locales } from "@/lib/i18n/config";

// Selector de idioma visible en el header (requisito explícito del equipo).
// Francés queda pendiente: se agregará a `locales` cuando haya traducción.
export default function LangSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  function cambiarA(nuevoLocale: Locale) {
    const resto = pathname.replace(`/${locale}`, "") || "/";
    router.push(`/${nuevoLocale}${resto}`);
  }

  return (
    <div aria-label="Selector de idioma">
      {locales.map((l) => (
        <button
          key={l}
          className="boton secundario"
          style={{
            marginRight: "0.3rem",
            fontWeight: l === locale ? 700 : 400,
            padding: "0.3rem 0.6rem",
          }}
          onClick={() => cambiarA(l)}
          aria-current={l === locale}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
