"use client";

import { useEffect, useState } from "react";

const CLAVE = "modo-bajo-consumo";

// Botón de "modo bajo consumo de datos": oculta imágenes/video (ver clase
// .modo-bajo-consumo en globals.css). Guarda la preferencia en localStorage.
export default function DataSaverToggle({ etiqueta }: { etiqueta: string }) {
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    const guardado = window.localStorage.getItem(CLAVE) === "1";
    setActivo(guardado);
    document.documentElement.classList.toggle("modo-bajo-consumo", guardado);
  }, []);

  function alternar() {
    const nuevo = !activo;
    setActivo(nuevo);
    window.localStorage.setItem(CLAVE, nuevo ? "1" : "0");
    document.documentElement.classList.toggle("modo-bajo-consumo", nuevo);
  }

  return (
    <button
      className="boton secundario"
      style={{ padding: "0.3rem 0.6rem" }}
      onClick={alternar}
      aria-pressed={activo}
    >
      {activo ? "⚡️" : "🐢"} {etiqueta}
    </button>
  );
}
