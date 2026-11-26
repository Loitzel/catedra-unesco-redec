"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function NewsletterForm({ dict }: { dict: Dictionary }) {
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setEstado("enviando");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setEstado(res.ok ? "ok" : "error");
    } catch {
      setEstado("error");
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} id="newsletter">
      <label htmlFor="newsletter-email">{dict.newsletter.campoEmail}</label>
      <input id="newsletter-email" name="email" type="email" required />
      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.newsletter.suscribir}
      </button>
      {estado === "ok" && <p>{dict.newsletter.exito}</p>}
      {estado === "error" && <p>{dict.newsletter.error}</p>}
    </form>
  );
}
