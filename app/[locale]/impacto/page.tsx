import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { prisma } from "@/lib/prisma";

// Suma el valor más reciente por tipo de indicador. La conexión automática
// a Google Sheets queda pendiente (ver README); por ahora los valores se
// cargan a mano en la tabla IndicadorImpacto.
export default async function Impacto({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const indicadores = await prisma.indicadorImpacto.findMany({
    orderBy: { id: "desc" },
  });

  const etiquetas: Record<string, string> = {
    publicaciones: dict.impacto.publicaciones,
    alumnos_formados: dict.impacto.alumnosFormados,
    residuos_evitados_ton: dict.impacto.residuosEvitados,
    proyectos_ejecutados: dict.impacto.proyectosEjecutados,
  };

  const porTipo = new Map<string, number>();
  for (const i of indicadores) {
    if (!porTipo.has(i.tipo)) porTipo.set(i.tipo, i.valor);
  }

  return (
    <section className="contenedor">
      <h1>{dict.impacto.titulo}</h1>
      <p>{dict.impacto.texto}</p>
      <div className="indicadores">
        {Object.entries(etiquetas).map(([tipo, etiqueta]) => (
          <div key={tipo}>
            <div className="indicador-valor">{porTipo.get(tipo) ?? 0}</div>
            <div>{etiqueta}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
