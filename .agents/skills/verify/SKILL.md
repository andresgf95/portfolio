---
name: verify
description: Ejecuta la verificación determinista completa del portfolio de Agonzalez (tipos, lint, build estático y caso límite de contrato).
---

# Skill: Verificación Determinista del Repositorio (`verify`)

Ejecuta este procedimiento antes de dar por cerrada una iteración o funcionalidad relevante.

## 1. Camino Feliz (Suite Completa)

1. Ejecuta `bash scripts/check.sh` desde la raíz del repositorio.
2. Verifica que finaliza con código `0` superando:
   - Escaneo de higiene (ausencia de término desaconsejado `TIC` como acrónimo aislado en `src/` y ausencia de secretos).
   - `pnpm run check` (`astro check` + `tsc --noEmit`).
   - `pnpm run lint` (ESLint + `jsx-a11y`).
   - `pnpm run format:check` (Prettier).
   - `pnpm run build` y existencia de artefactos estáticos en `dist/index.html`, `dist/sitemap-index.xml` y `dist/_headers`.

## 2. Comprobación de Frontera / Fallo Controlado

Cuando modifiques esquemas en `src/content.config.ts`, contratos en `src/data/` o reglas de compilación:

1. Comprueba que los artefactos generados en `dist/` no inyectan bundles de frameworks no autorizados ni referencias a CDNs externas (`fonts.googleapis.com`, trackers).
2. Verifica que el estado del árbol de trabajo en Git queda limpio de artefactos temporales tras la prueba.
