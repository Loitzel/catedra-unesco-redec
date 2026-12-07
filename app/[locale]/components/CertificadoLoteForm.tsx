"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function CertificadoLoteForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const [estado, setEstado] = useState<"idle" | "enviando" | "error">("idle");
  const [loteId, setLoteId] = useState<number | null>(null);
  const [creados, setCreados] = useState<number | null>(null);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setEstado("enviando");
    setLoteId(null);
    setCreados(null);
    const res = await fetch("/api/certificados/lote", {
      method: "POST",
      body: new FormData(form),
    });
    if (res.ok) {
      const { data } = await res.json();
      setLoteId(data.loteId);
      setCreados(data.creados);
      setEstado("idle");
      form.reset();
      router.refresh();
    } else {
      setEstado("error");
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <p>{dict.panel.loteTexto}</p>

      <label htmlFor="panel-lote-titulo">{dict.panel.campoTituloLote}</label>
      <input id="panel-lote-titulo" name="titulo" required />

      <label htmlFor="panel-lote-descripcion">{dict.panel.campoDescripcionLote}</label>
      <textarea id="panel-lote-descripcion" name="descripcion" rows={3} />

      <label htmlFor="panel-lote-plantilla">{dict.panel.campoPlantilla}</label>
      <input id="panel-lote-plantilla" name="plantilla" type="file" accept="image/*" />

      <label htmlFor="panel-lote-excel">{dict.panel.campoExcel}</label>
      <input
        id="panel-lote-excel"
        name="excel"
        type="file"
        accept=".xlsx,.xls,.csv"
        required
      />

      <button type="submit" className="boton" disabled={estado === "enviando"}>
        {estado === "enviando" ? dict.panel.procesando : dict.panel.procesar}
      </button>

      {creados !== null && (
        <p>
          {dict.panel.loteExito.replace("{creados}", String(creados))}
          {loteId !== null && (
            <>
              {" — "}
              <a href={`/${params.locale}/certificados/lotes/${loteId}`} target="_blank">
                {dict.panel.verLote}
              </a>
            </>
          )}
        </p>
      )}
      {estado === "error" && <p>{dict.panel.error}</p>}
    </form>
  );
}
