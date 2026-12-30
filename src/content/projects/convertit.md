---
title: 'Convertit'
subtitle: 'Conversor Local-First de Ficheros y Activos en Navegador'
description: 'Conversor de formatos multimedia y documentos ejecutado al 100% en cliente mediante Web APIs nativas, sin subida de archivos a servidores externos.'
category: 'Utilidades · Privacidad'
filterGroup: 'utilidades-it'
status: 'Demo pública · Código privado'
featured: true
order: 4
visibility: 'private'
deploymentStatus: 'live'
liveUrl: 'https://file-converter-xi.vercel.app'
embeddable: false
interactiveWidget: 'none'
valueBadge: '100% local · 0 subidas'
screenshot: 'convertit'
problem: 'Los conversores online habituales obligan a subir imágenes y documentos internos a servidores de terceros con límites artificiales, tiempos de espera y riesgos evidentes de confidencialidad.'
solution: 'Aplicación web local-first desplegada en producción que transforma formatos de imagen y documentos directamente en la memoria del navegador mediante Canvas, Blob y Web APIs modernas, garantizando cero transferencia de archivos fuera del equipo.'
stack:
  - 'TypeScript'
  - 'Canvas / Blob'
  - 'Local-first'
  - 'Web APIs'
demonstrates:
  - 'Diseño de utilidades orientadas a privacidad por defecto (cero subidas a servidor), idóneas para puestos de trabajo con políticas estrictas de datos.'
  - 'Dominio de APIs nativas del navegador para manipulación binaria, conversión de formatos gráficos y descarga directa sin latencia de red.'
  - 'Criterio de seguridad web en despliegue productivo con cabeceras HTTP defensivas estrictas (CSP y X-Frame-Options).'
---

## Contexto y Problema Operativo

Tanto en soporte administrativo como en desarrollo web es habitual necesitar convertir capturas, activos gráficos o documentos de formato con rapidez. Recurrir a portales gratuitos externos implica transferir archivos potencialmente sensibles a infraestructuras desconocidas, además de sufrir colas, marcas de agua o rastreadores publicitarios.

## Arquitectura y Decisiones Técnicas

Convertit elimina por completo el servidor del flujo de procesamiento de archivos:

- **Procesamiento binario 100% en cliente**: Uso de `FileReader`, `OffscreenCanvas` / `HTMLCanvasElement`, `Blob` y URLs de objeto efímeras para transformar archivos aprovechando los recursos locales del dispositivo.
- **Privacidad verificable en red**: Una vez cargada la interfaz estática, la conversión funciona incluso sin conexión y no emite ninguna petición HTTP con contenido del usuario.
- **Despliegue endurecido**: Publicado en producción con políticas de seguridad de contenido (`Content-Security-Policy` y `X-Frame-Options: DENY`) que protegen la sesión frente a incrustaciones o inyecciones externas.

## Qué Demuestra a Nivel Operativo

Capacidad para entregar utilidades web en producción rápidas, limpias y respetuosas con la privacidad del usuario final, reduciendo dependencia de servicios externos en tareas cotidianas.
