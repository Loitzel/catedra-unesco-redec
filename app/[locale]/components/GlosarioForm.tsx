"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function GlosarioForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("enviando");
    const res = await fetch("/api/glosario", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        termino: form.get("termino"),
        definicion: form.get("definicion"),
        videoUrl: form.get("videoUrl"),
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
      <label htmlFor="panel-glos-termino">{dict.panel.campoTermino}</label>
      <input id="panel-glos-termino" name="termino" required />

      <label htmlFor="panel-glos-definicion">{dict.panel.campoDefinicion}</label>
      <textarea id="panel-glos-definicion" name="definicion" rows={3} required />

      <label htmlFor="panel-glos-video">{dict.panel.campoVideoUrl}</label>
      <input id="panel-glos-video" name="videoUrl" type="url" />

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.panel.publicar}
      </button>
      {estado === "ok" && <p>{dict.panel.exito}</p>}
      {estado === "error" && <p>{dict.panel.error}</p>}
    </form>
  );
}
