// Datos de ejemplo mínimos para poder navegar el sitio en desarrollo.
// Reemplazar por contenido real cuando el equipo lo confirme.
const crypto = require("node:crypto");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Mismo formato "sal:hash" que verificarPassword() en lib/auth.ts.
function hashPassword(password) {
  const sal = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, sal, 64).toString("hex");
  return `${sal}:${hash}`;
}

// Mismo formato que generarCodigo() en app/api/certificados/route.ts y
// app/api/certificados/lote/route.ts.
function generarCodigo() {
  return `CERT-${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
}

// Contraseñas de prueba SOLO para desarrollo local — cambiar/eliminar antes
// de cualquier despliegue real (ver README, sección "Pendiente").
async function main() {
  await prisma.usuario.createMany({
    data: [
      {
        nombre: "Admin de ejemplo",
        email: "admin@ejemplo.org",
        rol: "admin",
        passwordHash: hashPassword("admin123"),
      },
      {
        nombre: "Editor de ejemplo",
        email: "editor@ejemplo.org",
        rol: "editor",
        passwordHash: hashPassword("editor123"),
      },
    ],
  });

  await prisma.indicadorImpacto.createMany({
    data: [
      { tipo: "publicaciones", valor: 0, periodo: "2026" },
      { tipo: "alumnos_formados", valor: 0, periodo: "2026" },
      { tipo: "residuos_evitados_ton", valor: 0, periodo: "2026" },
      { tipo: "proyectos_ejecutados", valor: 0, periodo: "2026" },
    ],
  });

  await prisma.noticia.create({
    data: {
      titulo: "Inauguración de la Cátedra UNESCO de Economía Circular",
      contenido:
        "Texto de ejemplo: sustituir por la reseña oficial de la inauguración.",
      tipo: "noticia",
      autor: "REDEC Cuba",
      fecha: "2025-09",
    },
  });

  // Ejemplo de notificación de oportunidad (pregunta 7, acordado 2026-12-02):
  // oculta en /blog sin sesión, visible en /miembros con sesión iniciada.
  await prisma.noticia.create({
    data: {
      titulo: "Convocatoria interna: selección de ponentes (ejemplo)",
      contenido:
        "Texto de ejemplo de una convocatoria visible solo para miembros con sesión iniciada.",
      tipo: "convocatoria",
      autor: "REDEC Cuba",
      fecha: "2026-12",
      soloMiembros: true,
    },
  });

  // Evento ya vencido, para que el panel muestre de entrada el aviso de
  // "Indicadores pendientes de actualizar" (pregunta 11, acordado 2026-12-02).
  await prisma.evento.create({
    data: {
      titulo: "Taller de Economía Circular (ejemplo, fecha vencida)",
      descripcion: "Evento de ejemplo con fecha pasada para probar el aviso del panel.",
      fecha: "2026-10",
    },
  });

  // Lote de certificados de ejemplo (pregunta 8, acordado 2026-12-02):
  // demuestra la página pública agrupada por categoría en /certificados/lotes.
  await prisma.loteCertificados.create({
    data: {
      titulo: "I Jornada Científica REDEC 2026 (ejemplo)",
      descripcion: "Lote de certificados de ejemplo para mostrar la agrupación por categoría.",
      certificados: {
        create: [
          {
            nombreTitular: "Ana Pérez",
            categoria: "Ponentes",
            motivo: "ponente",
            fechaEmision: "2026-12",
            codigo: generarCodigo(),
            datosExtra: JSON.stringify({ institucion: "Universidad de La Habana" }),
          },
          {
            nombreTitular: "Carlos Gómez",
            categoria: "Ponentes",
            motivo: "ponente",
            fechaEmision: "2026-12",
            codigo: generarCodigo(),
            datosExtra: JSON.stringify({ institucion: "CETED" }),
          },
          {
            nombreTitular: "Empresa Ejemplo S.A.",
            categoria: "Patrocinadores",
            organizacion: "Empresa Ejemplo S.A.",
            motivo: "patrocinador",
            fechaEmision: "2026-12",
            codigo: generarCodigo(),
          },
          {
            nombreTitular: "Marta Díaz",
            categoria: "Ganadores",
            motivo: "ganador_concurso",
            fechaEmision: "2026-12",
            codigo: generarCodigo(),
          },
        ],
      },
    },
  });

  console.log("Datos de ejemplo creados.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
