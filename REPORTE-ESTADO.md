
## 1. Qué es esto

Un esqueleto técnico funcional del sitio web de la Cátedra UNESCO de Economía
Circular (REDEC), construido con **Next.js 15 + Prisma + SQLite** (mismo stack
validado en el proyecto `Ecocir`). Es un **borrador de partida**, no un
producto terminado: implementa la estructura y las funciones base para que el
equipo pueda revisarlo, probarlo y decidir qué ajustar antes de avanzar a
contenido real y diseño definitivo.

## 2. Qué funciona hoy

### Navegación y contenido público
- 14 secciones del mapa del sitio (borrador): inicio, sobre nosotros, equipo,
  publicaciones, blog, eventos, impacto, certificados, glosario, retos,
  colaborar, contacto, privacidad, miembros
- Bilingüe **español/inglés**, con selector visible en el header y
  redirección automática según el idioma del navegador. Francés queda
  preparado en el código pero sin traducir todavía
- Diseño mobile-first con botón de **modo bajo consumo de datos** (oculta
  imágenes/video para conexiones lentas)
- Enlaces reales ya incorporados en el pie de página, extraídos del Linktree
  de la Cátedra (Facebook, carpeta de Drive, post de inauguración)

### Formularios públicos (guardan en la base de datos real)
- Contacto, con selector de asunto
- Propuesta de colaboración, con título, descripción y **adjunto real** (hasta
  5MB, guardado en el servidor) — ver nota sobre Drive en pendientes
- Suscripción a newsletter, con sincronización automática a MailerLite si se
  configura la clave de API (ver pendientes)

### Cuentas y permisos (probado de punta a punta)
- **Login real** con contraseña (sin servicios externos de pago) y sesiones
  seguras
- Tres roles — **admin**, **editor**, **miembro** — con permisos distintos
  verificados en el servidor, no solo ocultos en la pantalla:
  - *miembro*: ve su área personal (notificaciones, hoy un espacio de ejemplo)
  - *editor*: publica noticias/convocatorias, eventos, publicaciones,
    glosario y retos circulares desde un panel simple
  - *admin*: todo lo anterior + emite certificados verificables (con un
    código único generado automáticamente) + gestiona los roles de otros
    usuarios
- Verificado con pruebas reales: un editor que intenta acceder a una función
  de admin recibe un rechazo real del servidor, no solo un botón escondido

### Página de Impacto y Certificados
- Impacto muestra los indicadores clave (publicaciones, alumnos formados,
  residuos evitados, proyectos) — hoy con datos de ejemplo, cargados a mano
- Certificados tiene un buscador público por código de verificación,
  funcionando con certificados reales emitidos desde el panel de admin
- **Certificados en lote (nuevo)**: el admin sube un Excel/CSV (columnas
  `nombre`, `categoria` y las que se quieran) y, opcionalmente, una imagen de
  plantilla, y el sistema genera un certificado individual por fila. Se
  arma automáticamente una página pública por evento (`/certificados/lotes`)
  agrupada por categoría (Ponentes, Patrocinadores, etc.) en tablas, con el
  nombre enlazado al certificado verificable. Pendiente para una próxima
  iteración: posicionar el nombre con precisión sobre el diseño de la
  plantilla (hoy solo se muestra la imagen de la plantilla, sin overlay) y
  la edición de las tablas ya generadas.

### Notificaciones de oportunidades (nuevo)
- Un editor puede marcar una noticia/convocatoria del blog como "solo para
  miembros". Esa noticia queda oculta en `/blog` para quien no tiene sesión
  iniciada, y aparece como notificación real en el área de miembros
  (`/miembros`), con enlace directo a la publicación.

### Aviso de indicadores pendientes (nuevo)
- El panel de editor/admin muestra ahora una sección con los **eventos cuya
  fecha ya pasó**, como recordatorio de actualizar el Google Sheet de
  indicadores de Impacto. Por ahora es un aviso visual al entrar al panel, no
  un correo automático (eso depende de tener ya un proveedor de email
  funcionando). Alcance actual: solo eventos, porque "proyecto" y "formación"
  todavía no existen como secciones/modelos propios en el sitio.

## 3. Qué NO está hecho todavía (a propósito, por falta de información o decisión)

- **Contenido real**: todo el texto (descripción de la Cátedra, identidad
  institucional, equipo, publicaciones, noticias) es de ejemplo/placeholder
- **Mapa del sitio y roles**: son un borrador para que el equipo los
  confirme o ajuste — la tarea que el equipo se había asignado a sí mismo
- **Solo creación de contenido**, no edición ni borrado, desde la interfaz
- **Registro de nuevos usuarios y recuperación de contraseña**: no existen;
  hoy las cuentas se crean manualmente
- **Adjuntos de colaboración**: se guardan en el servidor (no en Google
  Drive todavía) — falta el enlace/carpeta que dará el equipo
- **Newsletter real**: la sincronización con MailerLite está lista en código
  pero sin probar con una cuenta real (falta crear la cuenta y la API key)
- **Indicadores de impacto**: se cargan a mano, sin conexión a Google Sheets
  (el aviso de "actualízalos" ya existe para eventos vencidos, ver arriba)
- **PWA / modo offline**: no implementado
- **Optimización GEO**: no implementada
- **Francés**: no traducido
- **Política de privacidad**: texto base sin validación legal/institucional
- **Despliegue**: pensado para reutilizar el kit de `Ecocir` (testing +
  contenedor Podman), pero no adaptado ni probado todavía en este proyecto
- **Sin remoto de git**: el repo vive solo en esta máquina; no está en
  GitHub ni en ningún otro servidor todavía

## 4. Preguntas necesarias para continuar

Para poder avanzar de "esqueleto funcional" a "sitio real", necesitamos que
el equipo (o quien corresponda) resuelva lo siguiente:

### Decisiones de fondo (bloquean contenido y estructura)
1. ¿El mapa del sitio y los roles propuestos aquí sirven como base, o hay
   cambios que hacer antes de seguir construyendo sobre ellos?
2. ¿Cuál es el texto oficial de identidad institucional? (cómo se presenta
   la Red dentro de Cátedra UNESCO / CETED / Universidad de La Habana)
3. ¿Tienen ya una descripción oficial de la Cátedra (misión, historia, fecha
   de inauguración exacta) para reemplazar el texto de ejemplo?
4. ¿Quiénes son los miembros reales del equipo y a qué grupo de trabajo
   pertenece cada uno?
5. ¿Hay publicaciones/noticias reales listas para cargar, o seguimos con
   contenido de ejemplo por ahora?

### Decisiones operativas (afectan cómo se usa el sitio día a día)
6. ¿Cómo se incorporan nuevos miembros al sitio? ¿Se auto-registran, o un
   admin crea la cuenta manualmente? ¿Quién tiene permiso de admin al
   lanzar el sitio?
7. ¿Qué debe mostrar exactamente la "notificación de oportunidades" para
   miembros? ¿De dónde sale esa información?
8. Para certificados: ¿quién aprueba su emisión en la práctica? ¿Hace falta
   un campo adicional (por ejemplo, firma digital o logo institucional)?
9. ¿Dónde se deben guardar los archivos adjuntos de "Propuesta de
   colaboración" (Drive, servidor propio, etc.)?

### Decisiones técnicas/de terceros (afectan qué se integra)
10. ¿Qué proveedor de email se usará para el boletín mensual? (p. ej.
    Mailchimp, Brevo, SMTP institucional)
11. Para los indicadores de Impacto: ¿ya existe el Google Sheets
    mencionado, o hay que crearlo? ¿Quién lo mantiene actualizado?
12. ¿Hay fecha límite o prioridad real para PWA offline, modo bajo consumo
    avanzado, GEO y la traducción al francés, o quedan para una fase
    posterior?
13. ¿Quién debe revisar/aprobar el texto de la política de privacidad antes
    de publicarlo?


## 5. Credenciales de prueba (solo para revisar en local)

| Email | Contraseña | Rol |
|---|---|---|
| admin@ejemplo.org | admin123 | admin |
| editor@ejemplo.org | editor123 | editor |

**Cambiar o eliminar antes de cualquier despliegue real** — ver `README.md`
para instrucciones de instalación y arranque local.

## 6. Historial de avance (commits)

1. Esqueleto inicial: sitio + mapa + i18n + modelo de datos + formularios
2. Login y sesiones reales (admin/editor/miembro)
3. Restricción de permisos por rol en servidor (no solo en la interfaz)
4. Panel de contenido: noticias, eventos, publicaciones
5. Panel de contenido completo: certificados, glosario, retos
