# ADR-001: Arquitectura Estática Zero-JS con Astro 5, TypeScript Strict y Tailwind CSS v4

- **Estado:** Aceptado
- **Fecha:** 2026-12-29
- **Autor:** Andrés González Fernández (Agonzalez)

## Contexto

La web profesional de Andrés González debe actuar como punto de verdad técnico verificable para reclutadores IT, responsables de sistemas y colaboradores, demostrando rigor en rendimiento web, accesibilidad (WCAG 2.1 AA), privacidad sin cookies y mantenibilidad tipada.

## Decisión

1. **Astro 5 (`output: 'static'`) + Content Layer API con Zod (`src/content.config.ts`)**: compilación íntegra a HTML estático en tiempo de build con 0 KB de runtime de frameworks UI en cliente. Los proyectos se validan mediante esquemas Zod y los datos del perfil residen tipados en `src/data/*.ts`.
2. **TypeScript en modo `strict` (`noImplicitAny`, `strictNullChecks`, `noUncheckedIndexedAccess`)**: verificado de forma combinada con `astro check && tsc --noEmit`.
3. **Tailwind CSS v4 (`@tailwindcss/vite`) + Tokens Semánticos CSS**: configuración *CSS-first* en `src/styles/global.css` con soporte Dark-First sin FOUC y ratios de contraste WCAG 2.1 AA verificados automáticamente en modos oscuro y claro.
4. **Autoalojamiento tipográfico (`@fontsource` subset `latin`) y activos locales (`astro:assets` + `sharp`)**: elimina peticiones DNS/TLS a CDNs de terceros, garantiza cumplimiento RGPD sin banners de cookies y mantiene la carga inicial por debajo del presupuesto de 150 KB.
5. **Verificación determinista (`scripts/check.sh` + Playwright + Axe-core)**: auditoría continua de higiene terminológica ("IT", nunca "TIC"), tipos, lint, formato, compilación estática y pruebas E2E/accesibilidad sobre el bundle de producción.

## Consecuencias

- **Positivas:** TTFB y LCP mínimos en cualquier CDN Edge (Cloudflare Pages / GitHub Pages), coste operativo nulo, `CLS = 0.00`, privacidad íntegra y actualización trivial de proyectos y CV.
- **Compromisos:** La interactividad en cliente se mantiene deliberadamente acotada a scripts nativos ligeros (tema, filtrado de proyectos, copiado de correo, navegación móvil y feedback de contacto).
