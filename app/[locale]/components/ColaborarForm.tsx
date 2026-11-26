"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/getDictionary";

// Nota: el campo de archivo se envía en esta versión solo como nombre de
// archivo (texto); el almacenamiento real de adjuntos queda pendiente de
// definir (ver dict.colaborar.notaArchivo y README).
export default function ColaborarForm({ dict }: { dict: Dictionary }) {
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const archivo = form.get("archivo") as File | null;
    setEstado("enviando");
    try {
      const res = await fetch("/api/colaboracion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.get("nombre"),
          email: form.get("email"),
          descripcion: form.get("descripcion"),
          archivoUrl: archivo && archivo.size > 0 ? archivo.name : null,
        }),
      });
      setEstado(res.ok ? "ok" : "error");
      if (res.ok) e.currentTarget.reset();
    } catch {
      setEstado("error");
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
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
    </form>
  );
}
