"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function EventoForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("enviando");
    const res = await fetch("/api/eventos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: form.get("titulo"),
        descripcion: form.get("descripcion"),
        lugar: form.get("lugar"),
        fecha: form.get("fecha"),
        cupos: form.get("cupos"),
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
      <label htmlFor="panel-evento-titulo">{dict.panel.campoTitulo}</label>
      <input id="panel-evento-titulo" name="titulo" required />

      <label htmlFor="panel-evento-descripcion">{dict.panel.campoDescripcion}</label>
      <textarea id="panel-evento-descripcion" name="descripcion" rows={3} />

      <label htmlFor="panel-evento-lugar">{dict.panel.campoLugar}</label>
      <input id="panel-evento-lugar" name="lugar" />

      <label htmlFor="panel-evento-fecha">{dict.panel.campoFecha}</label>
      <input id="panel-evento-fecha" name="fecha" placeholder="2026-12" />

      <label htmlFor="panel-evento-cupos">{dict.panel.campoCupos}</label>
      <input id="panel-evento-cupos" name="cupos" type="number" min={0} />

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.panel.publicar}
      </button>
      {estado === "ok" && <p>{dict.panel.exito}</p>}
      {estado === "error" && <p>{dict.panel.error}</p>}
    </form>
  );
}
