import type { Locale } from "./config";
import es from "./dictionaries/es.json";
import en from "./dictionaries/en.json";

const dictionaries = { es, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.es;
}

export type Dictionary = typeof es;
