---
description: Estándares de desarrollo frontend Neo-Hardware con Astro 5+, Tailwind CSS v4 y TypeScript estricto
globs: ['src/**/*.{astro,ts,tsx,css}']
alwaysApply: false
---

# Reglas de Desarrollo Frontend (Astro + Tailwind CSS v4 + Design System Neo-Hardware)

## 1. Separación de Responsabilidades y Navegación

- **Datos estructurados**: Los datos estáticos del perfil, capacidades técnicas, flujo operativo y trayectoria residen en `src/data/*.ts`. No incrustes listas de experiencia o tecnologías inventadas directamente en las plantillas `.astro`.
- **Casos de estudio y proyectos**: Gestionados mediante Markdown en `src/content/projects/*.md` y validados en compilación por el esquema Zod de `src/content.config.ts`.
- **Componentes UI**: Ubicados en `src/components/ui/`, reutilizables, accesibles por teclado y alineados con la estética táctil industrial (biseles sutiles, superficies rebajadas `surface-well` y pulsadores `.btn-tactile`).
- **Transiciones con `<ClientRouter />`**: Todos los scripts interactivos en cliente deben inicializarse de forma idempotente (o mediante `astro:page-load` / Custom Elements) para funcionar tanto en la carga inicial como tras navegaciones suaves entre rutas.

## 2. Sistema Visual Neo-Hardware y Prohibiciones v1

- **Tokens semánticos en `src/styles/global.css`**: Configura variables mediante `@theme` sin archivos `tailwind.config.*`:
  - Lienzo Light-First: `--color-canvas-stone` (`#F2F1EC`), `--color-surface-paper` (`#FFFFFF`), `--color-surface-well` (`#E6E4DC`), `--color-border-hairline` (`#D4D1C7`), `--color-ink-primary` (`#161618`), `--color-ink-secondary` (`#52525B`).
  - Acentos industriales: `--color-signal` (`#FF4D00`, hover `#E04300`, variante texto AA `#B83300` sobre fondos claros), `--color-electric` (`#2563EB`), y `--color-led` (`#16A34A`, reservado exclusivamente para micro-LEDs de disponibilidad y estado online).
  - Bloques Anodizados Oscuros (`#141416` / `#1E1E22` / `#101012` / `#2E2E35`): Aplicados al Rack del HomeLab y al Footer en modo claro, y como paleta base al activar el modo oscuro `.dark`.
- **Erradicación de clichés v1**: Prohibido usar prefijos sci-fi (`01 //`, `SYS.TELEMETRY`, `ENDPOINT //`, `TRANSMISSION //`, `BLUEPRINT //`, `CASE //`), fondos azul marino con verde neón matrix, avatares circulares `AG` o SVGs decorativos sin función interactiva.

## 3. Tipografía Autoalojada y Activos Multimedia

- Emplea exclusivamente tipografías autoalojadas con `@fontsource` (subset `latin`):
  - Titulares e identidad (`--font-display`): `@fontsource/space-grotesk` (500, 600, 700) con `letter-spacing: -0.03em`.
  - Cuerpo e interfaz (`--font-sans`): `@fontsource/plus-jakarta-sans` (400, 500, 600).
  - Telemetría, comandos, puertos, relojes y badges (`--font-mono`): `@fontsource/jetbrains-mono` (400, 500, 600).
- Procesa imágenes desde `src/assets/` con `<Image />` o `<Picture />` declarando siempre `width`, `height` y `alt` descriptivo (`CLS = 0.00`). El retrato/visual principal del Hero lleva `loading="eager"` y `fetchpriority="high"`.

## 4. Rigor TypeScript e Islas Nativas

- Prohibido usar `any` explícito o implícito y prohibido instalar React, Vue, Framer Motion o GSAP.
- Resuelve las micro-interacciones (interruptor RRHH/IT, selector de 4 fases de incidencia, micro-demos Netwatch/LogLens, Quick-View Drawer, Rack HomeLab, acordeón y paleta `Ctrl + K`) con TypeScript/JS estándar encapsulado y atributos ARIA completos.
