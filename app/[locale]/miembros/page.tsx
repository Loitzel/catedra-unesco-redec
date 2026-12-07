import Link from "next/link";
import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { usuarioActual } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LoginForm from "../components/LoginForm";

export default async function Miembros({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const usuario = await usuarioActual();
  const base = `/${locale}/miembros`;
  const notificaciones = usuario
    ? await prisma.noticia.findMany({
        where: { soloMiembros: true },
        orderBy: { id: "desc" },
        take: 10,
      })
    : [];

  return (
    <section className="contenedor">
      <h1>{dict.miembros.titulo}</h1>
      {usuario ? (
        <>
          <p>
            {dict.miembros.bienvenida}, {usuario.nombre} — {dict.miembros.tuRol}:{" "}
            {usuario.rol}
          </p>
          <div className="tarjeta">
            {notificaciones.length === 0 ? (
              <p>{dict.miembros.sinNotificaciones}</p>
            ) : (
              <ul>
                {notificaciones.map((n) => (
                  <li key={n.id}>
                    <Link href={`/${locale}/blog#noticia-${n.id}`}>{n.titulo}</Link>{" "}
                    {n.autor && <span>— {n.autor}</span>}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p>
            {(usuario.rol === "admin" || usuario.rol === "editor") && (
              <Link href={`${base}/panel`} className="boton secundario">
                {dict.miembros.irPanel}
              </Link>
            )}{" "}
            {usuario.rol === "admin" && (
              <Link href={`${base}/usuarios`} className="boton secundario">
                {dict.miembros.irUsuarios}
              </Link>
            )}
          </p>
        </>
      ) : (
        <>
          <p>{dict.miembros.texto}</p>
          <LoginForm dict={dict} />
        </>
      )}
    </section>
  );
}
