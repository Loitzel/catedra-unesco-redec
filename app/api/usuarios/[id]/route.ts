import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requerirRol } from "@/lib/auth";

const ROLES_VALIDOS = ["admin", "editor", "miembro"];

// Cambiar el rol de un usuario: solo admin (ver dict.gestionUsuarios y
// app/[locale]/miembros/usuarios).
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await requerirRol(["admin"]);
  if (!admin) {
    return NextResponse.json({ error: "no autorizado" }, { status: 403 });
  }

  const { id } = await params;
  const usuarioId = Number(id);
  if (!Number.isInteger(usuarioId)) {
    return NextResponse.json({ error: "id inválido" }, { status: 400 });
  }

  let cuerpo: { rol?: unknown };
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { rol } = cuerpo;
  if (typeof rol !== "string" || !ROLES_VALIDOS.includes(rol)) {
    return NextResponse.json({ error: "rol inválido" }, { status: 400 });
  }

  try {
    const registro = await prisma.usuario.update({
      where: { id: usuarioId },
      data: { rol },
    });
    return NextResponse.json({
      data: { id: registro.id, nombre: registro.nombre, rol: registro.rol },
    });
  } catch {
    return NextResponse.json({ error: "usuario inexistente" }, { status: 404 });
  }
}
