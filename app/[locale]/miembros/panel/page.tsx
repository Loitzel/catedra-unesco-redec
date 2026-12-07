import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { requerirRol } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { fechaYaPaso } from "@/lib/fechas";
import NoticiaForm from "../../components/NoticiaForm";
import EventoForm from "../../components/EventoForm";
import PublicacionForm from "../../components/PublicacionForm";
import CertificadoForm from "../../components/CertificadoForm";
import CertificadoLoteForm from "../../components/CertificadoLoteForm";
import GlosarioForm from "../../components/GlosarioForm";
import RetoForm from "../../components/RetoForm";

export default async function Panel({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const usuario = await requerirRol(["admin", "editor"]);

  if (!usuario) {
    return (
      <section className="contenedor">
        <h1>{dict.panel.titulo}</h1>
        <p>{dict.auth.noAutorizado}</p>
      </section>
    );
  }

  const ahora = new Date();
  const eventos = await prisma.evento.findMany({ orderBy: { id: "desc" } });
  const eventosVencidos = eventos.filter((e) => fechaYaPaso(e.fecha, ahora));

  return (
    <section className="contenedor">
      <h1>{dict.panel.titulo}</h1>
      <p>{dict.panel.texto}</p>

      <h2>{dict.panel.seccionIndicadoresPendientes}</h2>
      <p>{dict.panel.indicadoresPendientesTexto}</p>
      <div className="tarjeta">
        {eventosVencidos.length === 0 ? (
          <p>{dict.panel.sinIndicadoresPendientes}</p>
        ) : (
          <ul>
            {eventosVencidos.map((e) => (
              <li key={e.id}>
                {e.titulo} — {e.fecha}
              </li>
            ))}
          </ul>
        )}
      </div>

      <h2>{dict.panel.seccionNoticias}</h2>
      <NoticiaForm dict={dict} />

      <h2>{dict.panel.seccionEventos}</h2>
      <EventoForm dict={dict} />

      <h2>{dict.panel.seccionPublicaciones}</h2>
      <PublicacionForm dict={dict} />

      <h2>{dict.panel.seccionGlosario}</h2>
      <GlosarioForm dict={dict} />

      <h2>{dict.panel.seccionRetos}</h2>
      <RetoForm dict={dict} />

      {usuario.rol === "admin" && (
        <>
          <h2>{dict.panel.seccionCertificados}</h2>
          <CertificadoForm dict={dict} />

          <h2>{dict.panel.seccionCertificadosLote}</h2>
          <CertificadoLoteForm dict={dict} />
        </>
      )}
    </section>
  );
}
