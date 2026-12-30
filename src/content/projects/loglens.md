---
title: 'LogLens'
subtitle: 'Analizador Local de Registros con Regex y Anonimización'
description: 'Analizador visual de logs (.log, .txt, .jsonl) 100% en navegador con filtro por severidad, búsqueda Regex, histograma temporal y anonimización de trazas.'
category: 'Sistemas · Diagnóstico'
filterGroup: 'sistemas-redes'
status: 'En producción · Licencia MIT'
featured: true
order: 2
visibility: 'public'
deploymentStatus: 'live'
liveUrl: 'https://andresgf95.github.io/loglens/'
repoUrl: 'https://github.com/andresgf95/loglens'
embeddable: true
interactiveWidget: 'loglens'
valueBadge: '100% local · MIT'
screenshot: 'loglens'
problem: 'Inspeccionar ficheros de registro extensos durante una incidencia crítica consume minutos valiosos, y pegar trazas sin sanear en tickets o canales externos arriesga filtrar direcciones IP internas, rutas de usuario o correos.'
solution: 'Analizador interactivo ejecutado al 100% en cliente que procesa archivos .log, .txt y .jsonl en memoria, segmenta eventos por criticidad, filtra por expresiones regulares, dibuja picos de actividad temporal y enmascara datos sensibles antes de compartirlos.'
stack:
  - 'TypeScript'
  - 'Regex Engine'
  - 'Parseo .log / .jsonl'
  - '100% Client-side'
demonstrates:
  - 'Agilidad en triaje y depuración de registros de sistema operativo y servicios de red bajo escenarios de soporte IT.'
  - 'Conciencia de privacidad operativa y cumplimiento: sanitización automática de IPs privadas, rutas locales y correos electrónicos antes de documentar tickets.'
  - 'Procesamiento eficiente de texto estructurado y semiestructurado en navegador con código abierto y verificable.'
---

## Contexto y Problema Operativo

Durante la resolución de incidencias en sistemas Linux/Windows o servicios desplegados, localizar la primera anomalía dentro de miles de líneas heterogéneas exige encadenar filtros manuales. Además, cuando es necesario escalar un fragmento de log a otro equipo o adjuntarlo a una base de conocimiento, limpiar manualmente direcciones IP privadas, nombres de usuario en rutas `/home/...` o cuentas de correo es tedioso y propenso a olvidos.

## Arquitectura y Decisiones Técnicas

LogLens resuelve ambas fricciones con una arquitectura ligera ejecutada íntegramente en la memoria local del navegador:

- **Ingesta multiformato sin subida a servidor**: Lectura directa de ficheros `.log`, `.txt` y `.jsonl` mediante Web File APIs, garantizando que ningún registro de infraestructura salga del equipo de soporte.
- **Filtrado combinado por severidad y Regex**: Clasificación instantánea de niveles (`ERROR`, `WARN`, `INFO`) combinada con búsqueda libre o mediante expresiones regulares y visualización de distribución temporal.
- **Motor de anonimización en cliente**: Reglas deterministas de enmascaramiento para direcciones IPv4, rutas de sistema de archivos y correos electrónicos, facilitando la documentación segura de incidencias.

## Qué Demuestra a Nivel Operativo

Refleja criterio real de soporte y administración de sistemas: priorizar herramientas rápidas, privadas por diseño y orientadas a acortar el tiempo medio de diagnóstico sin comprometer datos sensibles de red.
