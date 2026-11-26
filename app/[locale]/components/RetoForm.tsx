"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function RetoForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("enviando");
    const res = await fetch("/api/retos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: form.get("titulo"),
        descripcion: form.get("descripcion"),
        mes: form.get("mes"),
        ganador: form.get("ganador"),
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
      <label htmlFor="panel-reto-titulo">{dict.panel.campoTitulo}</label>
      <input id="panel-reto-titulo" name="titulo" required />

      <label htmlFor="panel-reto-descripcion">{dict.panel.campoDescripcion}</label>
      <textarea id="panel-reto-descripcion" name="descripcion" rows={3} required />

      <label htmlFor="panel-reto-mes">{dict.panel.campoMes}</label>
      <input id="panel-reto-mes" name="mes" placeholder="2026-12" />

      <label htmlFor="panel-reto-ganador">{dict.panel.campoGanador}</label>
      <input id="panel-reto-ganador" name="ganador" />

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.panel.publicar}
      </button>
      {estado === "ok" && <p>{dict.panel.exito}</p>}
      {estado === "error" && <p>{dict.panel.error}</p>}
    </form>
  );
}
