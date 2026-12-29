# ADR-002: Refundación Visual e Interactiva v2.0 — Sistema Neo-Hardware Light-First

- **Estado:** Aceptado (actualiza las decisiones estéticas de ADR-001 manteniendo el stack Astro 5 SSG)
- **Fecha:** 2026-12-29
- **Autor:** Andrés González Fernández (Agonzalez)

## Contexto

La iteración v1 utilizaba una estética oscura monótona (azul marino + verde neón) con prefijos artificiales de consola. Para reflejar con mayor autenticidad el perfil híbrido de Andrés González (rigor en soporte IT/sistemas + trato humano resolutivo), el documento maestro `docs/04 - Rediseño Neo-Hardware` establece una dirección inspirada en el diseño industrial físico (Dieter Rams / Braun, Teenage Engineering y Nothing).

## Decisión

1. **Arquitectura cromática Light-First con bloques de tensión en Aluminio Anodizado**:
   - El sitio adopta por defecto el modo claro industrial Piedra Cálida (`#F2F1EC`) con superficies `#FFFFFF` / `#E6E4DC`, tinta Grafito (`#161618`), Naranja Señal (`#FF4D00`) como acento primario y Azul Eléctrico (`#2563EB`) para enlaces y telemetría, reservando el verde `#16A34A` exclusivamente para micro-LEDs de estado operativo.
   - El Rack del HomeLab y el Footer actúan como módulos de tensión material en Carbón Anodizado (`#141416`). Se conserva el selector de tema oscuro completo sin FOUC respetando la preferencia explícita en `localStorage`.
2. **Tríada tipográfica autoalojada (`@fontsource` subset `latin`)**:
   - `Space Grotesk` (500, 600, 700) para titulares e identidad de hardware, `Plus Jakarta Sans` (400, 500, 600) para lectura humanista y `JetBrains Mono` (400, 500) para telemetría, IPs, logs y relojes, eliminando `@fontsource/inter` para contener el presupuesto de red por debajo de 150 KB.
3. **Navegación fluida e islas interactivas en JavaScript nativo**:
   - Se incorpora `<ClientRouter />` de `astro:transitions` y se autorizan 5 piezas interactivas encapsuladas sin frameworks de cliente (React/Vue/GSAP): Hero Bento con interruptor RRHH/IT y reloj en vivo, flujo de incidencias de 4 fases, micro-demos vivas (Netwatch y LogLens) con Quick-View Drawer accesible, Rack interactivo del HomeLab y acordeón de trayectoria.

## Consecuencias

- **Positivas:** Diferenciación visual memorable frente a portfolios genéricos de desarrollo, demostración práctica e interactiva de capacidades IT reales, cumplimiento WCAG 2.1 AA en ambos temas y conservación íntegra de los presupuestos `CLS = 0.00` y `< 150 KB` de carga inicial.
- **Compromisos:** Los scripts interactivos deben suscribirse de forma idempotente al ciclo de vida `astro:page-load` para operar sin fugas tras las transiciones de `<ClientRouter />`.
