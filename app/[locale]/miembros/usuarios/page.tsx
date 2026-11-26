import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { requerirRol } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import RolSelector from "../../components/RolSelector";

export default async function GestionUsuarios({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const admin = await requerirRol(["admin"]);

  if (!admin) {
    return (
      <section className="contenedor">
        <h1>{dict.gestionUsuarios.titulo}</h1>
        <p>{dict.auth.noAutorizado}</p>
      </section>
    );
  }

  const usuarios = await prisma.usuario.findMany({ orderBy: { nombre: "asc" } });

  return (
    <section className="contenedor">
      <h1>{dict.gestionUsuarios.titulo}</h1>
      <p>{dict.gestionUsuarios.texto}</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left" }}>{dict.gestionUsuarios.columnaNombre}</th>
            <th style={{ textAlign: "left" }}>{dict.gestionUsuarios.columnaEmail}</th>
            <th style={{ textAlign: "left" }}>{dict.gestionUsuarios.columnaRol}</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>
                <RolSelector
                  usuarioId={u.id}
                  rolActual={u.rol}
                  etiquetaGuardar={dict.gestionUsuarios.guardar}
                  etiquetaActualizado={dict.gestionUsuarios.actualizado}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
