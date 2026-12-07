// Integración con MailerLite para el boletín mensual (acordado con el
// equipo el 2026-12-02, pregunta 10 — plan gratuito, posiblemente combinado
// con SMTP institucional más adelante). Sin MAILERLITE_API_KEY configurada,
// esto es un no-op: la suscripción local en SuscripcionNewsletter (ver
// api/newsletter/route.ts) sigue siendo la fuente de verdad hasta que se
// tenga la cuenta y la clave reales.
let avisoFaltaApiKeyMostrado = false;

export async function sincronizarSuscriptor(email: string): Promise<void> {
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!apiKey) {
    if (!avisoFaltaApiKeyMostrado) {
      console.warn(
        "[mailerlite] MAILERLITE_API_KEY no configurada: la suscripción solo queda guardada localmente.",
      );
      avisoFaltaApiKeyMostrado = true;
    }
    return;
  }

  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      console.error(`[mailerlite] fallo al sincronizar ${email}: HTTP ${res.status}`);
    }
  } catch (error) {
    console.error(`[mailerlite] error de red al sincronizar ${email}:`, error);
  }
}
