---
title: 'Tasora'
subtitle: 'Conversor Multidivisa, Criptoactivos y Metales en Tiempo Real'
description: 'Aplicación web de conversión de divisas, criptoactivos y metales preciosos con cotizaciones en vivo, históricos interactivos y persistencia local.'
category: 'Desarrollo Web · Datos'
filterGroup: 'desarrollo-web'
status: 'Demo pública · Código privado'
featured: true
order: 5
visibility: 'private'
deploymentStatus: 'live'
liveUrl: 'https://currencyx-alpha.vercel.app'
embeddable: false
interactiveWidget: 'none'
valueBadge: 'Datos en vivo'
screenshot: 'tasora'
problem: 'Consultar tipos de cambio cruzados entre divisas fiduciarias, criptoactivos y metales preciosos suele requerir saltar entre varios portales lentos, saturados de anuncios o que exigen registro previo.'
solution: 'Panel web unificado en TypeScript que integra APIs financieras públicas en tiempo real, calcula conversiones cruzadas instantáneas, visualiza evolución temporal y conserva preferencias del usuario en almacenamiento local sin cuentas.'
stack:
  - 'TypeScript'
  - 'REST APIs'
  - 'LocalStorage'
  - 'Gráficos Reactivos'
demonstrates:
  - 'Integración robusta de múltiples APIs REST externas con normalización de tipos, control de errores de red y caché local para evitar bloqueos por límite de tasa.'
  - 'Construcción de interfaces de datos claras y responsivas con actualización reactiva e indicadores de frescura de cotización.'
  - 'Despliegue productivo optimizado en Vercel con cabeceras de seguridad estrictas y experiencia inmediata sin fricción de registro.'
---

## Contexto y Problema Operativo

Profesionales remotos y perfiles técnicos que trabajan con proveedores o tarifas internacionales necesitan comparar divisas oficiales (BCE), activos digitales y referencias de materias primas de un vistazo. Las plataformas financieras tradicionales priorizan muros de registro y banners intrusivos sobre la velocidad de consulta.

## Arquitectura y Decisiones Técnicas

Tasora centraliza la consulta y el cálculo financiero ligero bajo una arquitectura frontend desacoplada:

- **Consumo y normalización multi-fuente**: Integración tipada en TypeScript con fuentes de cotización (tipos de cambio del BCE, CoinGecko y cotizaciones de metales), unificando formatos decimales y marcas temporales.
- **Resiliencia ante fallos o latencia de API**: Gestión explícita de estados de carga, validación de respuestas y persistencia en navegador para conservar pares favoritos e historial reciente.
- **Visualización limpia orientada a lectura**: Gráficos de evolución temporal y calculadoras auxiliares presentadas con jerarquía tipográfica clara y cero ruido comercial.

## Qué Demuestra a Nivel Operativo

Solvencia en desarrollo web orientado a datos reales: consumo fiable de servicios REST de terceros, manejo defensivo de estados asíncronos y diseño de producto centrado en velocidad de uso.
