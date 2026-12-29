---
name: new-project-case-study
description: Añadir o actualizar un estudio de caso técnico en la colección de proyectos de Andrés González validando el esquema Zod y la regla de evidencia estricta.
---

# Skill: Creación de Estudio de Caso de Proyecto Técnico

Ejecuta este procedimiento cada vez que se incorpore o actualice una ficha de proyecto en `src/content/projects/`.

## Paso 1: Verificar Fuente de Verdad y Esquema Zod

1. Comprueba que los datos del proyecto estén respaldados por la documentación de `/docs/` o información real proporcionada explícitamente por Andrés (sin métricas ni funcionalidades inventadas, y usando siempre "IT").
2. Revisa el contrato en `src/content.config.ts` y asegúrate de cubrir los cuatro bloques obligatorios de evidencia:
   - `title`: título conciso del proyecto (máximo 70 caracteres).
   - `description`: resumen técnico para listado y meta description (máximo 160 caracteres).
   - `category`: categoría funcional (ej. `"Redes & Web"`, `"Producto Web"`, `"Utilidades & IT"`, `"Producto Publicado"`).
   - `filterGroup`: agrupación de filtrado en cliente (`"sistemas-redes"` | `"desarrollo-web"` | `"automatizacion"`).
   - `status`: estado verificable del proyecto.
   - `featured`: booleano para destacar en la portada.
   - `order`: entero para ordenación determinista.
   - `problem`: brecha o fricción operativa real detectada.
   - `solution`: arquitectura o herramienta implementada.
   - `stack`: lista de tecnologías empleadas.
   - `demonstrates`: lista de competencias técnicas y operativas demostradas con evidencia.
   - `githubUrl` / `liveUrl`: URLs opcionales verificadas.

## Paso 2: Crear el Archivo Markdown

Crea `src/content/projects/[slug].md` con frontmatter tipado y desarrollo estructurado:

```markdown
---
title: 'Nombre del Proyecto'
description: 'Resumen sobrio y verificable orientado a impacto operativo.'
category: 'Redes & Web'
filterGroup: 'sistemas-redes'
status: 'Repositorio público y activo'
featured: true
order: 1
problem: 'Descripción precisa del problema operativo.'
solution: 'Solución técnica aplicada.'
stack: ['TypeScript', 'Node.js', 'Tailwind CSS']
demonstrates:
  - 'Competencia técnica verificable demostrada por la implementación.'
githubUrl: 'https://github.com/andresgf95'
---

## Contexto y Problema Operativo

Exposición clara del escenario real que motiva la herramienta.

## Arquitectura y Decisiones Técnicas

Desglose de componentes, flujo de datos y justificación pragmática del stack.

## Qué Demuestra a Nivel Operativo

Evidencia concreta de diagnóstico, mantenibilidad o ciclo de vida de software.
```

## Paso 3: Validación Determinista

Ejecuta `bash scripts/check.sh` (o `pnpm run check && pnpm run lint && pnpm run build`) y corrige cualquier error de esquema Zod, tipado o accesibilidad antes de confirmar los cambios.
