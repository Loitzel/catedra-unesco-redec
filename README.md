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
                            # MAILERLITE_API_KEY es opcional (ver sección Newsletter)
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
6. **Notificaciones de oportunidades**: como editor/admin, publica una
   noticia marcando "solo para miembros" — debe desaparecer de `/blog` sin
   sesión y aparecer en `/miembros` con sesión iniciada
7. **Certificados en lote**: como admin, en el panel sube un Excel/CSV con
   columnas `nombre` y `categoria` (y una plantilla de imagen, opcional) —
   debe generar una página en `/certificados/lotes/{id}` agrupada por
   categoría, con cada nombre enlazando a su certificado verificable
8. **Colaboración con adjunto**: envía el formulario de `/colaborar` con un
   archivo — debe guardarse en `public/uploads/colaboraciones/` y quedar
   accesible en la URL que devuelve la API
9. **Aviso de indicadores**: publica un evento con una fecha ya pasada —
   debe aparecer en `/miembros/panel`, sección "Indicadores pendientes de
   actualizar"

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
  colaboración (con adjunto real, ≤5MB, guardado en `public/uploads/`) y
  suscripción a newsletter — guardan en la base de datos local.
- **Notificaciones de oportunidades**: noticias/convocatorias marcables como
  "solo para miembros" (`Noticia.soloMiembros`), ocultas en `/blog` sin
  sesión y visibles en `/miembros` con enlace directo a la publicación.
- **Certificados en lote**: el admin sube una plantilla + un Excel/CSV
  (`POST /api/certificados/lote`, parseado con `xlsx`) y el sistema genera un
  `Certificado` por fila, agrupados por `categoria` en una página pública
  (`/certificados/lotes/{id}`) con tablas por sección y enlace a cada
  certificado verificable individual.
- **Página de Impacto** mostrando los indicadores cargados a mano, con aviso
  en `/miembros/panel` de qué eventos ya vencidos faltan por reflejar ahí.
- **Página de Certificados** con búsqueda por código de verificación.
- **Newsletter con MailerLite opcional** (`lib/mailerlite.ts`): si se define
  `MAILERLITE_API_KEY`, cada suscripción se sincroniza también ahí; sin la
  clave, queda como no-op y la base local sigue siendo la fuente de verdad.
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
pasa de mostrar el formulario de login a mostrar las notificaciones reales de
oportunidades (noticias marcadas "solo para miembros", ver más abajo).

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
| **admin** | Todo lo de editor, + emitir certificados individuales (`POST /api/certificados`) y en lote (`POST /api/certificados/lote`) — código de verificación generado por el servidor, nunca por quien lo emite — y `/miembros/usuarios`: ver todos los miembros y cambiar su rol (`PATCH /api/usuarios/{id}`) |
| **editor** | `/miembros/panel`: publicar noticias/convocatorias, eventos, publicaciones, glosario y retos circulares (`POST /api/{noticias,eventos,publicaciones,glosario,retos}`) |
| **miembro** | Solo `/miembros` (bienvenida + notificaciones reales de oportunidades, noticias marcadas "solo miembros") |

Probado con curl: un editor recibe `403` al intentar `PATCH /api/usuarios/{id}`
aunque conozca la URL, y `/miembros/usuarios` le muestra "no autorizado" en
vez de la tabla — la restricción no depende de que la interfaz oculte el enlace.

Lo que el login **todavía no** hace: no hay registro de nuevos usuarios desde
la interfaz (se crean por seed o Prisma Studio), ni recuperación de contraseña.

## Pendiente (bloqueado hasta que el equipo responda o decida)

- Confirmación/ajuste del mapa del sitio y los roles
- Texto oficial de identidad institucional y descripción de la Cátedra
- Datos reales del equipo, publicaciones y noticias
- Registro de nuevos usuarios y recuperación de contraseña
- No hay edición ni borrado desde la interfaz para ningún tipo de contenido,
  solo creación (panel cubre las 7 interfaces del kit excepto Usuarios, que
  se gestiona aparte en `/miembros/usuarios`), incluidas las tablas que
  genera el módulo de certificados en lote
- Posicionar el nombre con precisión sobre el diseño de la plantilla de
  certificados (hoy solo se muestra la imagen subida, sin overlay)
- Subir los adjuntos de "Propuesta de colaboración" a Google Drive (hoy se
  guardan localmente en `public/uploads/colaboraciones/`) — falta el
  enlace/carpeta que compartirá el equipo
- Probar la sincronización con MailerLite con una cuenta y API key reales
  (el código ya existe en `lib/mailerlite.ts`)
- Conexión automática a Google Sheets para `IndicadorImpacto`, y envío por
  correo del aviso de indicadores vencidos (hoy solo es visual en el panel)
- PWA offline / instalable
- Optimización GEO (estructurar contenido para IAs generativas)
- Traducción al francés
- Validación legal del texto de `/privacidad`

## Despliegue

Pensado para reutilizar el mismo kit de despliegue de `Ecocir`
(`kit-despliegue-sitio`: testing, simulación de carga, contenedor Podman) sin
cambios, ya que ambos proyectos comparten stack (Next.js + Prisma + SQLite) y
contrato de API por tabla.
