---
title: 'ContextXRay'
slug: 'contextxray'
subtitle: 'Radiografía Local de Contexto y Presupuesto de Tokens para Agentes de IA'
description: 'Radiografía local de contexto para agentes de IA: revela qué archivos consumen el presupuesto de tokens 100% en navegador, sin subidas ni cuentas.'
category: 'Utilidades · Contexto IA'
filterGroup: 'utilidades-it'
status: 'En producción · Código abierto'
featured: true
order: 4
visibility: 'public'
deploymentStatus: 'live'
liveUrl: 'https://andresgf95.github.io/ContextXRay/'
repoUrl: 'https://github.com/andresgf95/ContextXRay'
embeddable: true
interactiveWidget: 'none'
valueBadge: '100% local · 0 subidas'
screenshot: 'contextxray.webp'
problem: 'Al trabajar con agentes de IA sobre repositorios reales, ficheros de bloqueo, activos generados, fixtures o trazas olvidadas saturan silenciosamente la ventana de contexto antes siquiera de formular una tarea útil, degradando la precisión y encareciendo cada sesión.'
solution: 'Aplicación web 100% client-side en TypeScript que escanea cualquier carpeta local mediante File System Access API, calcula el peso real en tokens frente a ventanas de 32k a 1M, dibuja un treemap interactivo para excluir ruido al instante y exporta reglas de exclusión y paquetes de contexto limpios.'
stack:
  - 'TypeScript'
  - 'File System Access API'
  - 'Tokenización local'
  - '100% Client-side'
badges:
  - '100% local · 0 subidas'
  - 'Sin conexión'
  - 'Código abierto'
demonstrates:
  - 'Dominio de APIs modernas del navegador (File System Access API y procesamiento en memoria) para auditar árboles de directorios completos sin servidor ni transferencia de código.'
  - 'Diseño de visualizaciones de diagnóstico accionables (medidor multi-ventana de 32k a 1M tokens, treemap jerárquico y ranking Top 25 con exclusión en un clic).'
  - 'Orientación práctica a flujos de ingeniería asistida por IA: generación directa de .opencodeignore, .cursorignore y .gitignore junto con empaquetado determinista en .md y .txt.'
gallery:
  - src: 'contextxray2.webp'
    alt: 'Informe del repositorio en ContextXRay y medidor de presupuesto de contexto para ventanas de 32k a 1M tokens'
    caption: 'Informe del repositorio y medidor de presupuesto de contexto (ventanas de 32k a 1M tokens)'
  - src: 'contextxray3.webp'
    alt: 'Radiografía visual en formato treemap del peso en tokens por archivo con exclusión interactiva en ContextXRay'
    caption: 'Radiografía visual (treemap) del peso en tokens por archivo con exclusión interactiva'
  - src: 'contextxray4.webp'
    alt: 'Tabla de los Top 25 archivos más pesados en ContextXRay con búsqueda, filtro por extensión y exclusión directa'
    caption: 'Top 25 archivos más pesados con búsqueda, filtro por extensión y exclusión directa'
  - src: 'contextxray5.webp'
    alt: 'Panel de exportación de reglas .opencodeignore, .cursorignore y .gitignore y empaquetado de contexto .md o .txt'
    caption: 'Exportación de reglas (.opencodeignore, .cursorignore, .gitignore) y empaquetado de contexto (.md / .txt)'
---

## Contexto y Problema Operativo

Cuando un desarrollador o administrador de sistemas conecta un agente de IA a un repositorio existente, rara vez tiene visibilidad previa sobre cómo se reparte el presupuesto de tokens. Un único `pnpm-lock.yaml`, un volcado JSON de pruebas, migraciones SQL extensas o artefactos compilados pueden absorber decenas de miles de tokens antes de que el modelo lea la lógica relevante. Subir el código fuente a analizadores externos en la nube tampoco es aceptable cuando el repositorio pertenece a un entorno privado o corporativo.

## Arquitectura y Decisiones Técnicas

ContextXRay convierte esa inspección previa en una radiografía local inmediata ejecutada al 100 % dentro del navegador, sin cuentas, sin telemetría y operativa incluso sin conexión:

- **Lectura directa y tokenización en cliente**: Acceso en modo lectura al árbol local mediante `File System Access API` (con soporte de selección de directorio), estimando el coste en tokens por archivo y comparándolo en tiempo real contra ventanas de contexto desde `32k` hasta `1M` tokens.
- **Treemap interactivo y ranking Top 25**: Mapa visual proporcional por peso en tokens combinado con una tabla filtrable por búsqueda y extensión para detectar y excluir de un clic los principales cuellos de botella del repositorio.
- **Salida lista para herramientas reales**: Generación inmediata de reglas de exclusión compatibles con `.opencodeignore`, `.cursorignore` y `.gitignore`, además de empaquetado limpio del contexto filtrado en formatos `.md` o `.txt`.

## Qué Demuestra a Nivel Operativo

Combina sensibilidad de privacidad _local-first_ con ingeniería de herramientas para desarrolladores: identificar una fricción cotidiana en flujos modernos con agentes de IA y resolverla mediante una utilidad abierta, rápida y verificable sin infraestructura intermedia.
