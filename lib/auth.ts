import crypto from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

// Autenticación mínima propia (sin NextAuth ni JWT) para mantener el stack
// igual de ligero que el resto del proyecto: scrypt para contraseñas + un
// token aleatorio de sesión guardado en la tabla Sesion y en una cookie
// httpOnly. Suficiente para un sitio institucional con pocos miembros;
// revisar si el equipo prefiere un proveedor de identidad antes de producción.

const COOKIE = "sesion";
const DURACION_MS = 1000 * 60 * 60 * 24 * 7; // 7 días

export function hashPassword(password: string): string {
  const sal = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, sal, 64).toString("hex");
  return `${sal}:${hash}`;
}

export function verificarPassword(password: string, almacenado: string): boolean {
  const [sal, hash] = almacenado.split(":");
  if (!sal || !hash) return false;
  const hashIntento = crypto.scryptSync(password, sal, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(hashIntento, "hex"));
}

export async function crearSesion(usuarioId: number) {
  const token = crypto.randomBytes(32).toString("hex");
  await prisma.sesion.create({
    data: { id: token, usuarioId, expiraEn: new Date(Date.now() + DURACION_MS) },
  });
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: DURACION_MS / 1000,
  });
}

export async function destruirSesion() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (token) {
    await prisma.sesion.deleteMany({ where: { id: token } }).catch(() => {});
  }
  store.delete(COOKIE);
}

export async function usuarioActual() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;

  const sesion = await prisma.sesion.findUnique({
    where: { id: token },
    include: { usuario: true },
  });
  if (!sesion || sesion.expiraEn < new Date()) return null;

  return sesion.usuario;
}

// Autorización real (no solo ocultar en la interfaz): usar en páginas Y en
// rutas de API antes de leer/escribir contenido restringido por rol.
export async function requerirRol(rolesPermitidos: string[]) {
  const usuario = await usuarioActual();
  if (!usuario || !rolesPermitidos.includes(usuario.rol)) return null;
  return usuario;
}
