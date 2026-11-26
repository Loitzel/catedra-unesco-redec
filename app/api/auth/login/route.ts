import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verificarPassword, crearSesion } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let cuerpo: { email?: unknown; password?: unknown };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { email, password } = cuerpo;
  if (!email || !password) {
    return NextResponse.json({ error: "faltan campos" }, { status: 400 });
  }

  const usuario = await prisma.usuario.findUnique({ where: { email: String(email) } });
  if (!usuario?.passwordHash || !verificarPassword(String(password), usuario.passwordHash)) {
    return NextResponse.json({ error: "credenciales inválidas" }, { status: 401 });
  }

  await crearSesion(usuario.id);
  return NextResponse.json({
    data: { nombre: usuario.nombre, rol: usuario.rol },
  });
}
