"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RolSelector({
  usuarioId,
  rolActual,
  etiquetaGuardar,
  etiquetaActualizado,
}: {
  usuarioId: number;
  rolActual: string;
  etiquetaGuardar: string;
  etiquetaActualizado: string;
}) {
  const router = useRouter();
  const [rol, setRol] = useState(rolActual);
  const [mensaje, setMensaje] = useState<string | null>(null);

  async function guardar() {
    setMensaje(null);
    const res = await fetch(`/api/usuarios/${usuarioId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rol }),
    });
    if (res.ok) {
      setMensaje(etiquetaActualizado);
      router.refresh();
    }
  }

  return (
    <span style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
      <select value={rol} onChange={(e) => setRol(e.target.value)}>
        <option value="admin">admin</option>
        <option value="editor">editor</option>
        <option value="miembro">miembro</option>
      </select>
      <button type="button" className="boton secundario" onClick={guardar}>
        {etiquetaGuardar}
      </button>
      {mensaje && <small>{mensaje}</small>}
    </span>
  );
}
