"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function CertificadoForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [estado, setEstado] = useState<"idle" | "enviando" | "error">("idle");
  const [codigo, setCodigo] = useState<string | null>(null);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEstado("enviando");
    setCodigo(null);
    const res = await fetch("/api/certificados", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombreTitular: form.get("nombreTitular"),
        organizacion: form.get("organizacion"),
        motivo: form.get("motivo"),
        fechaEmision: form.get("fechaEmision"),
      }),
    });
    if (res.ok) {
      const { data } = await res.json();
      setCodigo(data.codigo);
      setEstado("idle");
      e.currentTarget.reset();
      router.refresh();
    } else {
      setEstado("error");
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <label htmlFor="panel-cert-nombre">{dict.panel.campoNombreTitular}</label>
      <input id="panel-cert-nombre" name="nombreTitular" required />

      <label htmlFor="panel-cert-org">{dict.panel.campoOrganizacion}</label>
      <input id="panel-cert-org" name="organizacion" />

      <label htmlFor="panel-cert-motivo">{dict.panel.campoMotivo}</label>
      <select id="panel-cert-motivo" name="motivo" defaultValue="ponente">
        <option value="ponente">{dict.panel.opcionPonente}</option>
        <option value="patrocinador">{dict.panel.opcionPatrocinador}</option>
        <option value="ganador_concurso">{dict.panel.opcionGanador}</option>
        <option value="otro">{dict.panel.opcionOtroMotivo}</option>
      </select>

      <label htmlFor="panel-cert-fecha">{dict.panel.campoFechaEmision}</label>
      <input id="panel-cert-fecha" name="fechaEmision" placeholder="2026-12" />

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {dict.panel.publicar}
      </button>
      {codigo && (
        <p>
          {dict.panel.codigoGenerado}: <code>{codigo}</code>
        </p>
      )}
      {estado === "error" && <p>{dict.panel.error}</p>}
    </form>
  );
}
