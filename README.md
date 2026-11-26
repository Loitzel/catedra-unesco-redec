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
cp .env.example .env       # IMPRESCINDIBLE: .env no está en el repo (.gitignore);
                            # sin este paso, prisma migrate falla con
                            # "Environment variable not found: DATABASE_URL"
npx prisma migrate dev     # crea db/custom.db y las tablas
npx prisma db seed         # datos de ejemplo (usuarios, indicadores, 1 noticia)
npm run dev                # http://localhost:3000 (redirige a /es o /en)
```

## Cómo verificar que todo funciona

Con el servidor corriendo en `http://localhost:3000`:

1. **Navegación pública**: visita `/es` y `/en`, cambia de idioma con el
   selector del header, activa el modo bajo consumo de datos
2. **Formularios públicos**: envía el formulario de `/contacto` y la
   suscripción de newsletter en la sección "Únete" del inicio
3. **Login**: entra a `/miembros` e inicia sesión con una de las
   credenciales de prueba de abajo — el header debe mostrar tu nombre y rol
4. **Permisos por rol**:
   - con `editor@ejemplo.org` → `/miembros/panel` debe dejarte publicar
     noticias/eventos/publicaciones/glosario/retos, pero `/miembros/usuarios`
     debe mostrar "no tienes permiso"
   - con `admin@ejemplo.org` → además de lo anterior, `/miembros/usuarios`
     debe mostrar la tabla de miembros y dejarte cambiar roles, y el panel
     debe mostrar también la sección de Certificados
5. **Certificados**: tras emitir uno como admin, busca su código en
   `/certificados` — debe aparecer en el buscador público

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

## Roles y login (borrador, ver prioridades acordadas)

El campo `Usuario.rol` admite `admin | editor | miembro`. Ya hay **login real**
(`/miembros`): autenticación mínima propia con `scrypt` (sin NextAuth ni JWT)
y sesiones guardadas en la tabla `Sesion`, con cookie httpOnly (`lib/auth.ts`,
`app/api/auth/login`, `app/api/auth/logout`). Con sesión activa, el header
muestra el nombre y rol del usuario y un botón para cerrar sesión; `/miembros`
pasa de mostrar el formulario de login a mostrar el espacio de notificaciones
(hoy un placeholder, ver pendientes).

**Credenciales de prueba (solo desarrollo local, creadas por `prisma/seed.js`
— cambiar o eliminar antes de cualquier despliegue real):**

| Email | Contraseña | Rol |
|---|---|---|
| admin@ejemplo.org | admin123 | admin |
| editor@ejemplo.org | editor123 | editor |

### Permisos por rol (ya aplicados, no solo en la interfaz)

`lib/auth.ts` expone `requerirRol(roles)`, usado tanto en páginas como en
rutas de API — la autorización se verifica en el servidor, no ocultando
botones en el cliente:

| Quién | Puede |
|---|---|
| **admin** | Todo lo de editor, + emitir certificados (`POST /api/certificados` — código de verificación generado por el servidor, nunca por quien lo emite) y `/miembros/usuarios`: ver todos los miembros y cambiar su rol (`PATCH /api/usuarios/{id}`) |
| **editor** | `/miembros/panel`: publicar noticias/convocatorias, eventos, publicaciones, glosario y retos circulares (`POST /api/{noticias,eventos,publicaciones,glosario,retos}`) |
| **miembro** | Solo `/miembros` (bienvenida + notificaciones, aún placeholder) |

Probado con curl: un editor recibe `403` al intentar `PATCH /api/usuarios/{id}`
aunque conozca la URL, y `/miembros/usuarios` le muestra "no autorizado" en
vez de la tabla — la restricción no depende de que la interfaz oculte el enlace.

Lo que el login **todavía no** hace: no hay registro de nuevos usuarios desde
la interfaz (se crean por seed o Prisma Studio), ni recuperación de contraseña.

## Pendiente (bloqueado hasta que el equipo responda o decida)

- Confirmación/ajuste del mapa del sitio y los roles
- Texto oficial de identidad institucional y descripción de la Cátedra
- Datos reales del equipo, publicaciones y noticias
- Notificaciones reales de oportunidades en `/miembros` (hoy es un placeholder)
- Registro de nuevos usuarios y recuperación de contraseña
- No hay edición ni borrado desde la interfaz para ningún tipo de contenido,
  solo creación (panel cubre las 7 interfaces del kit excepto Usuarios, que
  se gestiona aparte en `/miembros/usuarios`)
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
