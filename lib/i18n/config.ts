// Config de idiomas. "fr" queda listado como pendiente (ver README) hasta
// que se traduzca el contenido; no se expone todavía en el selector del header.
export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const localesPendientes = ["fr"] as const;

// Next.js tipa params.locale como `string` (no como el union literal) en los
// tipos generados para rutas dinámicas; esta función normaliza el valor
// recibido en runtime a un Locale válido.
export function toLocale(valor: string): Locale {
  return (locales as readonly string[]).includes(valor) ? (valor as Locale) : defaultLocale;
}
