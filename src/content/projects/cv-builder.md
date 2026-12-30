---
title: 'CV Builder'
subtitle: 'Generador de Currículums Optimizado para Filtros ATS'
description: 'Editor web de currículums compatibles con sistemas ATS con previsualización en tiempo real, validación de legibilidad, importación JSON y exportación a PDF.'
category: 'Desarrollo Web · Producto'
filterGroup: 'desarrollo-web'
status: 'Demo pública · Código privado'
featured: true
order: 6
visibility: 'private'
deploymentStatus: 'live'
liveUrl: 'https://marketer-seven.vercel.app'
embeddable: false
interactiveWidget: 'none'
valueBadge: 'ATS · Sin registro'
screenshot: 'cv-builder'
problem: 'Muchas plantillas visuales de currículum emplean columnas complejas o gráficos que rompen el parseo automático de sistemas ATS, mientras que los editores comerciales bloquean la descarga del PDF tras muros de pago.'
solution: 'Aplicación web completa sin registro obligatorio que estructura la trayectoria profesional bajo jerarquía semántica limpia, evalúa legibilidad ATS en tiempo real, admite importación/exportación JSON y genera un PDF nítido listo para enviar.'
stack:
  - 'TypeScript'
  - 'Diseño ATS'
  - 'Motor PDF'
  - 'Importación JSON'
demonstrates:
  - 'Diseño y entrega de un producto web completo de principio a fin: edición estructurada, vista previa sincronizada y exportación documental fiable.'
  - 'Dominio de maquetación semántica y reglas de impresión CSS/PDF para garantizar extracción limpia de texto en motores ATS.'
  - 'Portabilidad de datos del usuario mediante esquemas JSON locales sin retener información personal en bases de datos externas.'
---

## Contexto y Problema Operativo

En procesos de selección técnicos y corporativos, los sistemas de seguimiento de candidatos (ATS) descartan o desordenan documentos maquetados con cajas flotantes, iconos decorativos o barras porcentuales. Al mismo tiempo, numerosos generadores web capturan los datos personales del candidato y exigen una suscripción en el último paso antes de exportar el PDF.

## Arquitectura y Decisiones Técnicas

CV Builder prioriza transparencia, control de datos por parte del usuario y calidad tipográfica de salida:

- **Edición reactiva con vista previa fiel**: Sincronización instantánea entre los formularios estructurados (experiencia, proyectos, educación, competencias) y la hoja A4 previsualizada.
- **Validación orientada a ATS**: Comprobaciones en vivo de longitud, densidad textual, verbos de acción y ausencia de elementos que dificulten la lectura automatizada o humana.
- **Portabilidad JSON y exportación PDF directa**: Posibilidad de respaldar y reimportar el currículum en formato JSON estructurado y generar el documento PDF final desde el propio navegador sin registro.

## Qué Demuestra a Nivel Operativo

Capacidad para transformar un problema real de empleabilidad y formato documental en una aplicación web funcional, cuidada en UX, respetuosa con la privacidad y desplegada en producción.
