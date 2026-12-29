---
description: Reglas de Accesibilidad (WCAG 2.1 AA), SEO Técnico y Presupuestos de Rendimiento y Seguridad
globs: ['src/**/*.{astro,html}', 'public/**/*']
alwaysApply: false
---

# Reglas de Calidad: SEO Técnico, Accesibilidad y Rendimiento

## 1. Accesibilidad Universal (WCAG 2.1 Nivel AA)

- **Jerarquía de encabezados**: Cada página tiene un único `<h1>` y desciende sin saltos (`<h2>` -> `<h3>`) independientemente del tamaño visual.
- **Semántica HTML5**: Usa landmarks nativos (`<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, `<footer>`, `<dialog>`) e incluye enlace inicial de salto al contenido principal accesible por teclado.
- **Teclado, ARIA y foco**: Todo control interactivo (interruptor de perspectiva, `role="tablist"` de incidencias, nodos/filtros de micro-demos, blades del rack, acordeones, Quick-View Drawer y `Ctrl + K`) debe operar íntegramente con teclado (`Tab`, `ArrowLeft`/`ArrowRight`, `Home`/`End`, `Escape`), gestionar focus trap en diálogos modales y mostrar un anillo `:focus-visible` nítido en modo claro y oscuro.
- **Contraste industrial verificado**: Contraste mínimo `4.5:1` en texto normal y `3.0:1` en controles gráficos/UI en ambos temas. Sobre superficies Naranja Señal (`#FF4D00`), usa tinta oscura Grafito (`#161618`, ratio `5.43:1`) para texto normal; para texto de acento naranja sobre fondos claros (`#F2F1EC` / `#FFFFFF`), usa el tono calibrado de alto contraste (`#B83300`, ratio `>= 4.7:1`).
- **Movimiento reducido**: Respeta `@media (prefers-reduced-motion: reduce)` desactivando desplazamientos suaves, pulsos de LED y transiciones mecánicas no esenciales.

## 2. SEO Semántico y Metadatos

- Centraliza metadatos en `BaseLayout.astro`: `title`, `description`, `charset`, `viewport`, `theme-color` (`#F2F1EC` claro / `#141416` oscuro) y URL `canonical` derivada de `Astro.site` y `Astro.url.pathname`.
- Incluye etiquetas Open Graph y Twitter Card (`summary_large_image`) coherentes con `docs/02` y datos estructurados JSON-LD (`schema.org` tipo `Person` / `SoftwareSourceCode`).
- Mantén `sitemap-index.xml` generado en build mediante `@astrojs/sitemap` y `public/robots.txt` actualizado.

## 3. Rendimiento y Seguridad

- **Presupuestos**: `CLS = 0.00`, `LCP <= 1.2s`, `INP <= 50ms`, transferencia inicial `< 150 KB` (comprimida), Lighthouse >= 96 en Performance y 100 en Accessibility / Best Practices / SEO.
- **Cero terceros bloqueantes**: Prohibido cargar scripts, analíticas con cookies o fuentes desde CDNs externas.
- **Enlaces externos y cabeceras**: Todo enlace a dominio externo con `target="_blank"` debe llevar `rel="noopener noreferrer"`. Mantén las políticas CSP y cabeceras defensivas en `public/_headers`.
