---
title: 'SystemdCraft'
subtitle: 'Unidades a medida. Cero adivinanzas. Constructor Visual y Hardening systemd'
description: 'Unidades systemd a medida sin adivinanzas: 4 recetas listas, pulso de hardening (95/100), horarios OnCalendar con 5 ejecuciones y descarga .zip local.'
category: 'Sistemas · Linux'
filterGroup: 'sistemas-redes'
status: 'En producción · Licencia MIT'
featured: true
order: 1
visibility: 'public'
deploymentStatus: 'live'
liveUrl: 'https://andresgf95.github.io/SystemdCraft/'
repoUrl: 'https://github.com/andresgf95/SystemdCraft'
embeddable: true
interactiveWidget: 'systemdcraft'
valueBadge: '100% Client-side · MIT'
screenshot: 'systemdcraft.webp'
problem: 'Redactar a mano unidades systemd (.service y .timer), calcular expresiones OnCalendar sin probarlas y recordar cada directiva de aislamiento provoca errores de sintaxis, permisos excesivos y fallos silenciosos al desplegar servicios en Linux.'
solution: 'Constructor visual 100% en navegador y sin telemetría bajo la premisa "Unidades a medida. Cero adivinanzas.": ofrece 4 recetas operativas listas, pulso de unidad con puntuación de endurecimiento hasta 95/100, planificador OnCalendar con las próximas 5 ejecuciones en Europe/Madrid, enlace compartible y descarga directa en .zip.'
stack:
  - 'TypeScript'
  - 'Linux / systemd'
  - 'OnCalendar / Hardening'
  - '100% Client-side'
badges:
  - '100% en navegador'
  - 'Sin telemetría'
  - 'Licencia MIT'
demonstrates:
  - 'Administración práctica de servicios y temporizadores en Linux: ciclo de vida de unidades .service y .timer, políticas de reinicio y límites de memoria (MemoryMax).'
  - 'Aplicación verificable de seguridad defensiva y mínimo privilegio mediante directivas de sandboxing (NoNewPrivileges, PrivateTmp, ProtectSystem, ProtectHome) evaluadas en tiempo real (95/100).'
  - 'Ingeniería de utilidades IT sin backend: cálculo horario en zona Europe/Madrid, estado codificado en URL compartible y empaquetado local en .zip listo para /etc/systemd/system/.'
gallery:
  - src: 'systemdcraft2.webp'
    alt: 'Configuración de unidad .service en SystemdCraft y salida lista para copiar o descargar en paquete .zip'
    caption: 'Configuración de unidad .service y salida lista para copiar o descargar en .zip'
  - src: 'systemdcraft3.webp'
    alt: 'Planificador OnCalendar en SystemdCraft con atajos horarios y cálculo de las próximas 5 ejecuciones'
    caption: 'Planificador OnCalendar con atajos y cálculo de las próximas 5 ejecuciones'
  - src: 'systemdcraft4.webp'
    alt: 'Panel de endurecimiento en SystemdCraft con NoNewPrivileges, PrivateTmp, ProtectSystem, ProtectHome, MemoryMax y puntuación 95/100'
    caption: 'Panel de endurecimiento (NoNewPrivileges, PrivateTmp, ProtectSystem, ProtectHome y MemoryMax) con puntuación 95/100'
---

## Contexto y Problema Operativo

En la administración diaria de estaciones de trabajo y servidores Linux, automatizar scripts en Python, respaldos con `rsync`, workers en Node.js o tareas periódicas de mantenimiento suele resolverse reciclando plantillas antiguas. Omitir directivas de sandboxing deja procesos expuestos con permisos innecesarios sobre el sistema de ficheros, mientras que una expresión `OnCalendar` mal ajustada impide saber con certeza cuándo volverá a dispararse un `.timer` tras ejecutar `systemctl daemon-reload`.

## Arquitectura y Decisiones Técnicas

Tras su evolución bajo el lema **«Unidades a medida. Cero adivinanzas.»**, SystemdCraft reúne diseño de unidades, planificación horaria y auditoría de aislamiento en una sola estación ejecutada al 100 % en el navegador:

- **4 recetas operativas listas para producción**: Plantillas preconfiguradas para _Script Python_, _Copia rsync_, _Worker Node.js_ y _Limpieza temporal_, generando bloques `[Unit]`, `[Service]` e `[Install]` limpios y coherentes.
- **Pulso de unidad y puntuación de endurecimiento (`95/100`)**: Panel interactivo de seguridad que evalúa el impacto de `NoNewPrivileges`, `PrivateTmp`, `ProtectSystem`, `ProtectHome` y límites de recursos como `MemoryMax`.
- **Constructor `OnCalendar` con previsualización real**: Selector de cadencias y atajos que calcula y muestra al instante las **próximas 5 ejecuciones** en zona horaria `Europe/Madrid` antes de exportar el par `.service` + `.timer`.
- **Exportación `.zip` y enlace compartible sin telemetría**: Descarga empaquetada lista para desplegar o compartición de configuraciones mediante estado en URL, sin enviar rutas ni usuarios internos a ningún servidor externo.

## Qué Demuestra a Nivel Operativo

Une criterio real de administración Linux y seguridad de procesos con desarrollo frontend sobrio en TypeScript: transformar tareas propensas a error humano en consola en una herramienta abierta bajo licencia MIT, auditable y privada por diseño.
