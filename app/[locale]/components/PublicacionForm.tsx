"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function PublicacionForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("enviando");
    const res = await fetch("/api/publicaciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: form.get("titulo"),
        resumen: form.get("resumen"),
        autores: form.get("autores"),
        enlace: form.get("enlace"),
        fecha: form.get("fecha"),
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
      <label htmlFor="panel-pub-titulo">{dict.panel.campoTitulo}</label>
      <input id="panel-pub-titulo" name="titulo" required />

      <label htmlFor="panel-pub-resumen">{dict.panel.campoResumen}</label>
      <textarea id="panel-pub-resumen" name="resumen" rows={3} />

      <label htmlFor="panel-pub-autores">{dict.panel.campoAutores}</label>
      <input id="panel-pub-autores" name="autores" />

      <label htmlFor="panel-pub-enlace">{dict.panel.campoEnlace}</label>
      <input id="panel-pub-enlace" name="enlace" type="url" placeholder="https://doi.org/..." />

      <label htmlFor="panel-pub-fecha">{dict.panel.campoFecha}</label>
      <input id="panel-pub-fecha" name="fecha" placeholder="2026-12" />

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.panel.publicar}
      </button>
      {estado === "ok" && <p>{dict.panel.exito}</p>}
      {estado === "error" && <p>{dict.panel.error}</p>}
    </form>
  );
}
