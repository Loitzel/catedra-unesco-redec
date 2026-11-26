// Datos de ejemplo mínimos para poder navegar el sitio en desarrollo.
// Reemplazar por contenido real cuando el equipo lo confirme.
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.usuario.createMany({
    data: [
      { nombre: "Admin de ejemplo", email: "admin@ejemplo.org", rol: "admin" },
      { nombre: "Editor de ejemplo", email: "editor@ejemplo.org", rol: "editor" },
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
