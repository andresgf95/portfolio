# AGENTS.md — Gobernanza de Ingeniería para Agonzalez (Andrés González Fernández)

Este repositorio contiene la web profesional personal de Andrés González Fernández (marca técnica **Agonzalez**), enfocada en un perfil técnico híbrido: Soporte Técnico IT, Sistemas, Redes y Desarrollo Web (DAW).

## 1. Fuente de Verdad y Restricciones de Contenido

- **Fidelidad documental**: Toda experiencia laboral, formación, proyecto, métrica o competencia debe provenir exclusivamente de los documentos maestros en `/docs/`. Nunca inventes fechas, cargos, métricas ni tecnologías para evitar discrepancias con el CV real y canales oficiales (LinkedIn y GitHub).
- **Terminología y tono**: Utiliza siempre el estándar internacional **IT** (nunca "TIC") y mantén un tono sobrio, empírico y verificable. Evita clichés vacíos y barras porcentuales de habilidad porque restan credibilidad técnica ante responsables de sistemas y reclutadores IT.
- **Privacidad personal**: No publiques número de teléfono particular, dirección postal exacta ni cláusulas genéricas de disponibilidad geográfica. Los únicos canales públicos autorizados son `agonzalez.develop@gmail.com`, LinkedIn, GitHub y la ubicación en Santiago de Compostela / Remoto según `docs/`.

## 2. Arquitectura y Presupuesto Zero-JS

- **Stack cerrado**: Astro 5+ en modo estático (`output: 'static'`), TypeScript `strict` (sin `any`), Tailwind CSS v4 (`@tailwindcss/vite`), Astro Content Collections validadas con Zod (`src/content.config.ts`) y `pnpm` como único gestor de paquetes.
- **Cero dependencias pesadas en cliente**: No introduzcas librerías de UI o animación en cliente (React, Vue, Framer Motion, GSAP) para preservar 0 KB de hidratación base y cumplir los presupuestos Core Web Vitals (LCP <= 1.2s, CLS = 0.00, INP <= 50ms, carga inicial < 150 KB).
- **Islas de interactividad permitidas**: El JavaScript en cliente se limita a scripts nativos ligeros para conmutación de tema sin FOUC, filtrado de proyectos por categoría, copiado rápido de correo con estado accesible, navegación móvil y estado del formulario de contacto.
- **Privacidad y activos locales**: Las fuentes (`@fontsource/inter`, `@fontsource/jetbrains-mono`) e imágenes (`src/assets/`) se sirven localmente sin CDNs ni rastreadores externos para garantizar cumplimiento RGPD sin banners de cookies y evitar bloqueos DNS.

## 3. Verificación Determinista y Control de Versiones

- Antes de cerrar cualquier cambio o iteración, ejecuta `bash scripts/check.sh` (que valida higiene del repositorio, `pnpm run check`, `pnpm run lint`, `pnpm run format:check` y `pnpm run build`).
- Mantén los cambios atómicos y listos para integrarse siguiendo **Conventional Commits** (`feat:`, `fix:`, `perf:`, `docs:`, `chore:`). Si necesitas modificar una decisión arquitectónica base, documéntala previamente en `/docs/adr/`.
