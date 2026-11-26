import { toLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { usuarioActual } from "@/lib/auth";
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
            <p>{dict.miembros.sinNotificaciones}</p>
          </div>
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
