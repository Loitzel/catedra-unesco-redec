"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton({ etiqueta }: { etiqueta: string }) {
  const router = useRouter();

  async function salir() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <button className="boton secundario" style={{ padding: "0.3rem 0.6rem" }} onClick={salir}>
      {etiqueta}
    </button>
  );
}
