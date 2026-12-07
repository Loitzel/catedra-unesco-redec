"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function NoticiaForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("enviando");
    const res = await fetch("/api/noticias", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: form.get("titulo"),
        tipo: form.get("tipo"),
        contenido: form.get("contenido"),
        fecha: form.get("fecha"),
        soloMiembros: form.get("soloMiembros") === "on",
      }),
    });
    if (res.ok) {
      setEstado("ok");
      e.currentTarget.reset();
      router.refresh();
    } else {
      setEstado("error");
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <label htmlFor="panel-titulo">{dict.panel.campoTitulo}</label>
      <input id="panel-titulo" name="titulo" required />

      <label htmlFor="panel-tipo">{dict.panel.campoTipo}</label>
      <select id="panel-tipo" name="tipo" defaultValue="noticia">
        <option value="noticia">{dict.panel.opcionNoticia}</option>
        <option value="convocatoria">{dict.panel.opcionConvocatoria}</option>
      </select>

      <label htmlFor="panel-contenido">{dict.panel.campoContenido}</label>
      <textarea id="panel-contenido" name="contenido" rows={5} required />

      <label htmlFor="panel-fecha">{dict.panel.campoFecha}</label>
      <input id="panel-fecha" name="fecha" placeholder="2026-11" />

      <label htmlFor="panel-solo-miembros" style={{ flexDirection: "row", display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <input type="checkbox" id="panel-solo-miembros" name="soloMiembros" />
        {dict.panel.campoSoloMiembros}
      </label>

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.panel.publicar}
      </button>
      {estado === "ok" && <p>{dict.panel.exito}</p>}
      {estado === "error" && <p>{dict.panel.error}</p>}
    </form>
  );
}
