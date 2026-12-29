# AGENTS.md — Gobernanza de Ingeniería para Agonzalez (Andrés González Fernández)

Este repositorio contiene la web profesional personal de Andrés González Fernández (marca técnica **Agonzalez**), enfocada en un perfil técnico híbrido: Soporte Técnico IT, Sistemas, Redes y Desarrollo Web (DAW).

## 1. Fuente de Verdad y Restricciones de Contenido

- **Fidelidad documental**: Toda experiencia laboral, formación, proyecto, métrica o competencia debe provenir exclusivamente de los documentos maestros en `/docs/` (`02 - Copywriting...` para datos reales y `04 - Rediseño Neo-Hardware...` para identidad visual y UX). Nunca inventes fechas, cargos, métricas ni tecnologías para evitar discrepancias con el CV real y canales oficiales (LinkedIn y GitHub).
- **Terminología y tono**: Utiliza siempre el estándar internacional **IT** (nunca "TIC") y mantén un tono sobrio, empírico y verificable en español profesional directo. Evita clichés vacíos y barras porcentuales de habilidad porque restan credibilidad técnica ante responsables de sistemas y reclutadores IT.
- **Privacidad personal**: No publiques número de teléfono particular, dirección postal exacta ni cláusulas genéricas de disponibilidad geográfica. Los únicos canales públicos autorizados son `agonzalez.develop@gmail.com`, LinkedIn, GitHub y la ubicación `Santiago de Compostela · Remoto` según `/docs/`.

## 2. Sistema Visual Neo-Hardware Industrial & Prohibiciones Visuales

- **Identidad Light-First & Bloques Anodizados**: Adopta el lienzo predominante Piedra Cálida (`#F2F1EC`), superficies `#FFFFFF` / `#E6E4DC`, tinta Grafito (`#161618`), acento primario Naranja Señal (`#FF4D00`), acento técnico Azul Eléctrico (`#2563EB`), micro-LED verde exclusivo de disponibilidad/estado (`#16A34A`) y bloques de contraste en Aluminio Anodizado Oscuro (`#141416`) reservados para el Rack del HomeLab y el Footer (además del modo oscuro completo opcional sin FOUC).
- **Prohibiciones visuales estrictas (erradicación v1)**: Quedan prohibidos los prefijos falsos de consola sci-fi (`01 //`, `SYS.TELEMETRY`, `ENDPOINT //`, `TRANSMISSION //`, `BLUEPRINT //`, `NODE.ACTIVE`), la paleta cliché azul marino + verde matrix (`#06090F`, `#0B132B`, `#10B981`), el avatar circular genérico con iniciales `AG`, los muros de texto densos en tarjetas de portada y los SVGs decorativos abstractos sin utilidad real.

## 3. Arquitectura e Interactividad Ligera sin Frameworks UI

- **Stack cerrado**: Astro 5+ en modo estático (`output: 'static'`) con `<ClientRouter />`, TypeScript `strict` (sin `any`), Tailwind CSS v4 (`@tailwindcss/vite`), Astro Content Collections validadas con Zod (`src/content.config.ts`) y `pnpm` como único gestor de paquetes.
- **Cero dependencias pesadas en cliente**: No introduzcas librerías de UI o animación en cliente (React, Vue, Framer Motion, GSAP) para preservar `Lighthouse >= 96`, `Accessibility = 100`, `CLS = 0.00`, `LCP <= 1.2s`, `INP <= 50ms` y carga inicial `< 150 KB`.
- **Piezas interactivas permitidas en JS nativo**: Toda la interactividad se resuelve con JavaScript estándar encapsulado y accesible por teclado para las 5 piezas Neo-Hardware (Hero Bento con interruptor `Modo RRHH` / `Modo Técnico IT` y reloj local `Europe/Madrid`, flujo táctil de incidencias en 4 pasos, proyectos con micro-demos vivas Netwatch/LogLens y Quick-View Drawer con focus trap, Rack interactivo del HomeLab y acordeón de trayectoria), junto con selector de tema sin FOUC, paleta `Ctrl + K`, copiado de correo, navegación móvil y formulario de contacto.
- **Privacidad y activos locales**: Las tipografías (`@fontsource/space-grotesk`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`) e imágenes (`src/assets/`) se sirven localmente sin CDNs ni rastreadores externos para garantizar cumplimiento RGPD sin banners de cookies.

## 4. Verificación Determinista y Control de Versiones

- Antes de cerrar cualquier cambio o iteración, ejecuta `bash scripts/check.sh` (que valida higiene del repositorio, `pnpm run check`, `pnpm run lint`, `pnpm run format:check`, `pnpm run build` y E2E/WCAG).
- Mantén los cambios atómicos siguiendo **Conventional Commits** (`feat:`, `fix:`, `perf:`, `docs:`, `chore:`). Si necesitas modificar una decisión arquitectónica base, documéntala previamente en `/docs/adr/`.
