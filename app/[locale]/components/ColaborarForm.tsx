"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/getDictionary";

const TAMANO_MAXIMO = 5 * 1024 * 1024; // 5MB acordado con el equipo (pregunta 9)

// El adjunto se sube y se guarda localmente en el servidor (ver
// api/colaboracion/route.ts). La subida real al Google Drive de la Cátedra
// queda pendiente del enlace/carpeta que el equipo todavía no ha compartido.
export default function ColaborarForm({ dict }: { dict: Dictionary }) {
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error" | "archivoGrande">(
    "idle",
  );

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = new FormData(form);
    const archivo = datos.get("archivo") as File | null;
    if (archivo && archivo.size > TAMANO_MAXIMO) {
      setEstado("archivoGrande");
      return;
    }
    setEstado("enviando");
    try {
      const res = await fetch("/api/colaboracion", {
        method: "POST",
        body: datos,
      });
      setEstado(res.ok ? "ok" : "error");
      if (res.ok) form.reset();
    } catch {
      setEstado("error");
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <label htmlFor="colaborar-titulo">{dict.colaborar.campoTitulo}</label>
      <input id="colaborar-titulo" name="titulo" required />

      <label htmlFor="colaborar-nombre">{dict.colaborar.campoNombre}</label>
      <input id="colaborar-nombre" name="nombre" required />

      <label htmlFor="colaborar-email">{dict.colaborar.campoEmail}</label>
      <input id="colaborar-email" name="email" type="email" required />

      <label htmlFor="colaborar-descripcion">{dict.colaborar.campoDescripcion}</label>
      <textarea id="colaborar-descripcion" name="descripcion" rows={5} required />

      <label htmlFor="colaborar-archivo">{dict.colaborar.campoArchivo}</label>
      <input id="colaborar-archivo" name="archivo" type="file" />
      <small>{dict.colaborar.notaArchivo}</small>

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.colaborar.enviar}
      </button>
      {estado === "ok" && <p>{dict.colaborar.exito}</p>}
      {estado === "archivoGrande" && <p>{dict.colaborar.errorTamano}</p>}
      {estado === "error" && <p>{dict.colaborar.error}</p>}
    </form>
  );
}
