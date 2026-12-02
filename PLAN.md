# PLAN — Portfolio de Fernando Garfella

> Documento de trabajo. Se actualiza marcando casillas conforme avanza la implementación.
> El plan completo con la justificación de cada decisión está en
> `~/.claude/plans/ahora-estas-en-el-lucky-toucan.md`.

**Estado global:** Fases 0 a 5 completadas · siguiente: Fase 6
**Última actualización:** 2026-12-02

---

## 0. Briefing

### Quién

Fernando Garfella — full-stack developer en Valencia. Técnico Superior en DAW + Ingeniería
Informática (UPV). Sin experiencia en empresa. Tres micro-SaaS con IA **en producción y con planes
de pago**, construidos en solitario.

### Objetivo

Portfolio que consiga entrevistas, con acabado de estudio de diseño (referencia: encargo de 10k €).

**El argumento del sitio:** no tiene experiencia laboral, pero tiene lo que casi ningún junior
tiene — tres productos vivos que cobran, hechos de punta a punta: idea, diseño, código, pasarela de
pago, despliegue y captación. Toda la estructura sirve a ese argumento. Sin secciones de relleno.

### Decisiones cerradas

| Tema        | Decisión                                                                                     |
| ----------- | -------------------------------------------------------------------------------------------- |
| Objetivo    | Empleo. Copy amplio de "desarrollador de producto", sin cerrarse a front/back                |
| Visual      | Editorial oscuro premium                                                                     |
| Acento      | Violeta eléctrico `#7C5CFF`                                                                  |
| Idioma      | Bilingüe ES/EN con selector                                                                  |
| Interacción | Medio-alta. Sin WebGL, sin librerías de animación                                            |
| Estructura  | Home + case study dedicado por proyecto                                                      |
| Contacto    | Formulario funcional con Resend → `fgarfella1@gmail.com`                                     |
| Incluye     | Trayectoria (formación), CV en PDF, stack visual, foto real                                  |
| **Excluye** | Blog · sección "cómo trabajo" · proyectos de aprendizaje (salvo los 3 demostrables de abajo) |
| Dominio     | Propio (nombre pendiente)                                                                    |

### Stack del proyecto

Next.js **16.2.12** · React **19.2.4** · Tailwind **v4** · TypeScript.
App router en la raíz (sin `src/`), typed routes activas, sin `tailwind.config`.

> ⚠️ **Next.js 16 tiene cambios de ruptura.** Ver `AGENTS.md` y consultar
> `node_modules/next/dist/docs/` antes de escribir código. Los que afectan a este proyecto están
> recogidos en el apéndice al final de este documento.

### Los tres productos

| #   | Producto                                                   | Qué hace                                                                                                                                                             | Planes                                                                           |
| --- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 01  | **CapyStudy** · [capystudy.com](https://capystudy.com)     | Convierte apuntes y diapositivas en material de estudio con IA: resúmenes, tests, preguntas abiertas corregidas por IA, flashcards 3D, rachas y ranking (CapyLeague) | Free (2 docs/mes) · Estudiante **4,99 €/mes**                                    |
| 02  | **FitCV** · [fitcv.tech](https://fitcv.tech)               | Análisis ATS de currículums con IA en 30 s: puntuación de compatibilidad, keywords que faltan y acciones priorizadas. Sin registro, el CV se borra al terminar       | Free (3/mes) · Premium **9 €/mes** · Premium Pro **19 €/mes**                    |
| 03  | **ReviewReply** · [reviewreply.es](https://reviewreply.es) | Respuestas a reseñas de Google con IA: 4 tonos, análisis de sentimiento, máx. 400 caracteres, multi-negocio y extensión de Chrome                                    | Free (10 créditos) · Starter **9 €/mes** · Growth **29 €/mes** · Agency a medida |

**Hilo conductor:** tres productos de IA con free tier, planes de pago y pasarela, lanzados en
solitario. Es lo que sostiene el titular.

### Titular

> **Kicker:** Desarrollador full-stack · Valencia, España
> **H1:** Diseño, construyo y lanzo _productos_ de principio a fin.
> _(«productos» en Instrument Serif itálica violeta)_
> **Sub:** Tres micro-SaaS con IA en producción. En solitario: de la idea al diseño, del código al
> despliegue y a las suscripciones.

### Reglas de contenido

1. **Cero cifras inventadas.** Las únicas métricas de uso del sitio son las de CapyStudy
   (+100 estudiantes activos · +1.000 exámenes · 4,9/5), porque ya son públicas en su propia web.
   FitCV y ReviewReply se presentan sin cifras de uso.
2. **Nada de empleos inventados.** La trayectoria son formación e hitos de lanzamiento.
3. Todo el copy vive en `content/` y `content/dictionaries/`. Cambiar textos nunca implica tocar
   componentes.

---

## Fase 0 — Preparación ✅

- [x] 0.1 Auditar el scaffold y las convenciones de Next.js 16
- [x] 0.2 Cerrar dirección de diseño, idioma, estructura y alcance con el usuario
- [x] 0.3 Extraer el contenido real de los tres productos
- [x] 0.4 Redactar este plan

---

## Fase 1 — Cimientos ✅

**Objetivo:** el sitio arranca bilingüe, con el sistema de diseño cargado y las rutas resolviendo.
**Verificación:** `/` redirige a `/es` o `/en` según el navegador; ambas cargan; `npm run build` pasa.

### 1.1 Dependencias y configuración

- [x] `npm i resend zod`
- [x] `next.config.ts` → `experimental: { viewTransition: true }`
- [x] `.env.example` versionado + `.env.local` local
      (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`)

### 1.2 Sistema de diseño (`app/globals.css`)

- [x] Tokens de color en `@theme` de Tailwind v4 (no hay `tailwind.config`)
- [x] Escala tipográfica fluida con `clamp()`
- [x] Capa base: fondo, selección violeta, `:focus-visible`, hairlines de retícula
- [x] Utilidades de animación bajo `@media (prefers-reduced-motion: no-preference)`

```
--color-ink-950 #08080A   fondo base        --color-fg      #ECECEF   texto
--color-ink-900 #0D0D10   superficie        --color-fg-dim  #8B8B96   secundario (5.9:1 → AA)
--color-ink-800 #141419   tarjetas          --color-accent  #7C5CFF   violeta
--color-line    rgba(255,255,255,.07)       --color-accent-soft #A78BFA
```

> Contraste: `accent` como texto pequeño no llega a AA sobre `ink-900`/`ink-800` (4.2–4.5:1). Para
> texto pequeño usar `accent-soft`; sobre botones violeta, texto `ink-950` (4.6:1).

Fuentes vía `next/font/google`: `Geist` (UI) · `Instrument_Serif` _italic_ (destacados) ·
`Geist_Mono` (etiquetas, numeración, precios).

### 1.3 Internacionalización

- [x] `proxy.ts` — ⚠️ **no** `middleware.ts`, renombrado en v16. Parser propio de
      `Accept-Language`, sin dependencias
- [x] `lib/dictionaries.ts` con `import 'server-only'`, `getDictionary()` y `hasLocale()`
- [x] `content/dictionaries/{es,en}.json`

### 1.4 Estructura de rutas

- [x] Crear `app/[lang]/layout.tsx` como **root layout** (`<html>` + `<body>`)
- [x] `generateStaticParams` → `[{lang:'es'},{lang:'en'}]` (sitio 100 % estático)
- [x] Borrar `app/layout.tsx` y `app/page.tsx` del scaffold
- [x] `app/[lang]/page.tsx` y `app/[lang]/not-found.tsx` mínimos

### 1.5 Contenido

- [x] `content/profile.ts` — bio, formación, stack, social, CV
- [x] `content/projects.ts` — los tres productos, copy ES + EN, planes, stack, enlaces

### Notas de la implementación

- Idioma por defecto (sin cabecera o sin `es`/`en`): `es`.
- `app/[lang]/[...rest]` hace que las URLs inexistentes usen el 404 localizado. Es la única ruta
  dinámica; `/es` y `/en` son estáticas. El texto del 404 necesita JavaScript para pintarse.
- Además de lo previsto: `server-only`, `typedRoutes: true` y arreglo de `npm run lint`
  (ESLint 9 + `eslint-config-next` 16.2.12).
- `npm audit` marca como crítica la versión de `next` instalada: valorar la actualización.

---

## Fase 2 — Primitivas y chrome ✅

**Objetivo:** el marco del sitio y las piezas reutilizables de interacción.
**Verificación:** navegación entre `/es` y `/en` conserva la ruta; todo accesible con Tab.

### 2.1 Primitivas UI (`components/ui/`)

- [x] `Reveal` — entrada al viewport con `IntersectionObserver`, estado final visible por defecto
- [x] `SplitText` — revelado por palabras con _stagger_
- [x] `Magnetic` — atracción sutil del cursor en los CTA
- [x] `Marquee` — cinta lenta del stack
- [x] `Kicker` — etiqueta mono de sección (`01 / TRABAJO`)
- [x] `LocalTime` — hora de Valencia en vivo, montada tras hidratar (evita desajuste SSR)
- [x] `CopyEmail` — copiar al portapapeles con estado _copiado_

### 2.2 Chrome global (`components/chrome/`)

- [x] `SkipLink`
- [x] `Nav` fija que se compacta al hacer scroll
- [x] `LocaleSwitcher` — reescribe el primer segmento con `usePathname()`
- [x] `ScrollProgress` — barra violeta de 2 px
- [x] `Grain` — overlay `feTurbulence`, `opacity:.035`, `mix-blend-mode:overlay`
- [x] `Cursor` — punto + anillo; solo con `(pointer:fine)` y sin `prefers-reduced-motion`
- [x] `Footer`
- [x] Ensamblar todo en `app/[lang]/layout.tsx` + `data-scroll-behavior="smooth"` en `<html>`

### Notas de la implementación

- `Reveal` solo oculta (`data-reveal="pending"`) lo que está fuera de pantalla tras hidratar; sin JS o con reduced-motion todo se ve.
- `Cursor` oculta el cursor del sistema únicamente cuando se activa (`html[data-cursor="on"]`).
- **Header actualizado:** enlaces Trabajo · Más proyectos · Sobre mí, botón CTA «Hablemos» (→ `#contact`; pasará a _Descargar CV_ si se prefiere cuando exista el PDF), resaltado de la sección activa con `IntersectionObserver` (solo en la home, `aria-current="location"`) y menú hamburguesa por debajo de 768 px (`aria-expanded`/`aria-controls`, Escape lo cierra y devuelve el foco, se cierra al navegar). No se ha probado en navegador.
- Nav y Footer reciben sus textos del diccionario (`nav`, `footer`); los enlaces apuntan a `#work`, `#about` y `#contact`, que se crean en la Fase 3. `<main id="main">` es el destino del `SkipLink`.
- `npm run lint` y `npm run build` pasan. Pendiente de comprobar a mano en navegador: Tab, cambio de idioma y cursor.

---

## Fase 3 — Home ✅

**Objetivo:** la página que decide si siguen leyendo.
**Verificación:** responsive 360→2560 px; legible sin JS; sin animaciones con reduced-motion.

- [x] 3.1 **Hero** — titular a `clamp(3rem,11vw,9rem)`, spotlight que sigue al cursor vía
      `--mx/--my` en `requestAnimationFrame`, píldora de disponibilidad con punto pulsante y hora
      local, CTAs _Ver proyectos_ / _Descargar CV_
- [x] 3.2 **Tira de datos** — solo hechos verificables, en mono
- [x] 3.3 **Work** — tres filas editoriales numeradas con hairlines; en hover, preview anclada al
      cursor y desplazamiento en X del título; en táctil degrada a tarjetas con imagen visible
- [x] 3.4 **About** — retrato real a dos columnas contra la retícula
- [x] 3.5 **Trayectoria** — timeline: DAW → UPV → lanzamiento de cada producto
- [x] 3.6 **Stack** — Frontend / Backend / Herramientas en píldoras + marquee
- [x] 3.7 **Contact** — email gigante con _copiar_, GitHub, LinkedIn

### Notas de la implementación

- Componentes en `components/home/`; textos nuevos en los diccionarios (`facts`, `work`, `about`, `journey`, `stack`, `contact`).
- **Hero:** el botón _Descargar CV_ solo aparece cuando `profile.cv[lang]` no es `null` (pendiente nº 5).
- **Work:** la preview del hover es tipográfica (nombre, enlace y planes), sin imagen, porque aún no hay capturas (pendiente nº 6). Las filas enlazan a `/{lang}/work/{slug}`, que se crea en la Fase 4 (hasta entonces dan 404 localizado).
- **About:** el retrato es un placeholder con el monograma "fg" (pendiente nº 4).
- **Trayectoria:** la formación va primero y sin fechas (no hay confirmadas); los lanzamientos se ordenan por año provisional.
- **Stack:** los grupos sin elementos no se pintan (pendiente nº 9).
- **Más proyectos (añadido):** sección secundaria `components/home/MoreProjects.tsx` con `content/labs.ts`: SubTracker, Excalidraw Mini y YouTube Video Downloader. Tarjeta con descripción, stack (extraído de su `package.json`/código) y enlaces; sin case study. Los kickers de la home pasan a 01–06. **Pendiente:** URLs de demo (ahora `null`, no se pinta el enlace) y confirmar el repo de excalidraw-mini (URL supuesta; no tiene remoto git local) y la descripción de "tiempo real".
- La tira de datos son cuatro hechos verificables (3 productos en producción, 3 con planes de pago, 1 desarrollador, Valencia). Sin cifras de uso.
- `npm run lint` y `npm run build` pasan. Pendiente de revisar a mano: responsive 360→2560 px, reduced-motion y hover/táctil.

---

## Fase 4 — Case studies ✅

**Objetivo:** la pieza que sustituye a la experiencia laboral. Es lo más importante del sitio.
**Verificación:** las 6 rutas (3 productos × 2 idiomas) renderizan; el título morfea al navegar.

### 4.1 Ruta

- [x] `app/[lang]/work/[slug]/page.tsx` con `generateStaticParams` y `generateMetadata`
- [x] `params` es **siempre** una `Promise` en v16 → `const { lang, slug } = await props.params`

### 4.2 Narrativa (misma para los tres)

- [x] Problema → Enfoque → **Decisiones técnicas** (cada una con su porqué y la alternativa
      descartada) → **Modelo de negocio** → Estado actual → **Qué haría distinto**
- [x] `PricingStrip` con los planes reales: demuestra que el proyecto llega hasta el cobro, no
      hasta la demo
- [x] Barra lateral fija: rol, año, stack, enlaces Live ↗ / GitHub ↗
- [x] `NextProject` al pie

### 4.3 Transición

- [x] `<ViewTransition name={`project-${slug}`}>` (importado de `react`) en la fila de Work y en el
      `<h1>` del case study

### Notas de la implementación

- Contenido en `content/case-studies.ts` (ES + EN), con etiquetas en el diccionario (`case`). Las 6 rutas se generan estáticas y responden 200; un slug inexistente da 404.
- **Pendiente nº 1 (revisar con el autor):** los case studies están redactados a partir del código y la documentación de cada repo, no de tu relato. Solo se rellena _Alternativa descartada_ cuando el propio código la menciona; el resto de decisiones llevan solo el porqué. Los apartados _Qué haría distinto_ salen de limitaciones que el código ya reconoce (comentarios y TODOs).
- `Project.stack` rellenado desde los `package.json` de los tres repos (cubre el stack de las fichas del pendiente nº 9; el stack propio de la home sigue pendiente). `repoUrl` sigue en `null` hasta confirmar que son públicos (nº 8).
- `ViewTransition` con `name="project-{slug}"` en la fila de Work y en el `<h1>`. Comprobado el build y las rutas, **no** el morfeo visual en navegador.

---

## Fase 4b — Imágenes y vídeo de los proyectos (código listo · faltan archivos)

**Objetivo:** enseñar los productos funcionando, no solo describirlos.
**Verificación:** sin archivos, el sitio se ve exactamente igual que ahora; con archivos, nada rompe
CLS ni el objetivo de Lighthouse; el vídeo se detiene con `prefers-reduced-motion`.

### 4b.1 Modelo de datos

- [x] Tipo `Media` opcional en `content/projects.ts` (y en `content/labs.ts`):
      `{ type: "image" | "video", src, poster?, width, height, alt: Localized }`
- [x] Campos separados: `cover` (hero del case study, preview de Work, OG) y `gallery`
      (capturas ligadas a una decisión técnica)

### 4b.2 Componente

- [x] `components/ui/ProjectMedia` — `next/image` para imágenes (AVIF/WebP, `sizes`,
      `width`/`height` fijos para evitar CLS)
- [x] Vídeo: `<video muted loop playsinline preload="none">` con `poster`, carga perezosa por
      `IntersectionObserver`, `autoplay` solo si no hay `prefers-reduced-motion` (si lo hay, se
      queda el póster con botón de reproducir). Sin JS: póster estático
- [x] Marco consistente con el sistema de diseño (borde `line`, radio, `ink-800` de fondo)

### 4b.3 Dónde se usa

- [x] Hero del case study, bajo el `<h1>`
- [x] Preview del hover en Work (sustituye a la tipográfica; en táctil, imagen visible en la tarjeta)
- [ ] Capturas junto a cada decisión técnica
- [x] Miniatura en las tarjetas de _Más proyectos_
- [ ] Reutilizar `cover` como base de `opengraph-image` (Fase 6)

### 4b.4 Reglas y presupuesto

- Si falta el archivo, no se pinta nada y el diseño actual se mantiene.
- Solo capturas reales de las webs públicas, sin datos de usuarios ni de terceros. Nada de
  pantallas maquetadas.
- Vídeos de 5–15 s, MP4 y WebM, ≤ 1–2 MB cada uno, sin audio. Imágenes recortadas a 16:10.
- `alt` en ES y EN para cada pieza.

### 4b.5 Producción de los archivos (pendiente nº 6)

- [ ] Decidir quién las produce: el autor (ShareX / OBS) o capturas con el navegador integrado
      sobre las URLs públicas
- [x] Estructura creada en `public/` (con `.gitkeep`; se pueden borrar al añadir archivos):
      `projects/{slug}/` (`cover.webp`, `poster.webp`, `demo.mp4`, `demo.webm`, `shot-NN.webp`),
      `cv/` (`cv-es.pdf`, `cv-en.pdf`) y `me/` (`portrait.webp`). Nombres en minúsculas y con
      guiones. Los SVG del scaffold de Next se han eliminado
- [ ] Guardar los archivos reales en esas carpetas. Hecho hasta ahora (WebP calidad 82, < 50 KB cada uno):
      `capystudy/{cover,shot-01}.webp` + `logo.svg` · `fitcv/{cover,logo}.webp` ·
      `reviewreply/{cover,shot-01,logo}.webp`. Los PNG originales están en `source-media/` (en
      `.gitignore`, no se sirve ni se versiona)
- [ ] Faltan: vídeos, `cover` de los tres labs y, a ser posible, una captura del _resultado_ del
      análisis de FitCV. Descartada por incluir cifras no verificables (98 %, 3x, «#1»): la
      captura antigua de FitCV y la ilustración de marketing de ReviewReply (movidas a `source-media/`)

### Notas de la implementación (código)

- `content/media.ts` (tipo `Media`, helper `image()`), `components/ui/ProjectMedia.tsx` y `components/ui/VideoPlayer.tsx`. `Project` y `LabProject` aceptan `cover` y, el primero, `gallery`.
- El marco respeta la proporción real del archivo (sin recortes ni CLS); con `ratio` fuerza una fija y recorta desde arriba. En el hero del case study la imagen es `eager` con `fetchPriority="high"` (no `priority`, deprecado en v16).
- Work: la preview del cursor lleva la portada; en táctil la fila muestra la imagen. Case study: portada bajo el título y sección _Capturas_ con la galería. Más proyectos: miniatura solo si el lab tiene `cover`.
- Con `cover`: capystudy, fitcv y reviewreply. `gallery`: capystudy y reviewreply (1 captura). Sin archivo, no se pinta nada.
- **Capturas junto a cada decisión técnica: pendiente.** No hay capturas que ilustren una decisión concreta; la galería va como sección propia.
- **`VideoPlayer` sin probar**: aún no hay ningún vídeo. Reproduce solo al ser visible, pausa al salir, no arranca con reduced-motion y lleva botón play/pausa.
- **Nitidez:** `next/image` recomprime a calidad 75 por defecto (y en v16 solo sirve las calidades de `images.qualities`). Ahora `next.config.ts` permite `[75, 90]`, `ProjectMedia` y las filas de Work piden `quality={90}`, y los WebP se regeneraron desde `source-media/` a calidad 95 (48–78 KB). Para más nitidez, capturar a 2x y recortar a la zona relevante (el texto de una pantalla completa queda diminuto al reducirla).
- **Work:** la portada es ahora siempre visible en cada fila, completa y a su proporción original (sin recorte) (columna derecha en escritorio, bajo el texto en móvil) con zoom suave al hover. La preview del cursor solo muestra los planes.
- Reutilizar `cover` en `opengraph-image` queda para la Fase 6.

---

## Fase 5 — Formulario de contacto ✅

**Verificación:** envío correcto; errores por campo; honeypot rechazado; `pending` visible; sin
`RESEND_API_KEY` da error controlado sin romper el resto.

- [x] 5.1 `lib/actions.ts` — `'use server'`, validación Zod, honeypot + tiempo mínimo de relleno
- [x] 5.2 Envío con Resend
- [x] 5.3 Cliente con `useActionState(action, initialState)` → `[state, formAction, pending]`
- [x] 5.4 Accesibilidad: `aria-describedby` por campo, `aria-live="polite"` en el estado

### Notas de la implementación

- `lib/contact.ts` (esquema Zod y tipos, compartidos), `lib/actions.ts` (`sendContact`) y `components/home/ContactForm.tsx`, integrado en la sección Contacto. Textos en el diccionario (`form`).
- Los errores de validación viajan como códigos (`required`, `email`, `tooShort`, `tooLong`) y el cliente los traduce, así el servidor no depende del idioma.
- Antispam: honeypot y tiempo mínimo de 3 s. Si salta, la acción responde _éxito_ sin enviar nada. La marca de tiempo se añade en el cliente al enviar (React reinicia el formulario tras cada envío, así que un input oculto se perdería).
- Resend envía en texto plano, con `replyTo` al email del visitante. Remitente por defecto `onboarding@resend.dev`; con dominio propio, definir `CONTACT_FROM_EMAIL` (añadir a `.env.example` cuando se verifique el dominio).
- Sin `RESEND_API_KEY` o `CONTACT_TO_EMAIL` devuelve el error controlado `unavailable` y no rompe nada.
- Comprobado con un script contra la acción: honeypot, envío rápido, errores por campo y falta de clave. **No** probado: envío real con Resend (pendiente nº 7) ni el formulario en navegador (foco, lectores de pantalla).

---

## Fase 6 — Metadatos y SEO

- [ ] 6.1 `metadataBase` desde `NEXT_PUBLIC_SITE_URL`, `title.template`, `alternates.languages`
- [ ] 6.2 `opengraph-image.tsx` con `ImageResponse` de `next/og` — global y por proyecto
- [ ] 6.3 `sitemap.ts` y `robots.ts`
- [ ] 6.4 `app/icon.svg` — monograma "fg" violeta
- [ ] 6.5 JSON-LD `Person` con `sameAs` a GitHub y LinkedIn

---

## Fase 7 — Pulido y verificación

- [ ] 7.1 `prefers-reduced-motion`: sin animaciones y contenido completo
- [ ] 7.2 Recorrido completo con Tab, foco siempre visible
- [ ] 7.3 Responsive 360 / 768 / 1440 / 2560 px, sin desbordes horizontales
- [ ] 7.3b Con imágenes y vídeos cargados: sin CLS, vídeos detenidos con reduced-motion, pesos dentro de presupuesto
- [ ] 7.4 `npm run build` limpio (typed routes activas) + `npm run lint`
- [ ] 7.5 Lighthouse sobre `next start` — objetivo ≥ 95 en las cuatro categorías
- [ ] 7.6 `/sitemap.xml`, `/robots.txt` y las rutas `opengraph-image` devuelven contenido válido
- [ ] 7.7 Revisión final de copy: ninguna cifra fuera de las públicas de CapyStudy

---

## Pendiente del usuario

No bloquea el desarrollo — se usan valores por defecto que luego se sustituyen en un solo archivo.

| #   | Qué                                                           | Bloquea                        | Valor provisional                                         |
| --- | ------------------------------------------------------------- | ------------------------------ | --------------------------------------------------------- |
| 1   | **Problema técnico más difícil de cada producto**             | El corazón de los case studies | Redactado desde lo observable en cada web, a revisar      |
| 2   | Año de lanzamiento de cada producto                           | Timeline y fichas              | 2025 / 2026 estimados                                     |
| 3   | Nombre del dominio                                            | Metadatos, OG, sitemap         | `fernandogarfella.com` en variable de entorno             |
| 4   | Foto profesional → `public/`                                  | Sección About                  | Placeholder                                               |
| 5   | CV en PDF → `public/cv/`                                      | Botón de descarga              | Placeholder                                               |
| 6   | Capturas y vídeos cortos de los productos (ver Fase 4b)       | Previews y case studies        | Capturas de las webs públicas; sin ellos no se pinta nada |
| 7   | `RESEND_API_KEY`                                              | Envío real del formulario      | El form valida pero no envía                              |
| 8   | ¿Los repos de los SaaS son públicos?                          | Enlaces GitHub ↗               | Se omite el enlace si no                                  |
| 9   | Stack de cada producto y stack propio (backend, herramientas) | Fichas y sección Stack         | Vacío; en frontend, solo lo visible en este repo          |
| 10  | URL de LinkedIn y confirmar la de GitHub                      | Contacto y JSON-LD             | LinkedIn vacío; GitHub deducido del remoto                |

---

## Apéndice — Cambios de Next.js 16 que afectan a este proyecto

Verificados en `node_modules/next/dist/docs/`.

| Cambio                                                 | Implicación                                                       |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| `params` / `searchParams` son **siempre** `Promise`    | Sin acceso síncrono. `await props.params` en toda página y layout |
| `middleware.ts` → **`proxy.ts`**                       | Runtime `nodejs` fijo; `edge` no soportado                        |
| `priority` de `next/image` **deprecado**               | Usar `loading="eager"` + `fetchPriority="high"`                   |
| `next lint` **eliminado**                              | El script es `eslint` a secas                                     |
| Turbopack por defecto                                  | Una config `webpack` haría fallar el build                        |
| `scroll-behavior: smooth` ya no se fuerza              | Añadir `data-scroll-behavior="smooth"` en `<html>`                |
| `PageProps<'/ruta'>` / `LayoutProps<'/ruta'>` globales | Tipado de rutas sin importar nada                                 |
| View Transitions                                       | `experimental.viewTransition` + `ViewTransition` desde `react`    |
| Tailwind v4 sin `tailwind.config`                      | El tema se define en `@theme` dentro de `globals.css`             |
