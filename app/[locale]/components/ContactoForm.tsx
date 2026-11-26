"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function ContactoForm({ dict }: { dict: Dictionary }) {
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("enviando");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: form.get("nombre"),
          email: form.get("email"),
          asunto: form.get("asunto"),
          mensaje: form.get("mensaje"),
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
      <label htmlFor="contacto-nombre">{dict.contacto.campoNombre}</label>
      <input id="contacto-nombre" name="nombre" required />

      <label htmlFor="contacto-email">{dict.contacto.campoEmail}</label>
      <input id="contacto-email" name="email" type="email" required />

      <label htmlFor="contacto-asunto">{dict.contacto.campoAsunto}</label>
      <select id="contacto-asunto" name="asunto" defaultValue="general">
        <option value="general">{dict.contacto.opcionGeneral}</option>
        <option value="colaboracion">{dict.contacto.opcionColaboracion}</option>
        <option value="prensa">{dict.contacto.opcionPrensa}</option>
        <option value="otro">{dict.contacto.opcionOtro}</option>
      </select>

      <label htmlFor="contacto-mensaje">{dict.contacto.campoMensaje}</label>
      <textarea id="contacto-mensaje" name="mensaje" rows={5} required />

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.contacto.enviar}
      </button>
      {estado === "ok" && <p>{dict.contacto.exito}</p>}
      {estado === "error" && <p>{dict.contacto.error}</p>}
    </form>
  );
}
