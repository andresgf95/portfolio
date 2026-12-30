---
title: 'SystemdCraft'
subtitle: 'Constructor Visual y Endurecimiento de Unidades systemd'
description: 'Constructor en navegador para unidades systemd (.service y .timer) con validación de calendarios, directivas de hardening y exportación lista para Linux.'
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
screenshot: 'systemdcraft'
problem: 'Redactar a mano unidades systemd (.service y .timer) y recordar las directivas de aislamiento y endurecimiento introduce errores de sintaxis, permisos excesivos y fallos silenciosos en despliegues sobre servidores Linux.'
solution: 'Aplicación web 100% client-side en TypeScript que guía la construcción de servicios y temporizadores systemd con plantillas operativas, validación de expresiones OnCalendar, evaluación interactiva de hardening y descarga inmediata de archivos listos para /etc/systemd/system/.'
stack:
  - 'TypeScript'
  - 'Linux / systemd'
  - 'HTML5 / CSS3'
  - '100% Client-side'
demonstrates:
  - 'Conocimiento práctico de administración de servicios en Linux, ciclo de arranque de unidades systemd y aislamiento de procesos.'
  - 'Aplicación de directivas reales de seguridad defensiva (NoNewPrivileges, PrivateTmp, ProtectSystem=strict) orientadas a mínimo privilegio.'
  - 'Desarrollo de herramientas técnicas ligeras sin backend que resuelven tareas reales de sistemas sin exponer configuraciones a terceros.'
---

## Contexto y Problema Operativo

En la administración diaria de estaciones de trabajo y servidores Linux, automatizar scripts de respaldo, demonios en Python o servicios Node.js mediante `systemd` suele hacerse copiando plantillas antiguas sin revisar sus permisos. Omitir directivas de aislamiento deja procesos corriendo con acceso innecesario al sistema de ficheros, mientras que un error menor en expresiones `OnCalendar` o rutas `ExecStart` provoca fallos al recargar el demonio con `systemctl daemon-reload`.

## Arquitectura y Decisiones Técnicas

SystemdCraft traslada la redacción y verificación de unidades a una interfaz determinista ejecutada íntegramente en el navegador del administrador:

- **Generación tipada de unidades `.service` y `.timer`**: Motor en TypeScript que ensambla bloques `[Unit]`, `[Service]` y `[Install]` respetando dependencias de red (`network-online.target`), políticas de reinicio y códigos de salida.
- **Evaluación de endurecimiento (_hardening_) en vivo**: Conmutadores para directivas de sandboxing de systemd (`NoNewPrivileges=true`, `PrivateTmp=true`, `ProtectSystem=strict`, `ProtectHome=true`) con cálculo inmediato del nivel de aislamiento.
- **Ejecución local sin telemetría**: Cero llamadas a servidores externos; las rutas internas, usuarios de sistema y variables operativas nunca abandonan la sesión local del navegador.

## Qué Demuestra a Nivel Operativo

Une administración de sistemas Linux con ingeniería frontend limpia: convierte conocimiento de operación en consola y seguridad de procesos en una utilidad auditable bajo licencia MIT lista para uso diario en entornos IT.
