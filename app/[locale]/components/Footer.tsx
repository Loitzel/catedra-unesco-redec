import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";

// Enlaces reales extraídos de https://linktr.ee/CatedraUNESCORedec.Cuba
// (2026-11-26). Completar/ajustar cuando el equipo envíe el resto.
const ENLACES_EXTERNOS: Array<[string, string]> = [
  ["Facebook", "https://www.facebook.com/profile.php?id=61588924217124"],
  [
    "Inauguración de la Cátedra (Facebook UNESCO Habana)",
    "https://www.facebook.com/UNESCOHabana/posts/1205089825121519",
  ],
  [
    "Información básica REDEC-UNESCO (Drive)",
    "https://drive.google.com/drive/folders/1OCdE3A7zqSA-9rLVuCl3iHflGTJnDQvh",
  ],
  ["Linktree", "https://linktr.ee/CatedraUNESCORedec.Cuba"],
];

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="sitio">
      <div className="contenedor">
        <p>{dict.footer.institucion}</p>
        <p>
          <Link href={`/${locale}/privacidad`}>{dict.privacidad.titulo}</Link>
        </p>
        <p>
          <strong>{dict.footer.enlaces}:</strong>{" "}
          {ENLACES_EXTERNOS.map(([etiqueta, url], i) => (
            <span key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {etiqueta}
              </a>
              {i < ENLACES_EXTERNOS.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
