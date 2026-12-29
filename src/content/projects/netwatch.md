---
title: 'Netwatch — Monitorización de Red Local'
description: 'Herramienta visual de sondeo LAN para mapear hosts activos, estado de conectividad, latencias y puertos básicos disponibles.'
category: 'Redes & Web'
filterGroup: 'sistemas-redes'
status: 'Repositorio público y activo'
featured: true
order: 1
problem: 'En redes locales domésticas y de pequeñas oficinas, la pérdida de visibilidad sobre qué dispositivos están conectados, qué servicios exponen y qué nodos sufren cortes intermitentes genera retrasos en el diagnóstico de soporte.'
solution: 'Construcción de una herramienta visual orientada a red local que realiza sondeos a la infraestructura LAN, mapea hosts activos y presenta de forma directa e intuitiva el estado de conectividad, latencias y puertos básicos disponibles.'
stack:
  - 'JavaScript / TypeScript'
  - 'Node.js'
  - 'Shell scripting'
  - 'Tailwind CSS'
demonstrates:
  - 'Comprensión práctica de protocolos de red, direccionamiento IP y puertos de servicio.'
  - 'Capacidad y proactividad para construir utilidades de software propias orientadas al soporte de infraestructura.'
  - 'Rigor en la presentación de interfaces claras para la monitorización de datos técnicos.'
githubUrl: 'https://github.com/andresgf95'
---

## Contexto y Problema Operativo

En entornos de red local domésticos, laboratorios de pruebas y pequeñas oficinas, el diagnóstico inicial ante una caída o degradación de servicio suele verse penalizado por la falta de inventario actualizado en tiempo real. Identificar manualmente desde consola qué hosts responden en el segmento LAN, qué latencias presentan o si un puerto de administración concreto permanece accesible alarga el tiempo de resolución de soporte.

## Arquitectura y Enfoque Técnico

Netwatch aborda esta fricción combinando la ejecución controlada de sondeos de red a nivel de sistema con una capa de presentación web ligera y legible:

- **Capa de sondeo y recolección**: Ejecución mediante Node.js y utilidades de Shell scripting para descubrir nodos activos en el rango IPv4 local, medir tiempos de respuesta y comprobar disponibilidad de puertos básicos de servicio.
- **Normalización tipada**: Procesamiento en TypeScript para estructurar estados de host, marcas temporales y respuestas de conectividad sin ambigüedades.
- **Interfaz de diagnóstico**: Vista modular maquetada con Tailwind CSS centrada en lectura rápida de estado operativo, priorizando jerarquía visual sobria frente a gráficos ornamentales.

## Valor para Soporte IT y Sistemas

Este proyecto refleja la convergencia entre administración de redes locales y desarrollo web: transformar comprobaciones rutinarias de conectividad en un panel claro que acelera el descarte sistemático de incidencias en capa de red.
