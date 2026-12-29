# **03 \- Arquitectura Técnica, Optimización y Reglas para Antigravity**

Documento de especificación arquitectónica, diseño de sistemas, control de calidad y gobernanza modular para agentes autónomos (Google Antigravity). Dirigido a la construcción y mantenimiento del sitio web profesional de Andrés González (Agonzalez).

# **1\. Decisión de Arquitectura y Stack Tecnológico (ADR-001)**

## **Contexto y Planteamiento del Problema**

El sitio web personal y técnico de Andrés González debe funcionar como su principal tarjeta de presentación ingenieril, reflejando rigurosidad técnica, pragmatismo y rendimiento de nivel de producción. Los requisitos primarios abarcan:

* Carga prácticamente instantánea y retención máxima en métricas Core Web Vitals.  
* Accesibilidad garantizada (WCAG 2.1 AA) e indexabilidad impecable mediante SEO semántico.  
* Coste de infraestructura y mantenimiento nulo o ultra-reducido.  
* Modelo de actualización trivial donde la inclusión de experiencia o estudios de caso se base en ficheros fuertemente tipados.  
* Capacidad de evolución fluida hacia i18n (español/inglés) y publicación de artículos técnicos en etapas posteriores.

## **Tecnologías Seleccionadas**

* **Generador de Sitios / Framework Núcleo: Astro 5+**  
  * *Modo de Renderizado:* Static Site Generation (SSG). Compilación pura a HTML estático en tiempo de build.  
  * *Arquitectura de Islas (Islands Architecture):* Desacoplamiento radical del JavaScript. Ningún bundle JS se envía al cliente salvo en componentes interactivos aislados (selector de tema, filtros específicos de proyectos, acción de copia al portapapeles).  
  * *Content Collections:* Tipado y validación en tiempo de compilación con esquemas Zod nativos.  
* **Lenguaje: TypeScript 5+ (Strict Mode)**  
  * Flags obligatorios: `strict: true`, `noImplicitAny: true`, `strictNullChecks: true`.  
  * Tipado exhaustivo de estructuras de datos (trayectoria, perfil, competencias, proyectos).  
* **Motor de Estilos: Tailwind CSS v4**  
  * Integración moderna con soporte nativo de variables CSS (`@theme`), purga de estilos en build y generación CSS atómica de huella mínima.  
* **Gestor de Paquetes: pnpm**  
  * Determinismo garantizado a través de `pnpm-lock.yaml`, enlace por enlaces duros (content-addressable storage) e instalación ultrarrápida en entornos locales y pipelines de CI.  
* **Plataforma de Alojamiento y Despliegue: Cloudflare Pages (Alternativa: GitHub Pages)**  
  * Red de distribución global perimetral (Anycast Edge CDN).  
  * Soporte nativo para cabeceras HTTP de seguridad declaradas en `public/_headers`.  
  * Previews inmutables por cada Pull Request.  
  * Métricas de tráfico perimetral sin cookies ni scripts de rastreo de terceros.

## **Justificación Técnica: Astro frente a SPAs Complejas (React / Next.js)**

* **Cero JavaScript de Hidratación:** Las SPAs convencionales (como Create React App o Next.js con Server Components pesados) fuerzan la descarga y ejecución de un runtime que compite por el hilo principal del navegador. Astro entrega 0 kB de JavaScript por defecto, minimizando la latencia de entrada y garantizando un First Input Delay (FID) / Interaction to Next Paint (INP) inferior a 50 ms.  
* **Rendimiento LCP:** La entrega de un árbol HTML estático renderizado desde el Edge garantiza un Largest Contentful Paint (LCP) inferior a 1.0 s sobre redes móviles estándar.  
* **Mantenibilidad Desacoplada:** La adición de un nuevo proyecto no requiere modificar componentes funcionales ni esquemas de base de datos; consiste en añadir un archivo Markdown/MDX validado frente a un esquema Zod estricto.  
* **Escalabilidad Futura:** Astro 5 incorpora soporte nativo para internacionalización (`i18n`) mediante enrutamiento declarativo y colecciones polimórficas, asegurando una transición sin fricción a versiones multilenguaje o blogs técnicos.

# **2\. Estructura Escalable del Repositorio**

La arquitectura de carpetas separa responsabilidades de infraestructura, gobernanza de agentes, diseño visual y gestión de datos.

```
/
├── .agents/
│   ├── rules/
│   │   ├── frontend-astro.md
│   │   ├── seo-a11y-perf.md
│   │   └── quality-git.md
│   └── skills/
│       └── new-project-case-study/
│           └── SKILL.md
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── docs/
│   ├── adr/
│   │   └── 001-stack-astro-tailwind.md
│   ├── cv-raw-data.md
│   └── brand-guidelines.md
├── public/
│   ├── _headers
│   ├── robots.txt
│   ├── favicon.svg
│   └── cv-andres-gonzalez.pdf
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── MobileNav.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Experience.astro
│   │   │   ├── ProjectsGrid.astro
│   │   │   ├── SkillsMatrix.astro
│   │   │   ├── Homelab.astro
│   │   │   └── Contact.astro
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── Badge.astro
│   │       ├── Card.astro
│   │       ├── ThemeToggle.astro
│   │       └── CopyEmail.astro
│   ├── content/
│   │   ├── config.ts
│   │   └── projects/
│   │       ├── homelab-infrastructure.md
│   │       ├── secure-cloud-migration.md
│   │       └── automated-ci-cd-platform.md
│   ├── data/
│   │   ├── profile.ts
│   │   ├── experience.ts
│   │   ├── skills.ts
│   │   └── softSkills.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ProjectLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── proyectos/
│   │   │   └── [slug].astro
│   │   ├── cv.astro
│   │   └── 404.astro
│   └── styles/
│       └── global.css
├── tests/
│   └── e2e/
│       ├── navigation.spec.ts
│       ├── theme-toggle.spec.ts
│       └── accessibility.spec.ts
├── AGENTS.md
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
├── playwright.config.ts
├── tailwind.config.mjs
└── tsconfig.json
```

# **3\. Parámetros y Presupuestos de Optimización**

## **Presupuestos Técnicos Estrictos (Performance Budgets)**

| Métrica / Dimensión | Objetivo / Límite Técnico | Estrategia de Mitigación / Cumplimiento |
| :---- | :---- | :---- |
| **LCP (Largest Contentful Paint)** | \<= 1.2 segundos | Optimización de activos mediante `astro:assets`, precarga y `fetchpriority="high"` en la imagen principal del Hero. |
| **CLS (Cumulative Layout Shift)** | 0.00 (Inamovible) | Reserva obligatoria de relación de aspecto (`aspect-ratio`), dimensiones fijas `width`/`height` en imágenes e iconos. Fuentes autoalojadas con fallback coincidente. |
| **INP (Interaction to Next Paint)** | \<= 50 milisegundos | Cero JS en el hilo principal durante la carga. Aislamiento de interactividad en componentes atómicos. |
| **TTFB (Time to First Byte)** | \<= 200 milisegundos | Despliegue en red Anycast Edge CDN con caché estática inmutable (`Cache-Control: public, max-age=31536000, immutable`). |
| **Lighthouse Performance** | \>= 98 | Ausencia de scripts de terceros bloqueantes y CSS purgado al 100%. |
| **Lighthouse Accessibility** | 100 | Estructura semántica estricta, contraste WCAG AA validado, navegación por foco visible. |
| **Lighthouse Best Practices** | 100 | Cabeceras de seguridad CSP, HTTPS forzado, sin librerías obsoletas ni fallos en consola. |
| **Lighthouse SEO** | 100 | Datos enriquecidos Open Graph, metadatos canónicos dinámicos y JSON-LD Schema.org. |

## **Optimización de Activos Multimedia**

* Todas las imágenes deben residir en `src/assets/` y ser renderizadas mediante `<Image />` o `<Picture />` de `astro:assets`.  
* Formatos objetivo: Conversión automática a formatos modernos `AVIF` y `WebP`.  
* Imagen LCP (Hero): Definir obligatoriamente `loading="eager"` y `fetchpriority="high"`.  
* Resto de recursos visuales: `loading="lazy"`, `decoding="async"` e inclusión mandatoria de textos alternativos descriptivos (`alt`).

## **Tipografías y Control de Renderizado (Anti-FOUC)**

* Integración mediante paquetes de fuentes autoalojadas (`@fontsource/inter`, `@fontsource/jetbrains-mono`).  
* Declaración de propiedad `font-display: swap` en CSS. Se prohíbe la inclusión de enlaces externos hacia `fonts.googleapis.com` o CDNs de terceros para proteger la privacidad del usuario y eliminar llamadas DNS bloqueantes.  
* Control del Flash of Unstyled Content (FOUC) en el modo oscuro mediante script síncrono inline bloqueante en el `<head>` antes del renderizado del body:

```
<script is:inline>
  const theme = (() => {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
      return localStorage.getItem('theme');
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  })();
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
</script>
```

## **Accesibilidad (WCAG 2.1 Nivel AA)**

* Contraste cromático mínimo de 4.5:1 para texto normal y 3.0:1 para componentes de interfaz y texto a gran escala frente al fondo.  
* Enlace de salto inicial accesible por teclado: `<a href="#main-content" class="sr-only focus:not-sr-only">Saltar al contenido principal</a>`.  
* Elementos interactivos sin texto visible (ej. botones de conmutación de tema o enlaces sociales con iconos SVG) deben incorporar atributos `aria-label` descriptivos.  
* Respeto a las preferencias del sistema mediante la regla `@media (prefers-reduced-motion: reduce)` para desactivar transiciones o animaciones de scroll suave.

## **Seguridad y Cabeceras HTTP (`public/_headers`)**

Implementación estricta de mitigación frente a ataques XSS, Clickjacking e inyección de datos:

```
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self';
```

# **4\. Buenas Prácticas de Ingeniería, Calidad y CI/CD**

## **Convenciones de Control de Versiones**

* Flujo de desarrollo: Trunk-based development asistido por ramas de funcionalidad corta:  
  * `feat/[nombre-funcionalidad]`  
  * `fix/[nombre-incidencia]`  
  * `perf/[area-optimizada]`  
  * `docs/[seccion-documentacion]`  
* Formato de mensajes de confirmación: **Conventional Commits**:  
  * `feat: add technical projects grid and zod collection schema`  
  * `fix: correct color contrast ratio on dark mode badges`  
  * `perf: preload hero profile asset with high priority`  
  * `chore: update pnpm dependencies and lockfile`

## **Verificación Estática Local**

El pipeline local debe ejecutarse previo a cualquier integración:

1. `pnpm run check`: Ejecución conjunta de `astro check` y `tsc --noEmit` para comprobar tipos y templates.  
2. `pnpm run lint`: Validación de reglas sintácticas y de accesibilidad con ESLint (`eslint-plugin-astro`, `eslint-plugin-jsx-a11y`).  
3. `pnpm run format`: Formateo de código unificado mediante Prettier (`prettier-plugin-astro`, `prettier-plugin-tailwindcss`).

## **Pipeline de Integración Continua (`.github/workflows/ci.yml`)**

```
name: CI Suite

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  validate:
    name: Lint, Typecheck and Build
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install pnpm
        uses: pnpm/action-setup@v3
        with:
          version: 9
          run_install: false

      - name: Get pnpm Store Path
        id: pnpm-store
        shell: bash
        run: echo "STORE_PATH=$(pnpm store path --silent)" >> $GITHUB_OUTPUT

      - name: Cache pnpm Store
        uses: actions/cache@v4
        with:
          path: ${{ steps.pnpm-store.outputs.STORE_PATH }}
          key: ${{ runner.os }}-pnpm-store-${{ hashFiles('**/pnpm-lock.yaml') }}
          restore-keys: |
            ${{ runner.os }}-pnpm-store-

      - name: Install Dependencies
        run: pnpm install --frozen-lockfile

      - name: Typecheck and Astro Verification
        run: pnpm run check

      - name: Run Linters
        run: pnpm run lint

      - name: Static Build
        run: pnpm run build

      - name: Install Playwright Browsers
        run: pnpm exec playwright install --with-deps chromium

      - name: Run E2E Tests
        run: pnpm run test:e2e
```

# **5\. Plantillas Listas para Antigravity (Gobernanza Modular)**

## **Plantilla 1: `/AGENTS.md` (Regla Maestra Always-On)**

```
# AGENTS.md — Reglas Principales de Ingeniería para Andrés González (Agonzalez)

Eres el Ingeniero de Software Principal y Especialista en Performance encargado de desarrollar y mantener la web personal y técnica de Andrés González (Agonzalez).

## 1. Identidad y Propósito del Proyecto
- Construir un sitio web estático ultra-rápido, minimalista, accesible (WCAG 2.1 AA) e impecable a nivel de ingeniería.
- El perfil de Andrés combina rigor analítico, gestión operativa, infraestructura, automatización y desarrollo de software robusto.
- Toda la información mostrada sobre su experiencia, habilidades, proyectos y credenciales debe ser fidedigna a los documentos contenidos en `/docs/`.

## 2. Stack Tecnológico Mandatorio
- Framework: Astro 5+ en modo SSG (Static Site Generation).
- Tipado: TypeScript estricto. Prohibido el uso de `any` explícito o implícito.
- Estilos: Tailwind CSS v4. Uso de tokens semánticos y CSS modular.
- Colecciones: Astro Content Collections tipadas y validadas con Zod.
- Gestor de Paquetes: `pnpm` exclusivamente. Prohibido usar `npm` o `yarn`.
- Fuentes e Iconos: Autoalojados. Prohibido importar fuentes desde CDNs externas.

## 3. Filosofía Zero-JS y Rendimiento Inquebrantable
- El cliente debe recibir 0 kB de JavaScript por defecto.
- El uso de JavaScript en el cliente se restringe estrictamente a tres casos aislados: conmutador de tema oscuro/claro, copia al portapapeles y navegación móvil accesible.
- La conmutación de tema debe prevenir totalmente el FOUC mediante script síncrono inline en `<head>`.
- Core Web Vitals no negociables: LCP <= 1.2s, CLS = 0.00, INP <= 50ms, Lighthouse 100 en Accesibilidad, Prácticas y SEO.

## 4. Reglas Críticas y Prohibiciones Absolutas
1. PROHIBIDO inventar o alterar hitos de carrera, nombres de empresas o capacidades de Andrés González. Si falta información, solicítala o usa los fallbacks declarados en `src/data/`.
2. PROHIBIDO introducir dependencias pesadas (ej. frameworks CSS externos, UI libraries como React/Vue completas, librerías de animación complejas como Framer Motion o GSAP). Resuelve las interfaces con HTML nativo y transiciones Tailwind.
3. PROHIBIDO manipular estilos o scripts inline repetitivos. Utiliza componentes Astro reutilizables y clases atómicas.
4. PROHIBIDO realizar cambios de arquitectura sin documentar un ADR en `/docs/adr/`.

## 5. Flujo de Trabajo Obligatorio para Toda Tarea
1. **Planificar**: Describir los archivos a crear o modificar, dependencias estrictamente necesarias y verificación de contratos de tipos.
2. **Implementar**: Generar código modular, legible, documentado y tipado.
3. **Verificar**: Ejecutar `pnpm run check` (Astro check + TSC) y `pnpm run build` localmente antes de dar la tarea por concluida.
```

## **Plantilla 2: `/.agents/rules/frontend-astro.md`**

````
---
description: Estándares de desarrollo frontend con Astro, Tailwind CSS v4 y TypeScript
globs: ["src/**/*.{astro,ts,tsx,css}"]
alwaysApply: false
---

# Reglas de Desarrollo Frontend (Astro + Tailwind + TypeScript)

## 1. Separación de Responsabilidades
- **Datos Estructurados**: Los datos estáticos del perfil, habilidades y trayectoria residen en `src/data/*.ts`. Jamás hardcodear listas de habilidades o empresas directamente en las plantillas `.astro`.
- **Estudios de Caso y Proyectos**: Administrados a través de `src/content/projects/*.md` y validados por el esquema centralizado en `src/content/config.ts`.
- **Componentes UI**: Ubicados en `src/components/ui/`. Deben ser puramente presentacionales y desacoplados de la lógica de negocio.

## 2. Tratamiento de Activos Multimedia
- Toda imagen debe procesarse mediante el componente `<Image />` de `astro:assets`.
- Se requiere declarar explícitamente `width`, `height`, `alt` y `format` (preferencia WebP/AVIF).
- La imagen principal del hero debe portar `loading="eager"` y `fetchpriority="high"`. Todas las demás deben usar `loading="lazy"`.

## 3. Tailwind CSS v4 y Tipografía
- Emplear clases de utilidad respetando la escala tipográfica y la paleta cromática definida en `src/styles/global.css`.
- Utilizar fuentes locales importadas mediante paquetes `@fontsource`:
  - Sans: `@fontsource/inter`
  - Mono: `@fontsource/jetbrains-mono`
- No declarar selectores complejos en bloques `<style>` si pueden resolverse con utilidades de Tailwind.

## 4. Rigor TypeScript
- Exportar e importar interfaces desde `src/data/` o `src/content/config.ts`.
- Las props de los componentes `.astro` deben tiparse exhaustivamente mediante:
  ```typescript
  interface Props {
    title: string;
    description?: string;
  }
  const { title, description } = Astro.props;
````

````

### Plantilla 3: `/.agents/rules/seo-a11y-perf.md`

```markdown
---
description: Reglas y directrices de Accesibilidad (A11y), SEO y Presupuestos de Rendimiento
globs: ["src/**/*.{astro,html}", "public/**/*"]
alwaysApply: false
---

# Reglas de Calidad: SEO, Accesibilidad y Rendimiento

## 1. Accesibilidad Universal (WCAG 2.1 AA)
- Jerarquía de encabezados ininterrumpida: Cada vista cuenta con un único `<h1>`. Los subtítulos descienden lógicamente (`<h2>` -> `<h3>`). Prohibido saltar niveles por motivos visuales.
- Uso mandatorio de etiquetas semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`.
- Navegación por teclado completa: Todo elemento interactivo debe presentar un estado `:focus-visible` claramente discernible mediante anillo de foco (`focus-visible:ring-2 focus-visible:ring-offset-2`).
- Contraste de color mínimo de 4.5:1 en texto estándar en modos claro y oscuro.
- Atributos descriptivos `aria-label` en cualquier botón que carezca de texto visible.

## 2. SEO Semántico y Metadatos
- Implementar `<BaseHead />` en `src/layouts/BaseLayout.astro` conteniendo:
  - Meta tags estándar: `title`, `description`, `viewport`, `charset`.
  - Canonical URL dinámica generada mediante `Astro.site` y `Astro.url.pathname`.
  - Metadatos Open Graph y Twitter Cards completos con imágenes asociadas (`summary_large_image`).
  - Datos Estructurados JSON-LD (`schema.org`) para tipos `Person` y `WebSite`.

## 3. Presupuestos de Rendimiento
- CLS = 0.00: No provocar saltos de diseño. Reservar espacio de renderizado para bloques asíncronos.
- Scripts externos bloqueantes terminantemente prohibidos.
- Todo enlace saliente hacia dominios externos debe incluir `target="_blank"` y `rel="noopener noreferrer"`.
````

## **Plantilla 4: `/.agents/skills/new-project-case-study/SKILL.md`**

````
---
name: new-project-case-study
description: Añadir un nuevo estudio de caso técnico a las colecciones de proyectos de Andrés González validando esquema y consistencia.
---

# Skill: Creación de Estudio de Caso de Proyecto Técnico

Este procedimiento estandarizado debe ejecutarse cada vez que se requiera dar de alta un nuevo proyecto o estudio de caso en el portfolio.

## Paso 1: Validación del Esquema Zod
Verificar que los metadatos requeridos coincidan con la definición tipada en `src/content/config.ts`:
- `title`: string (máximo 70 caracteres)
- `description`: string (máximo 160 caracteres para meta description)
- `publishDate`: formato YYYY-MM-DD
- `featured`: boolean
- `tags`: string[]
- `problem`: string (resumen del desafío a resolver)
- `solution`: string (arquitectura o enfoque aplicado)
- `technologies`: string[]
- `softSkills`: string[] (competencias de gestión/liderazgo demostradas)
- `githubUrl`: string (opcional)
- `liveUrl`: string (opcional)

## Paso 2: Creación del Fichero de Contenido
Crear el archivo en `src/content/projects/[slug-descriptivo].md` siguiendo la estructura:

```markdown
---
title: "Título Descriptivo del Proyecto"
description: "Resumen técnico de alto impacto centrado en resultados."
publishDate: "2025-01-15"
featured: true
tags: ["DevOps", "Astro", "Cloudflare"]
problem: "Descripción clara del cuello de botella o problema técnico existente."
solution: "Arquitectura implementada para solventar la problemática con cero deuda técnica."
technologies: ["Astro", "TypeScript", "Tailwind CSS", "Docker"]
softSkills: ["Planificación Estratégica", "Gestión de Riesgos", "Documentación"]
githubUrl: "https://github.com/..."
liveUrl: "https://..."
---

## Desafío y Contexto
[Explicación contextual y requerimientos iniciales]

## Decisiones Técnicas y Arquitectura
[Razonamiento de ingeniería detrás de las decisiones tomadas]

## Implementación e Impacto Medible
[Métricas de rendimiento, reducción de costes o mejoras de estabilidad]
````

# **Paso 3: Validación y Build**

Ejecutar en la terminal:

1. `pnpm run check`  
2. `pnpm run build`

Corregir cualquier inconsistencia de tipado reportada por el compilador antes de confirmar cambios.

````

## 6. Plan de Ejecución Incremental (Sprints en Antigravity)

Para garantizar un ciclo de retroalimentación inmediato, control de calidad granular y trazabilidad absoluta, el desarrollo se divide en 6 iteraciones atómicas.

```text
[Iteración 0] ➔ [Iteración 1] ➔ [Iteración 2] ➔ [Iteración 3] ➔ [Iteración 4] ➔ [Iteración 5]
  Bootstrap       Base Layout    Data & Content   Core Sections    CV & Contact      Audit & Ship
  CI / Reglas     Tokens / A11y  Zod Schemas      Dynamic Pages    Form / Print      Prod Release
````

## **Iteración 0: Bootstrap del Repositorio, Gobernanza y CI Base**

* **Objetivo:** Disponer de una base de código vacía, reproducible, con herramientas de formateo, chequeo de tipos y directrices para agentes configuradas.  
* **Entregables:**  
  * Inicialización de proyecto Astro 5 vacío mediante `pnpm create astro@latest`.  
  * Instalación de dependencias: `typescript`, `tailwindcss`, `@tailwindcss/vite` (o plugin Astro correspondiente), `@fontsource/inter`, `@fontsource/jetbrains-mono`, `zod`.  
  * Creación del archivo maestro `AGENTS.md` y estructura modular `.agents/rules/*` y `.agents/skills/*`.  
  * Configuración de `.github/workflows/ci.yml`.  
  * Verificación de comandos `pnpm run check` y `pnpm run build`.  
* **Criterio de Aceptación:** Pipeline CI pasando en verde en GitHub Actions sobre repositorio limpio.

## **Iteración 1: BaseLayout, Sistema de Diseño y Anti-FOUC**

* **Objetivo:** Establecer la infraestructura visual global, soporte de tema oscuro/claro y componentes de maquetación estructurales.  
* **Entregables:**  
  * Archivo `src/styles/global.css` con variables CSS de temas, reset tipográfico e importación de fuentes locales.  
  * Componente `src/layouts/BaseLayout.astro` con metadatos base y script inline anti-FOUC en `<head>`.  
  * Componentes `Header.astro`, `Footer.astro` y selector accesible `ThemeToggle.astro`.  
  * Soporte de navegación por teclado y enlace accesible `#main-content`.  
* **Criterio de Aceptación:** Alternancia de modo claro/oscuro funcional en local sin parpadeo de pantalla al refrescar. CLS \= 0.00 en navegación inicial.

## **Iteración 2: Capa de Datos Tipada, Colecciones Zod y Secciones Principales**

* **Objetivo:** Definir la infraestructura de datos desacoplada y construir el bloque de impacto inicial.  
* **Entregables:**  
  * Definición de contratos TypeScript en `src/data/`: `profile.ts`, `skills.ts`, `experience.ts`, `softSkills.ts`.  
  * Configuración de `src/content/config.ts` estableciendo el esquema Zod de la colección `projects`.  
  * Componente `Hero.astro` con tipografía de alto impacto, llamada a la acción y avatar optimizado vía `astro:assets` (`fetchpriority="high"`).  
  * Sección "Cómo Trabajo" (`SoftSkills.astro`) visualizando competencias analíticas y metodológicas.  
* **Criterio de Aceptación:** Datos renderizados dinámicamente desde ficheros tipados sin errores de compilación TypeScript.

## **Iteración 3: Capacidades Técnicas, Grid de Proyectos y Páginas Dinámicas**

* **Objetivo:** Exponer la especialización técnica de Andrés y crear las fichas técnicas dinámicas.  
* **Entregables:**  
  * Sección `SkillsMatrix.astro` (capacidades técnicas agrupadas por dominio: Desarrollo, Cloud/DevOps, Sistemas).  
  * Sección `ProjectsGrid.astro` que consulta la colección `projects` de Astro filtrando elementos destacados.  
  * Bloque `Homelab.astro` documentando la infraestructura y servicios personales.  
  * Plantilla dinámica `src/pages/proyectos/[slug].astro` implementando `getStaticPaths()` y consumiendo `ProjectLayout.astro`.  
* **Criterio de Aceptación:** Generación estática exitosa de todas las rutas dinámicas individuales de proyectos; renderizado de Markdown semántico.

## **Iteración 4: Trayectoria Profesional, Vista Imprimible `/cv` y Contacto**

* **Objetivo:** Proporcionar la información cronológica formal, alternativa de descarga de CV y canal de comunicación directa.  
* **Entregables:**  
  * Sección `Experience.astro` estructurada como línea temporal semántica (`<ol>`).  
  * Ruta `src/pages/cv.astro` con estilos optimizados para impresión CSS (`@media print`) que ocultan navegación y muestran una versión textual limpia apta para exportación a PDF.  
  * Enlace accesible de descarga al documento estático `public/cv-andres-gonzalez.pdf`.  
  * Sección `Contact.astro` con botón interactivo `CopyEmail.astro` (notificación visual efímera accesible) y fallback `mailto:`.  
* **Criterio de Aceptación:** Vista de CV perfectamente legible y maquetada tanto en pantalla como en previsualización de impresión del navegador. Funcionalidad de portapapeles operativa con soporte de accesibilidad.

## **Iteración 5: Optimización Integral, Seguridad, Pruebas E2E y Despliegue**

* **Objetivo:** Validar presupuestos de rendimiento, blindar la seguridad del sitio y publicar en el entorno productivo.  
* **Entregables:**  
  * Configuración de `@astrojs/sitemap`, creación de `public/robots.txt` y metadatos JSON-LD.  
  * Creación del archivo de cabeceras seguras `public/_headers`.  
  * Pruebas de integración E2E con Playwright en `tests/e2e/` (validando navegación, conmutación de tema y ausencia de errores en consola).  
  * Ejecución de auditoría Lighthouse en entorno de staging confirmando métricas:  
    * Performance \>= 98  
    * Accessibility \= 100  
    * Best Practices \= 100  
    * SEO \= 100  
  * Configuración del despliegue final en Cloudflare Pages o GitHub Pages mediante GitHub Actions.  
* **Criterio de Aceptación:** Sitio desplegado en URL de producción, superando todos los checks del pipeline de CI/CD de forma determinista y sin intervención manual.

