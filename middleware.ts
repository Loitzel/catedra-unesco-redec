import { NextRequest, NextResponse } from "next/server";
import { locales, defaultLocale } from "@/lib/i18n/config";

// Redirige "/" y rutas sin prefijo de idioma a /es o /en según el
// encabezado Accept-Language del navegador (por defecto, español).
function localePreferido(req: NextRequest): string {
  const aceptaIdioma = req.headers.get("accept-language") ?? "";
  const preferidoEn = aceptaIdioma.toLowerCase().startsWith("en");
  return preferidoEn ? "en" : defaultLocale;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const tienePrefijo = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (tienePrefijo) return NextResponse.next();

  const locale = localePreferido(req);
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|uploads|favicon.ico|robots.txt).*)"],
};
