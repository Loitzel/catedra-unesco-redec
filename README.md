# Sitio web — Cátedra UNESCO de Economía Circular (REDEC Cuba)

Esqueleto técnico construido con **Next.js 15 (App Router) + Prisma + SQLite**,
reutilizando el mismo stack validado en el proyecto `Ecocir`. Contenido en
español/inglés basado en los requisitos recopilados el 2026-11-23 a partir de
una conversación con el Dir. Innovación Tecnológica, priorizados el 2026-11-26.

## Estado: borrador de partida, no definitivo

El mapa del sitio y los roles implementados aquí son un **punto de partida**
para que el equipo los revise — no sustituyen la tarea que ellos mismos se
asignaron ("Hacer mapa del sitio", "Definir qué roles existirán"). Ajustar
libremente páginas, modelos y textos cuando confirmen sus decisiones.

## Puesta en marcha

```bash
npm install
npx prisma migrate dev     # crea db/custom.db y las tablas
npx prisma db seed         # datos de ejemplo (usuarios, indicadores, 1 noticia)
npm run dev                # http://localhost:3000 (redirige a /es o /en)
```

## Qué incluye

- **Rutas por idioma** (`/es/...`, `/en/...`) con redirección automática según
  `Accept-Language` (`middleware.ts`). Francés queda listado como pendiente en
  `lib/i18n/config.ts` (`localesPendientes`) hasta tener traducción.
- **Selector de idioma** y **botón de modo bajo consumo de datos** (oculta
  imágenes/video, clase `.modo-bajo-consumo`) visibles en el header.
- **Mapa del sitio** (borrador): inicio, sobre-nosotros, equipo, publicaciones,
  blog, eventos, impacto, certificados, glosario, retos, colaborar, contacto,
  privacidad, miembros (ver `app/[locale]/`).
- **Modelo de datos** (`prisma/schema.prisma`) con 11 tablas: `Usuario` (con
  `rol`: admin/editor/miembro — ver más abajo), `Publicacion`, `Noticia`
  (noticias/convocatorias), `Evento`, `IndicadorImpacto`, `Certificado`,
  `GlosarioItem`, `Reto`, `PropuestaColaboracion`, `MensajeContacto`,
  `SuscripcionNewsletter`.
- **Formularios funcionales**: contacto (con selector de asunto), propuesta de
  colaboración y suscripción a newsletter — guardan en la base de datos local.
- **Página de Impacto** mostrando los indicadores cargados a mano.
- **Página de Certificados** con búsqueda por código de verificación.
- **Enlaces reales** extraídos del Linktree (`https://linktr.ee/CatedraUNESCORedec.Cuba`)
  en el footer.
- **Gobernanza ética de datos** (`/privacidad`) con texto base, pendiente de
  validación legal/institucional.

## Roles (borrador, ver prioridades acordadas)

El campo `Usuario.rol` admite `admin | editor | miembro` con los permisos
propuestos en la fase de planificación. **No hay autenticación implementada
todavía** — el login de miembros (`/miembros`) está marcado como pendiente.

## Pendiente (bloqueado hasta que el equipo responda o decida)

- Confirmación/ajuste del mapa del sitio y los roles
- Texto oficial de identidad institucional y descripción de la Cátedra
- Datos reales del equipo, publicaciones y noticias
- Autenticación real de miembros + notificaciones de oportunidades
- Almacenamiento de adjuntos de "Propuesta de colaboración" (hoy solo se
  guarda el nombre del archivo, no el archivo en sí)
- Proveedor de email para el envío real del boletín mensual
- Conexión automática a Google Sheets para `IndicadorImpacto`
- PWA offline / instalable
- Optimización GEO (estructurar contenido para IAs generativas)
- Traducción al francés
- Validación legal del texto de `/privacidad`

## Despliegue

Pensado para reutilizar el mismo kit de despliegue de `Ecocir`
(`kit-despliegue-sitio`: testing, simulación de carga, contenedor Podman) sin
cambios, ya que ambos proyectos comparten stack (Next.js + Prisma + SQLite) y
contrato de API por tabla.
