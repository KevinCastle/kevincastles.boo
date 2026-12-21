# Casos de estudio: contenido para cargar en Atril

Los textos de los 5 casos, campo por campo, en el orden en que aparecen en el panel
(**Proyectos → cada proyecto**). Cada texto va en inglés (EN, el idioma principal) y en español (ES).
La versión en inglés es la misma de `src/content/projects.mock.ts`.

## Antes de empezar

1. **Desplegar el CMS** con los campos nuevos de `cms/atril.config.ts` (ficha, captura principal,
   resultados clave y secciones). Sin eso, el panel no los muestra.
2. **Orden de los proyectos** en el panel, que es el orden del carrusel: TataCare, Atril, CitadelUI,
   Carolina Cerón y Easy Email Studio.
3. **El slug de Email builder** se mantiene como `email-builder`; solo cambia el nombre visible.
4. **Actualizar el correo** en el perfil (campo **Correo**): `kevinacastles@gmail.com`. Es igual en los dos
   idiomas. Cambiar el código no basta: el sitio publicado lee el correo desde Atril.
5. **Subir la foto** en el perfil (campo **Foto**), después de desplegar el CMS. Es opcional: si queda vacía, el sitio
   usa `src/assets/images/avatar.webp`.
6. **Subir el CV** en el perfil (campo **CV (PDF)**), después de desplegar el CMS. Sube la versión sin teléfono: los PDF
   reemplazados siguen disponibles para quien tenga el enlace directo. Si queda vacío, el sitio usa
   `src/assets/cv/kevin-castillo-cv.pdf`.

## Cómo leer este documento

- **Sin idioma:** el campo es igual en los dos idiomas (nombres, tecnologías, enlaces, imágenes, tipo de sección).
  Se escribe una sola vez.
- **EN / ES:** el campo tiene una versión por idioma. Escribe EN con el selector de idioma en inglés y ES con el
  selector en español.
- **Texto enriquecido:** en los campos "Texto", lo que está en `**negrita**` va en negrita, lo que está entre
  comillas invertidas como `código` va con formato de código, y las listas con guion son listas con viñetas.
  No pegues los asteriscos ni las comillas invertidas: aplica el formato desde la barra del editor.
- **Imágenes:** las capturas están en `src/assets/projects/<proyecto>/`. Al subirlas, el panel pide el texto
  alternativo: está indicado junto a cada una.
- **Campos vacíos:** si un campo no aparece en una sección, déjalo vacío. Cada tipo de sección usa solo los suyos.
- **Enlaces internos:** los textos que enlazan a otro caso usan `/projects/…` en EN y `/es/projects/…` en ES.

---

## 1. TataCare

### Datos

- **Nombre:** TataCare
- **Título por habilidades**
  - EN: Full-stack product, privacy & offline-first PWA
  - ES: Producto full-stack, privacidad y PWA offline-first
- **Bajada**
  - EN: A care-coordination app for families looking after an older relative. Live at tatacare.app.
  - ES: Una app para que las familias coordinen el cuidado de una persona mayor. Está en línea en tatacare.app.
- **Stack:** Next.js 16 · React 19 · TypeScript · Prisma · PostgreSQL · Tailwind
- **Repositorio:** (vacío, es privado)
- **Demo:** https://tatacare.app

### Ficha

| Dato EN | Valor EN | Dato ES | Valor ES |
|---|---|---|---|
| Year | 2024 · rebuilt 2026 | Año | 2024 · rehecha en 2026 |
| Role | Product, design & development | Rol | Producto, diseño y desarrollo |
| Platform | Mobile-first PWA | Plataforma | PWA pensada para el teléfono |
| Status | Live at tatacare.app | Estado | En línea en tatacare.app |

### Captura principal

(vacía)

### Resultados clave

1. EN: One shared record per person cared for: medications, allergies, contacts, a daily log and shifts.
   ES: Una ficha compartida por cada persona cuidada: medicamentos, alergias, contactos, bitácora y turnos.
2. EN: An emergency screen that opens without signal, saved on the phone by a hand-written service worker.
   ES: Una pantalla de urgencia que abre sin señal, guardada en el teléfono por un service worker escrito a mano.
3. EN: Caregivers join with a one-time code or QR; doctors read a summary with a temporary code, no account.
   ES: Los cuidadores entran con un código de un solo uso o un QR; el médico lee un resumen con un código temporal, sin cuenta.
4. EN: Privacy first: every query is scoped to one record, files are private and backups are encrypted.
   ES: Privacidad primero: cada consulta se limita a una ficha, los archivos son privados y los respaldos van cifrados.

### Secciones

#### 1 · Texto

- **Antetítulo** — EN: The problem · ES: El problema
- **Título** — EN: Care, scattered across chats · ES: El cuidado, repartido en chats
- **Texto EN**

  In Chile, *tata* is an affectionate word for a grandparent. When several people share the care of one — a daughter on weekdays, a grandson on weekends, a paid caregiver at night — the important information ends up spread across group chats, notebooks and people’s memory.

  Which pills does he take, and until when? Is he allergic to anything? Who do we call first? How was his day? I wanted whoever is with the tata today to see the same up-to-date picture, and the essentials to be one tap away in an emergency.

- **Texto ES**

  En Chile le decimos *tata* con cariño a un abuelo. Cuando varias personas comparten su cuidado (una hija en la semana, un nieto los fines de semana, una cuidadora en la noche), la información importante termina repartida entre grupos de chat, cuadernos y la memoria de cada uno.

  ¿Qué remedios toma y hasta cuándo? ¿Es alérgico a algo? ¿A quién llamamos primero? ¿Cómo estuvo su día? Quería que quien esté con el tata hoy vea la misma información al día, y que lo esencial esté a un toque en una urgencia.

#### 2 · Imagen ancha o galería

| Imagen | Texto alternativo | Pie EN | Pie ES |
|---|---|---|---|
| `tatacare/my-tatas.png` | Pantalla de inicio de TataCare con las personas que cuidas, sus alergias, medicamentos y quién cuida hoy | My tatas: everyone you care for, at a glance. | Mis tatas: todas las personas que cuidas, de un vistazo. |
| `tatacare/ficha.png` | La ficha de un paciente ficticio: grupo sanguíneo, dos alergias en rojo y un botón para llamar a su hija | The Ficha: allergies always first, in red. | La ficha: las alergias siempre primero, en rojo. |
| `tatacare/medications.png` | Lista de medicamentos con dosis, frecuencia y un aviso de los días que quedan de tratamiento | Medications, with a countdown when a treatment ends. | Medicinas, con cuenta regresiva cuando un tratamiento termina. |

#### 3 · Texto con imagen al lado

- **Antetítulo** — EN: Key feature · ES: Lo más importante
- **Título** — EN: An emergency screen that works without signal · ES: Una pantalla de urgencia que funciona sin señal
- **Texto EN**

  Emergency mode is one screen, in large type, made to hand to a paramedic: name, age, insurance, blood type, allergies in a red banner, conditions, current medication and a big button to call the priority contact.

  A hand-written service worker saves it on the phone together with the Ficha, so it opens even without a connection. A “Sin conexión” notice says when the data was saved, and signing out clears every saved copy.

- **Texto ES**

  El modo urgencia es una sola pantalla, con letra grande, pensada para pasársela a un paramédico: nombre, edad, previsión, grupo sanguíneo, alergias en una franja roja, condiciones, medicamentos actuales y un botón grande para llamar al contacto prioritario.

  Un service worker escrito a mano la guarda en el teléfono junto con la ficha, así que abre incluso sin conexión. Un aviso de "Sin conexión" dice cuándo se guardaron los datos, y al cerrar sesión se borran todas las copias guardadas.

- **Imagen:** `tatacare/emergency.png` — Alt: Pantalla de urgencia con borde rojo, grupo sanguíneo O+, alergias y un botón para llamar

#### 4 · Texto

- **Antetítulo** — EN: Approach · ES: Cómo lo hice
- **Título** — EN: Server-first, with almost no client state · ES: Todo en el servidor, casi sin estado en el cliente
- **Texto EN**

  The first version was a university project with raw SQL. For version 2 I rebuilt it around what the app actually needs on a cheap phone:

  - **Next.js 16 App Router**: pages read from the database in Server Components and forms call Server Actions. No client-side state library and no API layer for app data.
  - **Prisma on Neon Postgres** and **Better Auth**, hosted in São Paulo to stay close to Chile.
  - **Tailwind v4** with my own design tokens.
  - Medication reminders through web push, checked every 15 minutes by a small Cloudflare Worker.

- **Texto ES**

  La primera versión fue un proyecto de la universidad con SQL a mano. Para la versión 2 la rehice en torno a lo que la app realmente necesita en un teléfono barato:

  - **Next.js 16 con App Router**: las páginas leen de la base de datos en Server Components y los formularios llaman a Server Actions. Sin librería de estado en el cliente y sin una capa de API para los datos de la app.
  - **Prisma sobre Postgres en Neon** y **Better Auth**, alojados en São Paulo para estar cerca de Chile.
  - **Tailwind v4** con tokens de diseño propios.
  - Recordatorios de medicamentos con notificaciones push, revisados cada 15 minutos por un pequeño Worker de Cloudflare.

#### 5 · Recuadro destacado

- **Antetítulo** — EN: Decision · ES: Decisión
- **Título** — EN: Privacy before features · ES: La privacidad antes que las funciones
- **Texto EN**

  This app holds health data about vulnerable people, so it is built conservatively. Every page and action checks the user’s role on that specific record, and someone without access gets “not found” rather than a hint that the record exists. Files are never public: they are streamed only to authorized users. Sign-in, sign-up and code entry are rate-limited, and the database is backed up every night, encrypted before it leaves the runner.

  Opening it to more families comes with recorded consent: existing records pause until the person cared for, or their representative, authorizes them.

- **Texto ES**

  Esta app guarda datos de salud de personas vulnerables, así que está hecha con cautela. Cada página y cada acción revisa el rol del usuario en esa ficha específica, y quien no tiene acceso ve "no encontrado", sin pistas de que la ficha existe. Los archivos nunca son públicos: solo se entregan a usuarios autorizados. El inicio de sesión, el registro y el ingreso de códigos tienen límite de intentos, y la base de datos se respalda cada noche, cifrada antes de salir del servidor.

  Abrirla a más familias viene con consentimiento registrado: las fichas existentes quedan en pausa hasta que la persona cuidada, o quien la representa, las autoriza.

#### 6 · Texto con imagen al lado

- **Antetítulo** — EN: Sharing · ES: Compartir
- **Título** — EN: Family, caregivers and doctors, each with the right access · ES: Familia, cuidadores y médicos, cada uno con el acceso justo
- **Texto EN**

  The owner invites people with a one-time code that expires after seven days, sent as a link or shown as a QR to scan in person. Each caregiver is an owner, an editor or a viewer, and access can be revoked at any time.

  A doctor gets a temporary code (24 hours, 48 hours or 7 days) and a read-only clinical summary without creating an account. They can leave a clinical note that the family then sees in the daily log.

- **Texto ES**

  Quien administra la ficha invita con un código de un solo uso que vence a los siete días, enviado como enlace o mostrado como QR para escanear en persona. Cada cuidador es dueño, editor o solo puede mirar, y el acceso se puede quitar en cualquier momento.

  El médico recibe un código temporal (24 horas, 48 horas o 7 días) y ve un resumen clínico de solo lectura sin crear una cuenta. Puede dejar una nota clínica que la familia ve después en la bitácora.

- **Imagen:** `tatacare/sharing.png` — Alt: Pantalla para compartir con un código de invitación y la lista de cuidadores con sus roles

#### 7 · Cifras

(sin antetítulo ni título)

| Cifra EN | Qué mide EN | Cifra ES | Qué mide ES |
|---|---|---|---|
| 3 | caregiver roles: owner, editor and viewer | 3 | roles de cuidador: dueño, editor y solo mirar |
| 7 days | before an unused invitation expires | 7 días | antes de que venza una invitación sin usar |
| 30 days | of encrypted nightly database backups | 30 días | de respaldos nocturnos cifrados de la base de datos |

#### 8 · Imagen ancha o galería

- **Título** — EN: Everyday care · ES: El cuidado de todos los días

| Imagen | Texto alternativo | Pie EN | Pie ES |
|---|---|---|---|
| `tatacare/daily-log.png` | Formulario de bitácora con presión arterial, notas del día y del ánimo, y un mensaje para el siguiente turno | Daily log: passing the baton between shifts. | Bitácora: el traspaso entre turnos. |
| `tatacare/shifts.png` | Turnos de los próximos días, con los días sin cubrir marcados como "Nadie aún" | Shifts: gaps show up in time. | Turnos: los huecos se ven a tiempo. |
| `tatacare/mirror.png` | Pantalla de PIN del modo espejo, una vista con letra grande pensada para el tata | Mirror mode: a large-type view for the tata themself. | Modo espejo: una vista con letra grande para el propio tata. |

#### 9 · Texto

- **Antetítulo** — EN: What’s next · ES: Lo que viene
- **Título** — EN: A redesign and native apps · ES: Un rediseño y apps nativas
- **Texto EN**

  Next comes a redesign, native apps for iOS and Android, and opening it carefully to more families.

- **Texto ES**

  Lo que viene: un rediseño, apps nativas para iOS y Android, y abrirla con cuidado a más familias.

---

## 2. Atril

### Datos

- **Nombre:** Atril
- **Título por habilidades**
  - EN: Serverless architecture, DX & AI tooling
  - ES: Arquitectura serverless, DX y herramientas de IA
- **Bajada**
  - EN: A tiny headless CMS for custom sites — and the CMS behind this portfolio.
  - ES: Un CMS headless mínimo para sitios a medida, y el CMS detrás de este portafolio.
- **Stack:** TypeScript · Hono · Vue 3 · Cloudflare Workers · D1 · MCP
- **Repositorio:** https://github.com/KevinCastle/atril-cms
- **Demo:** https://www.npmjs.com/package/atril-cms

### Ficha

| Dato EN | Valor EN | Dato ES | Valor ES |
|---|---|---|---|
| Year | 2026 | Año | 2026 |
| Role | Design & development | Rol | Diseño y desarrollo |
| Type | Open source, on npm | Tipo | Código abierto, en npm |
| Runs on | Cloudflare Workers | Corre en | Cloudflare Workers |

### Captura principal

(vacía; si capturas el panel, súbela aquí)

### Resultados clave

1. EN: One config file defines what is editable; the panel, validation and JSON API come from it.
   ES: Un solo archivo de configuración define qué se edita; de ahí salen el panel, la validación y la API JSON.
2. EN: Runs on one Cloudflare Worker with D1, R2 and KV, inside the free plan for a small site.
   ES: Corre en un Worker de Cloudflare con D1, R2 y KV, dentro del plan gratuito para un sitio chico.
3. EN: Owners can edit from Claude or ChatGPT through a built-in MCP server with OAuth.
   ES: Quien administra el sitio puede editarlo desde Claude o ChatGPT con un servidor MCP integrado y OAuth.
4. EN: Used by two sites: this portfolio and carolinaceron.cl, which extends it with its own tools.
   ES: Lo usan dos sitios: este portafolio y carolinaceron.cl, que le suma herramientas propias.

### Secciones

#### 1 · Texto

- **Antetítulo** — EN: The problem · ES: El problema
- **Título** — EN: Custom sites, stuck owners · ES: Sitios a medida, dueños atados de manos
- **Texto EN**

  I build small sites by hand, the way I like: Astro, my own design, no theme. The catch came after launch. Every typo, price or opening-hours change became a message to me, because the content lived in the code.

  The headless CMSs I tried were either too big to host for free or too generic for a one-page site, and asking a client to learn Git or Markdown was never an option.

- **Texto ES**

  Hago sitios chicos a mano, como me gusta: Astro, diseño propio, sin plantillas. El problema llegaba después del lanzamiento. Cada error de tipeo, precio u horario terminaba en un mensaje para mí, porque el contenido vivía en el código.

  Los CMS headless que probé eran demasiado grandes para alojarlos gratis o demasiado genéricos para un sitio de una página, y pedirle a un cliente que aprenda Git o Markdown nunca fue opción.

#### 2 · Texto

- **Antetítulo** — EN: Approach · ES: Cómo lo hice
- **Título** — EN: A panel generated from one file · ES: Un panel que sale de un solo archivo
- **Texto EN**

  Each site describes what can be edited in `atril.config.ts`: single pages, lists, and fields like text, rich text, images, links or selects. Atril builds the forms, the validation and a public JSON API from that file. Changing the schema needs no migration.

  - **Worker:** Hono on Cloudflare Workers, with D1 for content, R2 for images and KV for sessions.
  - **Panel:** Vue 3 and Tiptap, written in plain Spanish for non-technical owners.
  - **Client:** a typed client that infers content types from the schema.

- **Texto ES**

  Cada sitio describe qué se puede editar en `atril.config.ts`: páginas únicas, listas y campos como texto, texto enriquecido, imágenes, enlaces o selectores. Atril arma desde ese archivo los formularios, la validación y una API JSON pública. Cambiar el esquema no requiere migraciones.

  - **Worker:** Hono sobre Cloudflare Workers, con D1 para el contenido, R2 para las imágenes y KV para las sesiones.
  - **Panel:** Vue 3 y Tiptap, escrito en español simple para dueños sin conocimientos técnicos.
  - **Cliente:** un cliente tipado que deduce los tipos del contenido a partir del esquema.

#### 3 · Recuadro destacado

- **Antetítulo** — EN: Decision · ES: Decisión
- **Título** — EN: Made for people who are not developers · ES: Hecho para personas que no programan
- **Texto EN**

  The hard part was not the API: it was making the panel calm. Clear Draft, Published and Unpublished changes states; version history with one-click restore; a trash with 30-day recovery; autosave that survives a closed tab; and photos resized in the browser before upload, so a 10 MB phone picture becomes about 300 KB.

- **Texto ES**

  Lo difícil no fue la API: fue lograr un panel tranquilo. Estados claros de Borrador, Publicado y Cambios sin publicar; historial de versiones que se restaura con un clic; una papelera que guarda 30 días; autoguardado que sobrevive a una pestaña cerrada; y fotos que se achican en el navegador antes de subirlas, así una foto de 10 MB del teléfono queda en unos 300 KB.

#### 4 · Texto

- **Antetítulo** — EN: AI · ES: IA
- **Título** — EN: Edit your site by asking an assistant · ES: Edita tu sitio pidiéndoselo a un asistente
- **Texto EN**

  Atril ships an MCP server, so the owner can connect Claude or ChatGPT and say “change the opening hours to 9 to 6”. Assistants sign in with OAuth 2.1 and PKCE, go through the same validation and version checks as the panel, and save drafts by default: publishing is a separate permission that starts off. The history shows who did what, like “Ana via Claude”.

- **Texto ES**

  Atril trae un servidor MCP, así que quien administra el sitio puede conectar Claude o ChatGPT y pedir "cambia el horario a 9 a 18". Los asistentes entran con OAuth 2.1 y PKCE, pasan por la misma validación y control de versiones que el panel, y guardan borradores por defecto: publicar es un permiso aparte que parte desactivado. El historial muestra quién hizo qué, por ejemplo "Ana vía Claude".

#### 5 · Cifras

| Cifra EN | Qué mide EN | Cifra ES | Qué mide ES |
|---|---|---|---|
| 1 | config file describes everything editable | 1 | archivo de configuración describe todo lo editable |
| 4 | Cloudflare services: Workers, D1, R2 and KV | 4 | servicios de Cloudflare: Workers, D1, R2 y KV |
| 2 | sites run on it, this one included | 2 | sitios lo usan, incluido este |

#### 6 · Texto

- **Antetítulo** — EN: In production · ES: En uso
- **Título** — EN: This site runs on it · ES: Este sitio funciona con Atril
- **Texto EN**

  Everything you read on this portfolio is published from Atril: publishing calls a deploy hook and the static site rebuilds. [Carolina Cerón’s site](/projects/carolina-ceron) uses it too, with an extension that adds a garden planner to her panel — proof that a site can add its own routes, pages and tables without forking.

- **Texto ES**

  Todo lo que lees en este portafolio se publica desde Atril: al publicar se llama a un deploy hook y el sitio estático se vuelve a generar. [El sitio de Carolina Cerón](/es/projects/carolina-ceron) también lo usa, con una extensión que suma un planificador de jardines a su panel: la prueba de que un sitio puede agregar sus propias rutas, páginas y tablas sin hacer un fork.

#### 7 · Texto

- **Antetítulo** — EN: What’s next · ES: Lo que viene
- **Título** — EN: Small scope is a feature · ES: Que sea chico es una ventaja
- **Texto EN**

  Atril stays small on purpose. The roadmap is short: password reset by email, a draft preview button, cleanup of unused images and an English panel.

- **Texto ES**

  Atril es chico a propósito. La hoja de ruta es corta: recuperar la contraseña por correo, un botón para previsualizar borradores, limpiar las imágenes sin usar y un panel en inglés.

---

## 3. CitadelUI

### Datos

- **Nombre:** CitadelUI
- **Título por habilidades**
  - EN: Design systems, theming & accessibility
  - ES: Design systems, temas y accesibilidad
- **Bajada**
  - EN: A multi-framework design system: one CSS for HTML, Astro, React and Vue, with themes that check their own contrast.
  - ES: Un design system multi-framework: un solo CSS para HTML, Astro, React y Vue, con temas que verifican su propio contraste.
- **Stack:** TypeScript · CSS · React · Vue 3 · Style Dictionary · Vitest
- **Repositorio:** (vacío, es privado)
- **Demo:** (vacía)

### Ficha

| Dato EN | Valor EN | Dato ES | Valor ES |
|---|---|---|---|
| Year | 2026 | Año | 2026 |
| Role | Design & development | Rol | Diseño y desarrollo |
| Packages | 6 in one monorepo | Paquetes | 6 en un monorepo |
| Status | In progress | Estado | En desarrollo |

### Captura principal

(vacía)

### Resultados clave

1. EN: One CSS layer serves HTML, Astro, React and Vue with the same markup.
   ES: Una sola capa de CSS sirve a HTML, Astro, React y Vue con el mismo marcado.
2. EN: White-label themes generated from a brand color, with contrast checked in light and dark mode.
   ES: Temas white label generados desde un color de marca, con el contraste verificado en modo claro y oscuro.
3. EN: Nested light and dark islands resolved by the browser with light-dark(), at any depth.
   ES: Islas claras y oscuras anidadas que el navegador resuelve con light-dark(), a cualquier profundidad.
4. EN: Accessible by construction: native dialog and switch, IconButton that does not compile without a label.
   ES: Accesible desde la base: dialog y switch nativos, y un IconButton que no compila sin etiqueta.

### Secciones

#### 1 · Texto

- **Antetítulo** — EN: Why · ES: Por qué
- **Título** — EN: One system, every framework I use · ES: Un sistema para todos los frameworks que uso
- **Texto EN**

  My projects jump between Astro, React and Vue. I wanted one set of components I could trust in all of them, and that would let a client’s brand in without breaking accessibility.

  CitadelUI is my personal design system, built from a written spec of 13 components before any code: each one has a usage sheet with its states, API and accessibility notes.

- **Texto ES**

  Mis proyectos saltan entre Astro, React y Vue. Quería un solo set de componentes en el que pudiera confiar en todos ellos, y que dejara entrar la marca de un cliente sin romper la accesibilidad.

  CitadelUI es mi design system personal, construido a partir de una especificación escrita de 13 componentes antes de escribir código: cada uno tiene una ficha de uso con sus estados, su API y notas de accesibilidad.

#### 2 · Texto con imagen al lado

- **Antetítulo** — EN: Architecture · ES: Arquitectura
- **Título** — EN: CSS first, frameworks on top · ES: Primero el CSS, después los frameworks
- **Texto EN**

  Styles live in `@kevincastle/citadel-css`, in cascade layers (`ds.tokens`, `ds.base`, `ds.components`) and plain classes. React and Vue adapters don’t import CSS: they render the same markup, so a static button or field also works in Astro without hydration.

  Because everything lives in layers, any unlayered style from the consumer wins without `!important`.

- **Texto ES**

  Los estilos viven en `@kevincastle/citadel-css`, en capas de cascada (`ds.tokens`, `ds.base`, `ds.components`) y clases simples. Los adaptadores de React y Vue no importan CSS: generan el mismo marcado, así que un botón o un campo estático también funciona en Astro sin hidratar.

  Como todo vive en capas, cualquier estilo del proyecto que lo usa, si no tiene capa, gana sin necesidad de `!important`.

- **Imagen:** `citadel-ui/react-light.png` — Alt: Formulario de demo hecho con los componentes de CitadelUI para React: campos de texto, selector, opciones y una etiqueta de estado

#### 3 · Texto

- **Antetítulo** — EN: Theming · ES: Temas
- **Título** — EN: Bring a brand color, get a theme that passes · ES: Trae un color de marca y obtén un tema que cumple
- **Texto EN**

  Components only use roles (`accent`, `ink`, `line`, `focus`…), and each role points to a step of an OKLCH scale. `createTheme` and the `citadel-theme` CLI generate the scales from a brand color, then pick for each role the step that meets contrast. The accent keeps the exact brand color if it passes 4.5:1, and otherwise moves to the nearest step that does. The CLI exits with an error if anything fails.

- **Texto ES**

  Los componentes solo usan roles (`accent`, `ink`, `line`, `focus`…), y cada rol apunta a un paso de una escala OKLCH. `createTheme` y la CLI `citadel-theme` generan las escalas desde un color de marca y eligen para cada rol el paso que cumple el contraste. El acento conserva el color exacto de la marca si cumple 4.5:1, y si no, pasa al paso más cercano que sí cumple. La CLI termina con error si algo no cumple.

#### 4 · Imagen ancha o galería

| Imagen | Texto alternativo | Pie EN | Pie ES |
|---|---|---|---|
| `citadel-ui/themes.png` | Demo de temas con los colores de marca y la escala primaria generada, en modo claro | Themes, light mode. | Temas, modo claro. |
| `citadel-ui/themes-dark.png` | La misma demo de temas en modo oscuro, marcando qué pasos de la escala usa ese modo | Dark mode marks the steps it uses. | El modo oscuro marca los pasos que usa. |

#### 5 · Recuadro destacado

- **Antetítulo** — EN: Decision · ES: Decisión
- **Título** — EN: light-dark() instead of media queries · ES: light-dark() en vez de media queries
- **Texto EN**

  A first version used `prefers-color-scheme` and selectors per scheme, but selectors can’t make the nearest ancestor win: a dark island with its own theme inside a page forced to light came out light. Declaring every role as `light-dark()` lets the browser resolve it through the inherited `color-scheme`, so nesting works at any depth.

- **Texto ES**

  Una primera versión usaba `prefers-color-scheme` y selectores por modo, pero con selectores no se puede hacer que gane el ancestro más cercano: una isla oscura con tema propio dentro de una página forzada en claro salía clara. Declarar cada rol con `light-dark()` deja que el navegador lo resuelva con el `color-scheme` heredado, así el anidado funciona a cualquier profundidad.

#### 6 · Texto con imagen al lado

- **Antetítulo** — EN: Accessibility · ES: Accesibilidad
- **Título** — EN: Native first, tested always · ES: Primero lo nativo, siempre con pruebas
- **Texto EN**

  - Modal uses the native `<dialog>`: focus trap, inert background and Escape come from the browser.
  - Switch is a native checkbox with `role="switch"`, so it works in Astro without JavaScript.
  - IconButton has a required `label`: an unnamed button does not compile.
  - Contrast tests run against the real token values; changing a color that breaks a target fails `pnpm test`.

- **Texto ES**

  - El Modal usa el `<dialog>` nativo: la trampa de foco, el fondo inerte y la tecla Escape los da el navegador.
  - El Switch es un checkbox nativo con `role="switch"`, así que funciona en Astro sin JavaScript.
  - El IconButton exige una `label`: un botón sin nombre no compila.
  - Las pruebas de contraste corren sobre los valores reales de los tokens; cambiar un color que no cumple hace fallar `pnpm test`.

- **Imagen:** `citadel-ui/react-dark.png` — Alt: El mismo formulario de demo en modo oscuro

#### 7 · Cifras

| Cifra EN | Qué mide EN | Cifra ES | Qué mide ES |
|---|---|---|---|
| 14 | components with a written spec | 14 | componentes con especificación escrita |
| 4 | targets from one CSS: HTML, Astro, React and Vue | 4 | destinos con un solo CSS: HTML, Astro, React y Vue |
| 4.5:1 | minimum contrast for text, checked in both modes | 4.5:1 | contraste mínimo para texto, verificado en los dos modos |

#### 8 · Texto

- **Antetítulo** — EN: What’s next · ES: Lo que viene
- **Título** — EN: Grow only when two projects need it · ES: Crecer solo cuando dos proyectos lo necesiten
- **Texto EN**

  The rule for adding a component: it serves more than one project, it is built only from tokens and foundations, and it has a usage sheet before any code. Next comes using it in this portfolio and in client sites.

- **Texto ES**

  La regla para sumar un componente: sirve a más de un proyecto, se construye solo con tokens y fundamentos, y tiene ficha de uso antes de escribir código. Lo siguiente es usarlo en este portafolio y en sitios de clientes.

---

## 4. Carolina Cerón

### Datos

- **Nombre:** Carolina Cerón
- **Título por habilidades**
  - EN: Client work: design, build & a custom CMS extension
  - ES: Trabajo para clientes: diseño, desarrollo y una extensión propia del CMS
- **Bajada**
  - EN: A one-page site for an agronomist in Santiago, with every text editable in Atril and a garden planner for her quotes.
  - ES: Un sitio de una página para una ingeniera agrónoma en Santiago, con todos los textos editables en Atril y un planificador de jardines para sus presupuestos.
- **Stack:** Astro · TypeScript · CSS · Atril · Cloudflare Pages
- **Repositorio:** https://github.com/KevinCastle/carolina-ceron
- **Demo:** https://carolinaceron.cl

### Ficha

| Dato EN | Valor EN | Dato ES | Valor ES |
|---|---|---|---|
| Year | 2026 | Año | 2026 |
| Role | Design & development | Rol | Diseño y desarrollo |
| Client | Carolina Cerón, agronomist | Cliente | Carolina Cerón, ingeniera agrónoma |
| Status | Live at carolinaceron.cl | Estado | En línea en carolinaceron.cl |

### Captura principal

- **Imagen:** `carolina-ceron/og.png` — Alt: Carolina Cerón, ingeniera agrónoma: visitas a domicilio en Santiago para diagnóstico, plagas, jardines y huertos

### Resultados clave

1. EN: Every visible text is edited by the client in her own panel; publishing rebuilds the site.
   ES: La clienta edita todo el texto visible en su propio panel; al publicar, el sitio se vuelve a generar.
2. EN: A garden planner added to her panel as an Atril extension: plan, catalog and quote.
   ES: Un planificador de jardines sumado a su panel como extensión de Atril: plano, catálogo y presupuesto.
3. EN: Built to survive missing data: an empty price becomes “Cotiza por WhatsApp”.
   ES: Hecho para aguantar datos faltantes: un precio vacío se convierte en "Cotiza por WhatsApp".
4. EN: Static on Cloudflare Pages, with security headers and structured data for local search.
   ES: Estático en Cloudflare Pages, con cabeceras de seguridad y datos estructurados para búsquedas locales.

### Secciones

#### 1 · Texto

- **Antetítulo** — EN: The brief · ES: El encargo
- **Título** — EN: Plants in good hands · ES: Plantas en buenas manos
- **Texto EN**

  Carolina is an agronomist who visits homes in Santiago to diagnose sick plants, control pests and look after gardens and vegetable patches. The site had one job: explain what she does and make writing to her on WhatsApp the obvious next step.

- **Texto ES**

  Carolina es ingeniera agrónoma y visita casas en Santiago para diagnosticar plantas enfermas, controlar plagas y cuidar jardines y huertos. El sitio tenía una sola tarea: explicar lo que hace y que escribirle por WhatsApp fuera el paso obvio.

#### 2 · Imagen ancha o galería

| Imagen | Texto alternativo | Pie EN | Pie ES |
|---|---|---|---|
| `carolina-ceron/home-desktop.png` | Portada del sitio: "Tus plantas, en buenas manos." con la ilustración de una planta y un botón de WhatsApp | The hero: one message, one call to action. | La portada: un mensaje y una sola acción. |

#### 3 · Texto con imagen al lado

- **Antetítulo** — EN: Design · ES: Diseño
- **Título** — EN: Warm, hand-made and mobile first · ES: Cálido, hecho a mano y pensado para el teléfono
- **Texto EN**

  I designed a small system for her: deep greens, a sun yellow, a field-notebook label and hand-drawn plants, with six palettes to choose from (Sol, Musgo, Brote, Flor, Tierra and Arcilla).

  The layout was designed mobile first, with a floating WhatsApp button always within reach.

- **Texto ES**

  Le diseñé un sistema pequeño: verdes profundos, un amarillo sol, una etiqueta de libreta de campo y plantas dibujadas a mano, con seis paletas para elegir (Sol, Musgo, Brote, Flor, Tierra y Arcilla).

  El diseño partió por el teléfono, con un botón flotante de WhatsApp siempre a mano.

- **Imagen:** `carolina-ceron/home-mobile.png` — Alt: El sitio en un teléfono: la portada, el botón de WhatsApp y el inicio de la sección de servicios

#### 4 · Texto

- **Antetítulo** — EN: Content · ES: Contenido
- **Título** — EN: She edits everything, the layout holds · ES: Ella edita todo y el diseño aguanta
- **Texto EN**

  Every text on the page lives in [Atril](/projects/atril). When she publishes, Atril calls the site’s deploy hook and Cloudflare Pages rebuilds it. If Atril doesn’t respond, the build fails on purpose and the previous version stays online.

  The design had to survive her edits: each service card takes its style from its position (the first is dark, the last is wide), so she can add or reorder services freely. Highlighted words in titles are just `{braces}`, also in the panel.

- **Texto ES**

  Todo el texto de la página vive en [Atril](/es/projects/atril). Cuando ella publica, Atril llama al deploy hook del sitio y Cloudflare Pages lo vuelve a generar. Si Atril no responde, el build falla a propósito y queda en línea la versión anterior.

  El diseño tenía que aguantar sus cambios: cada tarjeta de servicio toma su estilo de su posición (la primera es oscura, la última es ancha), así puede agregar o reordenar servicios sin problema. Las palabras destacadas en los títulos son solo `{llaves}`, también en el panel.

#### 5 · Imagen ancha o galería

| Imagen | Texto alternativo | Pie EN | Pie ES |
|---|---|---|---|
| `carolina-ceron/services.png` | Grilla de servicios con tarjetas en verde oscuro, amarillo, beige y blanco | Services: the style follows the position. | Servicios: el estilo sigue a la posición. |
| `carolina-ceron/process.png` | La sección "Cómo trabajo" con pasos numerados | How she works, step by step. | Cómo trabaja, paso a paso. |

#### 6 · Recuadro destacado

- **Antetítulo** — EN: Decision · ES: Decisión
- **Título** — EN: Missing data never shows · ES: Los datos pendientes nunca se ven
- **Texto EN**

  Pending content is written in brackets, like `[Comuna]` or `Desde $[PRECIO]`. The published site never shows it: a pending price says “Cotiza por WhatsApp”, an unknown detail disappears, and past works only appear when they have both a before and an after photo. The site could launch before every detail was ready.

- **Texto ES**

  El contenido pendiente se escribe entre corchetes, como `[Comuna]` o `Desde $[PRECIO]`. El sitio publicado nunca lo muestra: un precio pendiente dice "Cotiza por WhatsApp", un dato que falta desaparece, y los trabajos anteriores solo aparecen cuando tienen foto de antes y de después. Así el sitio pudo lanzarse antes de tener todos los detalles.

#### 7 · Texto

- **Antetítulo** — EN: Beyond the site · ES: Más allá del sitio
- **Título** — EN: A garden planner inside her panel · ES: Un planificador de jardines dentro de su panel
- **Texto EN**

  Carolina also needed to quote garden projects. Instead of a separate tool, I added a planner to her Atril panel as an extension: she lays out the plan, picks plants from a catalog and gets a numbered legend and a quote. It has its own routes, panel pages and database tables, without forking Atril.

- **Texto ES**

  Carolina también necesitaba cotizar proyectos de jardines. En vez de una herramienta aparte, le sumé un planificador a su panel de Atril como extensión: arma el plano, elige plantas de un catálogo y obtiene una leyenda numerada y un presupuesto. Tiene sus propias rutas, páginas en el panel y tablas en la base de datos, sin hacer un fork de Atril.

#### 8 · Texto

- **Antetítulo** — EN: Details · ES: Detalles
- **Título** — EN: Small things that add up · ES: Cosas pequeñas que suman
- **Texto EN**

  - Structured data and a sitemap so local searches find her.
  - A share image made for WhatsApp previews.
  - Security headers on Cloudflare Pages, and her panel only on its own domain.

- **Texto ES**

  - Datos estructurados y un sitemap para que la encuentren en búsquedas locales.
  - Una imagen para compartir pensada para las vistas previas de WhatsApp.
  - Cabeceras de seguridad en Cloudflare Pages, y su panel solo en su propio dominio.

---

## 5. Easy Email Studio

### Datos

- **Nombre:** Easy Email Studio *(antes "Email builder"; el slug sigue siendo `email-builder`)*
- **Título por habilidades**
  - EN: Complex editors, compilers & testing
  - ES: Editores complejos, compiladores y pruebas
- **Bajada**
  - EN: A visual editor for marketing emails that compiles to HTML Outlook can render. Built at Zapping as a proof of concept.
  - ES: Un editor visual de correos de marketing que compila a HTML que Outlook puede mostrar. Una prueba de concepto que hice en Zapping.
- **Stack:** Vue 3 · TypeScript · Pinia · Tiptap · Zod · Vitest · Playwright
- **Repositorio:** (vacío, es privado)
- **Demo:** (vacía)

### Ficha

| Dato EN | Valor EN | Dato ES | Valor ES |
|---|---|---|---|
| Year | 2025 – 2026 | Año | 2025 – 2026 |
| Role | Design & development | Rol | Diseño y desarrollo |
| Context | Proof of concept at Zapping | Contexto | Prueba de concepto en Zapping |
| Runs | In the browser, no backend | Funciona | En el navegador, sin backend |

### Captura principal

(vacía)

### Resultados clave

1. EN: A drag-and-drop editor with inline rich text, on top of an isolated iframe.
   ES: Un editor de arrastrar y soltar con texto enriquecido en línea, sobre un iframe aislado.
2. EN: A deterministic compiler to email HTML: nested tables, MSO conditionals and VML buttons.
   ES: Un compilador determinista a HTML de correo: tablas anidadas, condicionales MSO y botones VML.
3. EN: Templates own the header and footer; every email inherits them live.
   ES: Las plantillas definen la cabecera y el pie; cada correo los hereda en vivo.
4. EN: Covered by 205 unit tests and end-to-end flows in Playwright.
   ES: Cubierto por 205 pruebas unitarias y flujos end-to-end en Playwright.

### Secciones

#### 1 · Texto

- **Antetítulo** — EN: The problem · ES: El problema
- **Título** — EN: Email HTML is stuck in 2005 · ES: El HTML de los correos sigue en 2005
- **Texto EN**

  Outlook for Windows renders mail with Word’s engine: no flexbox, no grid, barely any CSS, not even rounded buttons. Marketing emails end up either hand-written in tables or pasted from tools that produce fragile markup.

  At Zapping I built this proof of concept to answer a question: can a non-technical person design a campaign visually and still get HTML that survives every client? The answer had to be a friendly editor on top and a strict compiler underneath.

- **Texto ES**

  Outlook para Windows muestra los correos con el motor de Word: sin flexbox, sin grid, casi sin CSS, ni siquiera botones redondeados. Los correos de marketing terminan escritos a mano con tablas o pegados desde herramientas que generan un marcado frágil.

  En Zapping construí esta prueba de concepto para responder una pregunta: ¿puede una persona sin conocimientos técnicos diseñar una campaña de forma visual y aun así obtener HTML que funcione en todos los clientes de correo? La respuesta tenía que ser un editor amable por encima y un compilador estricto por debajo.

#### 2 · Imagen ancha o galería

| Imagen | Texto alternativo | Pie EN | Pie ES |
|---|---|---|---|
| `email-builder/email-designer.png` | El diseñador de correos: un botón seleccionado en el lienzo, con una barra flotante y sus propiedades en el inspector | Editing an email: the toolbar and inspector follow the selected block. | Editando un correo: la barra y el inspector siguen al bloque seleccionado. |

#### 3 · Texto

- **Antetítulo** — EN: Approach · ES: Cómo lo hice
- **Título** — EN: Four layers, one direction · ES: Cuatro capas, una sola dirección
- **Texto EN**

  - **Domain**: the document schema in Zod, ten typed commands, history and import/export. No DOM, no Vue.
  - **Compiler**: turns a document into email HTML, block by block.
  - **Editor**: a Pinia store, the canvas, an iframe bridge and the inspector.
  - **UI**: a small component library of my own, so the app stands on its own.

  Storage sits behind a contract. Today it is IndexedDB in the browser, but an API or a CMS can plug in without touching the editor.

- **Texto ES**

  - **Dominio**: el esquema del documento en Zod, diez comandos tipados, el historial y la importación y exportación. Sin DOM y sin Vue.
  - **Compilador**: convierte un documento en HTML de correo, bloque por bloque.
  - **Editor**: un store de Pinia, el lienzo, un puente con el iframe y el inspector.
  - **UI**: una pequeña librería de componentes propia, para que la app no dependa de nada externo.

  El almacenamiento está detrás de un contrato. Hoy es IndexedDB en el navegador, pero se puede conectar una API o un CMS sin tocar el editor.

#### 4 · Recuadro destacado

- **Antetítulo** — EN: Decision · ES: Decisión
- **Título** — EN: Every change is a command · ES: Todo cambio es un comando
- **Texto EN**

  The editor never mutates the document. It dispatches one of ten typed commands, which returns a new, validated document. Undo and redo (up to 100 steps, with a burst of typing counted as one) come almost for free, and rules like “a template must always keep its unsubscribe link” live in one place instead of in every button.

- **Texto ES**

  El editor nunca modifica el documento directamente. Envía uno de diez comandos tipados, que devuelve un documento nuevo y validado. Deshacer y rehacer (hasta 100 pasos, y una ráfaga de escritura cuenta como uno) salen casi gratis, y reglas como "una plantilla siempre debe tener su enlace para darse de baja" viven en un solo lugar en vez de en cada botón.

#### 5 · Texto con imagen al lado

- **Antetítulo** — EN: Compiler · ES: Compilador
- **Título** — EN: Same input, same bytes · ES: La misma entrada, los mismos bytes
- **Texto EN**

  The compiler builds nested tables with inline styles, a responsive media query, MSO conditionals and `v:roundrect` buttons for Outlook. It only accepts `https:` links and escapes every value a user typed.

  It is deterministic: the same document produces byte-for-byte identical HTML, checked against a golden file. Missing variables raise warnings, and export is blocked while the document has errors.

- **Texto ES**

  El compilador arma tablas anidadas con estilos en línea, una media query para pantallas chicas, condicionales MSO y botones `v:roundrect` para Outlook. Solo acepta enlaces `https:` y escapa cada valor que escribe el usuario.

  Es determinista: el mismo documento produce exactamente el mismo HTML, byte a byte, comparado contra un archivo de referencia. Las variables que faltan generan advertencias, y la exportación queda bloqueada mientras el documento tenga errores.

- **Imagen:** `email-builder/preview-mobile.png` — Alt: Vista previa en móvil del correo compilado

#### 6 · Texto con imagen al lado

- **Antetítulo** — EN: Canvas · ES: Lienzo
- **Título** — EN: Edit on top, never inside · ES: Editar encima, nunca adentro
- **Texto EN**

  The email is rendered inside an `iframe`, so its styles and the app’s never mix. A bridge draws selection, toolbars and insertion rails on an overlay layer and sends every change back to the store, so what you preview and export is exactly what the compiler produced.

  Templates and emails are separate documents: the template owns the header, footer and styles; an email only edits its content and inherits the rest live.

- **Texto ES**

  El correo se muestra dentro de un `iframe`, así sus estilos y los de la app nunca se mezclan. Un puente dibuja la selección, las barras y las guías para insertar en una capa superpuesta, y envía cada cambio al store, así lo que ves en la vista previa y lo que exportas es exactamente lo que produjo el compilador.

  Las plantillas y los correos son documentos separados: la plantilla define la cabecera, el pie y los estilos; un correo solo edita su contenido y hereda el resto en vivo.

- **Imagen:** `email-builder/template-designer.png` — Alt: Diseñador de plantillas con el panel de estilos y un espacio reservado para el contenido

#### 7 · Cifras

| Cifra EN | Qué mide EN | Cifra ES | Qué mide ES |
|---|---|---|---|
| 205 | unit and component tests | 205 | pruebas unitarias y de componentes |
| 10 | typed commands behind every edit | 10 | comandos tipados detrás de cada cambio |
| 0 | servers: it runs entirely in the browser | 0 | servidores: funciona entero en el navegador |

#### 8 · Texto

- **Antetítulo** — EN: What happened next · ES: Lo que pasó después
- **Título** — EN: From proof of concept to foundation · ES: De prueba de concepto a base de un proyecto
- **Texto EN**

  The proof of concept did its job: it became the base of a larger project. Afterwards I made this version stand on its own, replacing internal dependencies with my own UI library and keeping all data local, so it can be shown and run by anyone.

- **Texto ES**

  La prueba de concepto cumplió su objetivo: se convirtió en la base de un proyecto más grande. Después dejé esta versión independiente, reemplazando las dependencias internas por mi propia librería de UI y guardando todos los datos en el navegador, para que cualquiera pueda verla y correrla.
