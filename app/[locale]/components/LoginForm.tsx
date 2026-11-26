"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/lib/i18n/getDictionary";

export default function LoginForm({ dict }: { dict: Dictionary }) {
  const router = useRouter();
  const [error, setError] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setEnviando(true);
    setError(false);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    setEnviando(false);
    if (res.ok) {
      router.refresh();
    } else {
      setError(true);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <label htmlFor="login-email">{dict.auth.campoEmail}</label>
      <input id="login-email" name="email" type="email" required />

      <label htmlFor="login-password">{dict.auth.campoPassword}</label>
      <input id="login-password" name="password" type="password" required />

      <button type="submit" className="boton" disabled={enviando}>
        {dict.auth.entrar}
      </button>
      {error && <p>{dict.auth.error}</p>}
    </form>
  );
}
