---
description: Reglas de Accesibilidad (WCAG 2.1 AA), SEO Técnico y Presupuestos de Rendimiento y Seguridad
globs: ['src/**/*.{astro,html}', 'public/**/*']
alwaysApply: false
---

# Reglas de Calidad: SEO Técnico, Accesibilidad y Rendimiento

## 1. Accesibilidad Universal (WCAG 2.1 Nivel AA)

- **Jerarquía de encabezados**: Cada página tiene un único `<h1>` y desciende sin saltos (`<h2>` -> `<h3>`) independientemente del tamaño visual.
- **Semántica HTML5**: Usa landmarks nativos (`<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, `<footer>`) e incluye enlace inicial de salto al contenido principal accesible por teclado.
- **Teclado y foco**: Todo control interactivo debe ser operable con teclado y mostrar un anillo `:focus-visible` nítido en modo oscuro y claro.
- **Contraste y etiquetas**: Contraste mínimo `4.5:1` en texto normal y `3.0:1` en elementos gráficos/UI en ambos temas. Todo botón o enlace de solo icono requiere `aria-label` descriptivo; los estados dinámicos (como copiar correo) deben anunciarse con `aria-live="polite"`.
- **Movimiento reducido**: Respeta `@media (prefers-reduced-motion: reduce)` desactivando desplazamientos suaves y transiciones no esenciales.

## 2. SEO Semántico y Metadatos

- Centraliza metadatos en `BaseLayout.astro`: `title`, `description`, `charset`, `viewport`, URL `canonical` derivada de `Astro.site` y `Astro.url.pathname`.
- Incluye etiquetas Open Graph y Twitter Card (`summary_large_image`) coherentes con `docs/02` y datos estructurados JSON-LD (`schema.org` tipo `Person` / `WebSite`).
- Mantén `sitemap-index.xml` generado en build mediante `@astrojs/sitemap` y `public/robots.txt` actualizado.

## 3. Rendimiento y Seguridad

- **Presupuestos**: `CLS = 0.00`, `LCP <= 1.2s`, `INP <= 50ms`, Lighthouse >= 98 en Performance/SEO y 100 en Accessibility/Best Practices.
- **Cero terceros bloqueantes**: Prohibido cargar scripts, analíticas con cookies o fuentes desde CDNs externas.
- **Enlaces externos y cabeceras**: Todo enlace a dominio externo con `target="_blank"` debe llevar `rel="noopener noreferrer"`. Mantén las políticas CSP y cabeceras defensivas en `public/_headers`.
