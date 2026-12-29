---
description: Estándares de desarrollo frontend con Astro 5+, Tailwind CSS v4 y TypeScript estricto
globs: ['src/**/*.{astro,ts,tsx,css}']
alwaysApply: false
---

# Reglas de Desarrollo Frontend (Astro + Tailwind CSS v4 + TypeScript)

## 1. Separación de Responsabilidades

- **Datos estructurados**: Los datos estáticos del perfil, capacidades técnicas, fortalezas operativas y trayectoria residen en `src/data/*.ts`. No incrustes listas de experiencia o tecnologías directamente en las plantillas `.astro`.
- **Casos de estudio y proyectos**: Gestionados mediante Markdown en `src/content/projects/*.md` y validados en compilación por el esquema Zod de `src/content.config.ts`.
- **Componentes UI**: Ubicados en `src/components/ui/`, puramente presentacionales, reutilizables y desacoplados de datos concretos.

## 2. Tratamiento de Activos Multimedia

- Procesa retratos y capturas desde `src/assets/` mediante `<Image />` o `<Picture />` de `astro:assets` con conversión a formatos modernos (`webp` / `avif`).
- Declara siempre `width`, `height` y un atributo `alt` descriptivo para garantizar `CLS = 0.00`.
- La imagen principal del Hero debe incluir `loading="eager"` y `fetchpriority="high"`; el resto de imágenes bajo el pliegue usarán `loading="lazy"` y `decoding="async"`.

## 3. Tailwind CSS v4 y Tipografía

- Configura tokens semánticos mediante `@theme` y variantes en `src/styles/global.css` sin archivos `tailwind.config.*` heredados.
- Emplea exclusivamente las tipografías autoalojadas con `@fontsource`:
  - Interfaz y lectura: `@fontsource/inter`
  - Notación técnica, comandos, puertos y badges: `@fontsource/jetbrains-mono`
- Evita bloques `<style>` ad-hoc cuando las utilidades atómicas y variables de tema resuelvan el diseño.

## 4. Rigor TypeScript

- Prohibido usar `any` explícito o implícito. Exporta e importa contratos tipados desde `src/data/` o `src/content.config.ts`.
- Tipa exhaustivamente las propiedades de cada componente `.astro`:
  ```typescript
  interface Props {
    title: string;
    description?: string;
  }
  const { title, description } = Astro.props;
  ```
