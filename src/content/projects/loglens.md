---
title: 'LogLens'
subtitle: 'Lee tus logs. No la nube. Mesa de Trabajo Privada para Trazas hasta 100 MB'
description: 'Mesa de trabajo privada para logs (nginx, apache, syslog, jsonl) virtualizada hasta 100 MB: severidades, Regex, línea temporal y anonimización local.'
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
screenshot: 'loglens2.webp'
problem: 'Abrir volcados de registro pesados durante una incidencia crítica bloquea editores convencionales, y subir o pegar trazas sin sanear en herramientas en la nube expone direcciones IP internas, rutas de usuario y correos corporativos.'
solution: 'Mesa de trabajo privada en navegador bajo el principio "Lee tus logs. No la nube.": ingesta multiformato virtualizada hasta 100 MB con contadores por severidad, búsqueda rápida y Regex, línea temporal interactiva (total vs errores), atajos de teclado, anonimización en un clic y exportación .md / .txt.'
stack:
  - 'TypeScript'
  - 'Virtualización 100 MB'
  - 'Regex / JSONL / Syslog'
  - '100% Client-side'
badges:
  - '100% local · Hasta 100 MB'
  - 'Sin telemetría'
  - 'Licencia MIT'
demonstrates:
  - 'Triaje ágil de incidencias sobre registros reales de infraestructura (nginx, apache, syslog / journalctl, jsonl y texto plano) sin latencia de red.'
  - 'Rendimiento frontend sobre grandes volúmenes de texto mediante renderizado virtualizado fluido de ficheros de hasta 100 MB directamente en memoria local.'
  - 'Privacidad operativa por defecto: anonimización determinista en un clic de IPs, rutas y correos antes de exportar informes de incidente en .md o .txt.'
gallery:
  - src: 'loglens.webp'
    alt: 'Pantalla de entrada local-first de LogLens con carga por arrastre y cero subida de datos a servidores externos'
    caption: 'Pantalla de entrada local-first con carga por arrastre y cero subida de datos'
---

## Contexto y Problema Operativo

Durante el diagnóstico de una caída de servicio web o un fallo de autenticación en Linux, los ficheros de traza superan con facilidad decenas de miles de líneas. Inspeccionarlos a ciegas retrasa la localización del primer pico de errores, mientras que recurrir a visores online o pegar extractos crudos en tickets de soporte compromete direcciones IPv4 privadas, rutas `/home/...`, tokens o cuentas de correo internas.

## Arquitectura y Decisiones Técnicas

Con su rebranding **«Lee tus logs. No la nube.»**, LogLens se consolida como una mesa de trabajo local de alto rendimiento para soporte IT y administración de sistemas:

- **Parseo multiformato y virtualización hasta `100 MB`**: Reconocimiento automático de trazas de `nginx`, `apache`, `syslog / journalctl`, `jsonl` y texto plano con desplazamiento virtualizado para mantener fluidez constante sin subir un solo byte.
- **Triaje visual por severidad y línea temporal**: Contadores interactivos por criticidad (`FATAL`, `ERROR`, `WARN`, `INFO`, `DEBUG`) sincronizados con un histograma temporal que contrasta volumen total de eventos frente a ráfagas de errores.
- **Flujo orientado a teclado y Regex**: Búsqueda instantánea y por expresiones regulares accesible mediante atajos directos (`/` y `Cmd/Ctrl + K`) para aislar procesos, códigos HTTP o tiempos de espera en segundos.
- **Anonimización en un clic y exportación documental**: Enmascaramiento en cliente de direcciones IP, rutas locales y correos electrónicos con descarga limpia de hallazgos en `.md` o `.txt` listos para adjuntar al ticket.

## Qué Demuestra a Nivel Operativo

Refleja criterio real de operación y soporte de sistemas: combinar rendimiento en navegador sobre archivos pesados con privacidad estricta para acortar el tiempo medio de diagnóstico sin exponer datos sensibles fuera del puesto de trabajo.
