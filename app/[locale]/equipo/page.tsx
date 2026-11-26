import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

export default async function Equipo({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const miembros = await prisma.usuario.findMany({ orderBy: { grupo: "asc" } });

  const porGrupo = miembros.reduce<Record<string, typeof miembros>>((acc, m) => {
    const grupo = m.grupo ?? "Sin grupo asignado";
    (acc[grupo] ??= []).push(m);
    return acc;
  }, {});

  return (
    <section className="contenedor">
      <h1>{dict.equipo.titulo}</h1>
      <p>{dict.equipo.texto}</p>
      {Object.entries(porGrupo).map(([grupo, lista]) => (
        <div key={grupo}>
          <h2>{grupo}</h2>
          <div className="grid-tarjetas">
            {lista.map((m) => (
              <article key={m.id} className="tarjeta">
                <h3>{m.nombre}</h3>
                <p>{m.rol}</p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
