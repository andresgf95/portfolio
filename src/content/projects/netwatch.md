---
title: 'Netwatch'
subtitle: 'Monitorización e Inventario de Red Local en HomeLab'
description: 'Herramienta en Python para descubrimiento de hosts, medición de latencias ICMP y verificación de sockets de servicio expuestos en red local HomeLab.'
category: 'Redes · HomeLab'
filterGroup: 'sistemas-redes'
status: 'Python · Entorno local'
featured: true
order: 3
visibility: 'private'
deploymentStatus: 'local'
embeddable: false
interactiveWidget: 'netwatch'
valueBadge: 'Python · Entorno local'
problem: 'En laboratorios de sistemas y redes locales con múltiples máquinas físicas, VMs y periféricos, carecer de visibilidad inmediata sobre qué nodos responden, con qué latencia y qué puertos exponen retrasa el aislamiento de fallos.'
solution: 'Utilidad desarrollada en Python para uso interno en el HomeLab que ejecuta sondeos ICMP y comprobaciones de sockets TCP sobre el segmento LAN IPv4, consolidando inventario activo, tiempos de respuesta y estado de servicios críticos.'
stack:
  - 'Python'
  - 'Sockets TCP/IP'
  - 'ICMP'
  - 'Monitorización LAN'
  - 'Linux'
demonstrates:
  - 'Comprensión práctica del modelo TCP/IP, direccionamiento IPv4, diagnóstico ICMP e inspección de puertos de servicio en redes locales.'
  - 'Iniciativa para desarrollar herramientas propias en Python adaptadas a la topología y necesidades reales del laboratorio personal.'
  - 'Metodología de diagnóstico de red por descarte empírico entre gateway, estaciones de trabajo, máquinas virtuales e impresoras en red.'
---

## Contexto y Problema Operativo

En un entorno HomeLab compuesto por estación dual-boot, máquinas virtuales aisladas (Debian 13, Kali Linux) y dispositivos de red locales, comprobar nodo a nodo mediante comandos sueltos si un servicio SSH, DNS, HTTP o de impresión (`631/IPP`) está operativo ralentiza las pruebas de configuración y el diagnóstico de cortes o cuellos de botella de latencia.

## Arquitectura y Decisiones Técnicas

Netwatch se diseñó como una herramienta de ejecución local en Python centrada en precisión diagnóstica sobre el segmento LAN privado:

- **Sondeo ICMP y sockets nativos en Python**: Comprobación controlada de alcanzabilidad y latencia en hosts del rango local, seguida de verificación selectiva de puertos TCP habituales de administración y servicios internos.
- **Ejecución privada en entorno HomeLab**: Al operar con el inventario real, direcciones internas y topología doméstica del laboratorio, el proyecto se mantiene en repositorio privado y ejecución local sin exposición pública.
- **Lectura orientada a triaje rápido**: Salida estructurada por nodo (`ONLINE`, alertas de latencia y puertos abiertos) que permite distinguir al instante un fallo de enlace físico frente a un servicio caído en el host destino.

## Qué Demuestra a Nivel Operativo

Acredita base sólida en redes locales y scripting en Python aplicado a infraestructura real: entender qué ocurre a nivel de paquetes y puertos antes de escalar o reconfigurar un servicio.
