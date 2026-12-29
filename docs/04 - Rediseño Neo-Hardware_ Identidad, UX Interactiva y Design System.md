# **04 \- Rediseño Neo-Hardware: Identidad, UX Interactiva y Design System**

Directriz Creativa y Técnica Maestra para la Web Personal de Andrés González Fernández (Agonzalez)

Este documento define la refundación estética e interactiva de la web personal de Andrés González Fernández. Sustituye integralmente las directrices visuales de la v1 (estética oscura monótona azul marino y verde neón), adoptando un lenguaje visual de **Neo-Hardware Industrial & Soporte Humano**.

El rediseño mantiene al 100% la veracidad de los datos profesionales, formativos y de proyectos recogidos en el Documento 02, así como los fundamentos de ingeniería de software definidos en el Documento 03: arquitectura Astro 5 SSG, TypeScript en modo estricto, Tailwind CSS v4 y gestor de paquetes pnpm.

# **1\. Manifiesto de Marca: Neo-Hardware Industrial & Soporte Humano**

El posicionamiento profesional de Andrés González se asienta en dos pilares complementarios: rigor metodológico en soporte de infraestructuras IT y excelencia en la relación humana durante incidencias críticas. La interfaz web debe proyectar esta dualidad sin recurrir a tropos trillados del sector del software o de la ciberseguridad cinematográfica.

## **1.1. Referentes de Diseño Industrial y Físico**

* **Dieter Rams / Braun:** Principio de "menos, pero mejor" (*Weniger, aber besser*). Honestidad técnica, ausencia de ornamentos superfluos, geometrías puras, distribución jerárquica evidente y superficies con texturas mate que invitan a la interacción táctil.  
* **Teenage Engineering:** Precisión en micro-controles mecánicos, tipografías con espaciado técnico, micro-displays legibles y el uso selectivo de un acento industrial de alto contraste (**Naranja Señal \#FF4D00**) sobre carcasas neutrales.  
* **Nothing:** Contraste intencional entre un chasis exterior despejado en piedra cálida mate y módulos técnicos en aluminio anodizado oscuro, complementados con sutiles patrones de matriz de puntos (dot-matrix) que evocan ingeniería física.

## **1.2. Lista de Prohibiciones Visuales (Erradicación Definitiva de la v1)**

Queda estrictamente prohibido el uso de los siguientes patrones estéticos en el código fuente y las vistas:

* **Prefijos falsos de consola sci-fi:** Queda eliminado cualquier prefijo artificial como `01 //`, `SYS.TELEMETRY`, `ENDPOINT //`, `TRANSMISSION //`, `BLUEPRINT //` o `NODE.ACTIVE`. Los títulos deben formularse en español profesional directo.  
* **Paleta cliché oscura ("Matrix / Cyberpunk"):** Se prohíbe el fondo azul marino profundo (`#0B132B`, `#0F172A`) saturado de bordes y textos en verde lima/neón (`#10B981`, `#00FF66`).  
* **Avatar circular abstracto con iniciales "AG":** Se erradica el avatar genérico generado por CSS. Se establece un marco editorial rectangular de alto contraste, esquinas técnicas reforzadas y soporte para fotografía real, con un fallback gráfico basado en un diagrama esquemático de ingeniería.  
* **Muros de texto densos en tarjetas de inicio:** Ninguna tarjeta de la portada superará las dos líneas de descripción. Los detalles extensos se canalizan a través de paneles laterales (*drawers*) o vistas dedicadas.  
* **Filas repetitivas de cajas homogéneas:** Se reemplaza el layout uniforme por composiciones asimétricas (Bento Grid) que jerarquizan la información visualmente.  
* **Ilustraciones o esquemas SVG abstractos sin funcionalidad:** Quedan prohibidos los SVG puramente decorativos en cabeceras de proyectos. Todo elemento visual técnico debe corresponderse con una interfaz real o una micro-demo interactiva.

## **1.3. Identidad de Marca Agonzalez**

La marca personal se consolida mediante un identificador sobrio y un juego de contrastes térmicos de fondo:

* **Isotipo Geométrico Minimalista:** Logomarca técnica construida en SVG basada en un nodo estructural triangular en Grafito (\#161618), cuyo vértice directriz superior culmina en un punto calibrado en Naranja Señal (\#FF4D00). Representa el equilibrio entre la base analítica estable y la intervención puntual resolutiva.  
* **Ritmo Visual por Bloques de Tensión Material:** Para evitar la fatiga visual de scroll, la página combina dos atmósferas:  
  * *Lienzo Predominante (Light-First Industrial):* Piedra Cálida mate (\#F2F1EC) para navegación, presentación, competencias, proyectos y experiencia.  
  * *Módulos de Tensión Técnica (Anodized Graphite):* Bloques a ancho completo en Carbón Neutro Cálido (\#141416) aplicados exclusivamente al Rack del HomeLab y al pie de página (*Footer*), transmitiendo la sensación física de abrir el bastidor de un centro de datos.

# **2\. Sistema de Diseño (Design Tokens para Tailwind CSS v4 @theme)**

El sistema de diseño se estructura mediante tokens semánticos integrados de forma nativa en la directiva `@theme` de Tailwind CSS v4, asegurando compatibilidad con variables CSS estándar y máxima eficiencia de compilación.

## **2.1. Tabla de Tokens Semánticos**

| Token Semántico | Valor Hex / CSS | Rol y Reglas de Aplicación |
| :---- | :---- | :---- |
| `--color-canvas-stone` | `#F2F1EC` | Lienzo principal del sitio. Tono Braun Stone cálido y antirreflejante. |
| `--color-surface-paper` | `#FFFFFF` | Superficie elevada para tarjetas principales, paneles y modales. |
| `--color-surface-well` | `#E6E4DC` | Superficie rebajada para receptores táctiles, inputs y contenedores de código. |
| `--color-border-hairline` | `#D4D1C7` | Borde industrial de 1px para delimitación de componentes en modo claro. |
| `--color-ink-primary` | `#161618` | Grafito profundo de alta legibilidad para titulares y texto primario. |
| `--color-ink-secondary` | `#52525B` | Tinta neutral atenuada para descripciones, metadatos y etiquetas pasivas. |
| `--color-accent-signal` | `#FF4D00` | Naranja Señal de alta visibilidad. Reservado para CTAs primarios, focos y marca. |
| `--color-accent-signal-hover` | `#E04300` | Estado activo y hover sobre botones de Naranja Señal. |
| `--color-accent-signal-tint` | `#FFF1EB` | Fondo de resaltado suave para chips y badges vinculados al acento primario. |
| `--color-accent-electric` | `#2563EB` | Azul Cobalto de precisión para enlaces contextuales, protocolos y telemetría. |
| `--color-accent-electric-tint` | `#EFF6FF` | Superficie sutil para chips de stacks de redes y virtualización. |
| `--color-led-operative` | `#16A34A` | Verde industrial puro. **Uso exclusivo**: micro-LED de disponibilidad y estado online. |
| `--color-dark-canvas` | `#141416` | Fondo carbón neutro cálido para el HomeLab Rack, modales oscuros y Footer. |
| `--color-dark-surface` | `#1E1E22` | Superficie elevada para blades de servidor y módulos del rack. |
| `--color-dark-well` | `#101012` | Fondo rebajado para visores de terminal y telemetría del HomeLab. |
| `--color-dark-border` | `#2E2E35` | Líneas de división de 1px sobre superficies de aluminio oscuro. |
| `--color-dark-ink-primary` | `#F4F4F0` | Texto principal sobre superficies oscuras. Blanco hueso industrial. |
| `--color-dark-ink-secondary` | `#A1A1AA` | Texto secundario y etiquetas técnicas sobre fondo oscuro. |

## **2.2. Hoja de Estilos Maestra: `src/styles/global.css`**

s  
@import "tailwindcss";

@layer theme {  
:root {  
\--font-display: "Space Grotesk", system-ui, \-apple-system, sans-serif;  
\--font-sans: "Plus Jakarta Sans", system-ui, \-apple-system, sans-serif;  
\--font-mono: "JetBrains Mono", monospace;

```
--color-canvas-stone: #F2F1EC;
--color-surface-paper: #FFFFFF;
--color-surface-well: #E6E4DC;
--color-border-hairline: #D4D1C7;
--color-ink-primary: #161618;
--color-ink-secondary: #52525B;

--color-accent-signal: #FF4D00;
--color-accent-signal-hover: #E04300;
--color-accent-signal-tint: #FFF1EB;

--color-accent-electric: #2563EB;
--color-accent-electric-tint: #EFF6FF;

--color-led-operative: #16A34A;

--color-dark-canvas: #141416;
--color-dark-surface: #1E1E22;
--color-dark-well: #101012;
--color-dark-border: #2E2E35;
--color-dark-ink-primary: #F4F4F0;
--color-dark-ink-secondary: #A1A1AA;

--radius-module: 14px;
--radius-control: 8px;
--radius-pill: 9999px;
```

}  
}

@theme {  
\--font-display: var(--font-display);  
\--font-sans: var(--font-sans);  
\--font-mono: var(--font-mono);

\--color-canvas-stone: var(--color-canvas-stone);  
\--color-surface-paper: var(--color-surface-paper);  
\--color-surface-well: var(--color-surface-well);  
\--color-border-hairline: var(--color-border-hairline);  
\--color-ink-primary: var(--color-ink-primary);  
\--color-ink-secondary: var(--color-ink-secondary);

\--color-signal: var(--color-accent-signal);  
\--color-signal-hover: var(--color-accent-signal-hover);  
\--color-signal-tint: var(--color-accent-signal-tint);

\--color-electric: var(--color-accent-electric);  
\--color-electric-tint: var(--color-accent-electric-tint);

\--color-led: var(--color-led-operative);

\--color-dark-canvas: var(--color-dark-canvas);  
\--color-dark-surface: var(--color-dark-surface);  
\--color-dark-well: var(--color-dark-well);  
\--color-dark-border: var(--color-dark-border);  
\--color-dark-ink-primary: var(--color-dark-ink-primary);  
\--color-dark-ink-secondary: var(--color-dark-ink-secondary);  
}

/\* Patrón de matriz industrial táctil \*/  
.bg-dot-matrix {  
background-image: radial-gradient(rgba(22, 22, 24, 0.08) 1px, transparent 1px);  
background-size: 24px 24px;  
}

.bg-dot-matrix-dark {  
background-image: radial-gradient(rgba(244, 244, 240, 0.07) 1px, transparent 1px);  
background-size: 24px 24px;  
}

/\* Comportamiento mecánico para pulsadores táctiles \*/  
.btn-tactile {  
box-shadow: 0 2px 0 var(--color-ink-primary);  
transition: transform 60ms ease, box-shadow 60ms ease;  
}

.btn-tactile:active {  
transform: translateY(2px);  
box-shadow: 0 0 0 var(--color-ink-primary);  
}

.btn-tactile-signal {  
box-shadow: 0 2px 0 var(--color-accent-signal-hover);  
transition: transform 60ms ease, box-shadow 60ms ease;  
}

.btn-tactile-signal:active {  
transform: translateY(2px);  
box-shadow: 0 0 0 var(--color-accent-signal-hover);  
}

```

### 2.3. Tipografía Autoalojada

Se prescinde de cualquier conexión externa a Google Fonts mediante el uso de `@fontsource` en el empaquetado del cliente:

*   **Titulares / Identidad:** `Space Grotesk` (Pesos 500, 600, 700). Letras condensadas con calado industrial, `letter-spacing: -0.03em`. Utilizada para emular la rotulación técnica estampada en hardware.
*   **Cuerpo de Texto e Interfaz:** `Plus Jakarta Sans` (Pesos 400, 500, 600). Proporciones humanistas optimizadas para lectura en pantallas, alto contraste de glifos y legibilidad fluida.
*   **Datos Técnicos y Telemetría:** `JetBrains Mono` (Pesos 400, 500). Tipografía monoespaciada para direcciones IP, puertos, tablas de latencia, salidas de terminal y micro-displays.

## 3. Arquitectura de las 5 Piezas Interactivas Clave

La interactividad se implementa mediante componentes aislados ejecutados con JavaScript estándar nativo (Custom Elements o Web Components encapsulados sin librerías pesadas). Esto garantiza métricas de rendimiento Lighthouse superiores a 96 y un Cumulative Layout Shift (CLS) estricto de 0.00.

### Pieza 1: Hero Bento Interactivo + Interruptor Físico de Perspectiva

La cabecera de la página de inicio se estructura como un Bento Grid asimétrico que orienta el mensaje según el perfil del visitante mediante un actuador físico de dos posiciones.
```

\+-------------------------------------------------------------+------------------------+  
\| BLOQUE PRINCIPAL (65%)                                      \| RETRATO EDITORIAL (35%)\|  
\| \[ Isotipo Agonzalez \]                                       \| \+--------------------+ \|  
\|                                                             \| \| \[ Fotografía Real  \| \|  
\| Andrés González Fernández                                  \| \|   o Fallback       \| \|  
\| Soporte IT · Sistemas & Redes · Desarrollo Web              \| \|   Industrial Neo\]  \| \|  
\|                                                             \| \+--------------------+ \|  
\| \+-- INTERRUPTOR DE PERSPECTIVA \---------------------------+ \| Esquinas reforzadas    \|  
\| \| \[ Enfoque Reclutador / RRHH \]  (•) Modo Técnico IT      \| \| en Naranja Señal       \|  
\| \+---------------------------------------------------------+ \+------------------------+  
\|                                                             \| MÓDULO DE TELEMETRÍA   \|  
\| \[Panel Dinámico: 3 Fichas de Evidencia Rápida\]              \| (•) Disponible         \|  
\|  \- Perfil RRHH: Trato humano, resolución, fidelización.     \| Santiago de Compostela \|  
\|  \- Perfil IT: Dual-Boot Fedora, Docker, Netwatch, Scripting.\| Hora Local: 14:32:08   \|  
\|                                                             \+------------------------+  
\| \[ CTA: Ver Proyectos \]  \[ CTA: Descargar CV \]  \[ GitHub \] \[ LinkedIn \] \[ Correo \]    \|  
\+--------------------------------------------------------------------------------------+

```

*   **Mecánica del Interruptor:** Diseñado como una cavidad rebajada en chasis (`bg-surface-well`) con un botón deslizante mecánico. Al conmutar entre *Modo RRHH* y *Modo Técnico IT*:
    *   No hay recarga de página ni saltos de layout (dimensiones fijadas mediante contenedor CSS `grid`).
    *   Una transición sutil de opacidad (120ms) actualiza el extracto descriptivo y las 3 tarjetas de impacto rápido (ej. RRHH destaca la gestión de usuarios bajo estrés y el índice de satisfacción en retail; IT destaca el despliegue de entornos Linux, VLANs y scripting bash).
*   **Módulo de Telemetría en Vivo:** Incluye el micro-LED de disponibilidad con pulso verde atenuado (`#16A34A`), confirmación de localización geográfica ("Santiago de Compostela · Remoto") y un micro-reloj sincronizado con la zona horaria `Europe/Madrid`.

### Pieza 2: Flujo Interactivo "Así afronto una incidencia"

Reemplaza los bloques de texto estáticos por un selector de cuatro estaciones de trabajo que formaliza la metodología empírica aplicada al soporte de infraestructura.

*   **Selector de 4 Fases de Intervención:**
    1.  `01 Aislar`: Delimitación del perímetro del fallo mediante diagnóstico reproducible (capa física, enlace, servicios).
    2.  `02 Comunicar`: Transmisión transparente del estado de la incidencia al usuario u organización sin tecnicismos paralizantes.
    3.  `03 Resolver`: Ejecución del protocolo correctivo manteniendo la calma y el control operativo bajo presión.
    4.  `04 Documentar`: Registro de la solución en base de conocimiento interna para prevenir recurrencias y capacitar al equipo.
*   **Controles Físicos y Accesibilidad:** Barra superior con LEDs en Naranja Señal que se encienden al activar cada etapa. Navegable mediante teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`) y debidamente anotada con atributos `role="tablist"`, `role="tab"` y `aria-selected`.
*   **Panel de Evidencia Dividido:**
    *   *Columna Izquierda (Acción Técnica):* Procedimiento analítico conciso (máximo 3 líneas) acompañado de etiquetas técnicas precisas.
    *   *Columna Derecha (Competencia Humana & Respaldo Real):* Explicación de la habilidad interpersonal aplicada, vinculándola directamente a vivencias en Monbus, Leroy Merlín, IES San Clemente o HomeLab.

### Pieza 3: Bento Grid Asimétrico de Proyectos + Micro-Demos Vivas + Quick-View Drawer

Elimina la redundancia visual de tarjetas idénticas. Cada proyecto se presenta como un módulo de hardware calibrado según su relevancia arquitectónica.
```

\+--------------------------------------------------------------------------------------+  
\| NETWATCH (Fila Superior \- Ancho Completo)                                            \|  
\| Titular: "Monitor de Red Local & Diagnóstico de Nodos en Tiempo Real"                \|  
\| \+-- MINI CONSOLA DE RED INTERACTIVA (VIVA) \----------------------------------------+ \|  
\| \| \[ Nodos: (gateway.lan)  (fedora-ws)  (debian-lab)  (printer-01) \]                \| \|  
\| \| IP: 192.168.1.100  \|  Estado: ONLINE  \|  Ping: 0.82 ms  \|  Puertos: 22, 80, 443  \| \|  
\| \+----------------------------------------------------------------------------------+ \|  
\| \[Badges: Python, Socket API, Linux\]               \[ Vista Rápida \]  \[ Caso Completo \]\|  
\+--------------------------------------------------+-----------------------------------+  
\| LOGLENS (Columna Izquierda)                      \| HALLA & EXTENSIÓN WEB STORE       \|  
\| Mini Visor de Logs con filtros:                  \| Módulos de interfaz minimalista y \|  
\| \[ ALL \] \[ WARN \] \[ ERROR \]                       \| despliegue en Google Chrome Store \|  
\| Traces de red filtrables en vivo                 \| v1.0 \-\> v1.1.                     \|  
\| \[ Vista Rápida \]  \[ Caso Completo \]              \| \[ Vista Rápida \]  \[ Caso Completo\]\|  
\+--------------------------------------------------+-----------------------------------+

```

*   **Micro-Demo Viva #1 (Netwatch):** Pantalla integrada que emula un visualizador de red. El usuario pulsa sobre 4 nodos reales de prueba para inspeccionar en tiempo real su estado de conexión, latencia simulada, paquetes de sondeo ICMP y sockets abiertos.
*   **Micro-Demo Viva #2 (LogLens):** Terminal compacto embebido con tres filtros físicos interactivos (`ALL`, `WARN`, `ERROR`). Permite comprobar la capacidad de procesamiento de trazas y depuración de registros en entornos Linux.
*   **Quick-View Drawer (Panel Lateral Accesible):** Al pulsar "Vista Rápida" en cualquier ficha, emerge desde el margen derecho un panel con trampa de foco de teclado (`focus trap`), cierre mediante tecla `Escape` o clic sobre fondo oscurecido (`backdrop`). Estructura del contenido:
    *   Planteamiento concreto del problema.
    *   Solución técnica implementada.
    *   Qué demuestra el proyecto (Competencias técnicas + Capacidades resolutivas).
    *   Enlaces directos al caso exhaustivo (`/proyectos/[slug]`) y al repositorio público en GitHub.

### Pieza 4: Rack Interactivo del HomeLab (Bloque Anodizado Oscuro #141416)

Una sección inmersiva a ancho completo en acabado carbón neutro cálido que transporta al reclutador o líder técnico a la infraestructura real de experimentación de Andrés.

*   **Distribución en Rack Modular de 4 Servidores de Hoja (*Blades*):**
    *   `Blade 01`: Estación Dual-Boot Fedora Workstation 41 / Windows 11 Pro.
    *   `Blade 02`: Laboratorio VirtualBox (Segmentación de redes internas y routing Debian/Rocky).
    *   `Blade 03`: Entorno de Contenedores Docker (Microservicios de monitorización y pruebas locales).
    *   `Blade 04`: Kit USB de Diagnóstico Físico (Ventoy, Clonezilla, Hirens Boot, Live Linux).
*   **Selector Táctil y Panel Inspector:** Al seleccionar una hoja en la columna izquierda, un LED en Naranja Señal confirma la selección y una guía de conexión dinámica SVG ilumina el panel inspector a la derecha. Este muestra especificaciones de hardware, escenarios reales ejecutados y un recuadro destacado titulado: *"Valor directo para un equipo IT"*.

### Pieza 5: Capacidades Compactas, Trayectoria en Acordeón y Contacto Táctil

*   **Matriz de Capacidades Técnicas:** Diseñada en 3 columnas amplias con tipografía legible, abandonando la saturación de párrafos:
    1.  *Soporte IT y Sistemas:* Despliegue de estaciones de trabajo, gestión de incidencias L1/L2, ticketing, soporte a usuarios presencial y en remoto.
    2.  *Redes, Virtualización y Entornos:* Segmentación LAN, subnetting, DHCP/DNS, hipervisores tipo 2 (VirtualBox), contenedores y directivas de red.
    3.  *Desarrollo Web y Datos:* Frontend estructurado (Astro, TypeScript, Tailwind), consumo e integración de APIs REST, bases de datos SQL relacionales.
*   **Trayectoria Profesional en Acordeón Limpio:** Módulos horizontales desplegables con jerarquía cronológica clara (Empresa, Cargo, Período, 2 badges representativos). El puesto actual más relevante (Leroy Merlín 2025–2026) permanece abierto por defecto; los restantes (DHL / MediaMarkt, Monbus, TCI Galicia / Concello de Lugo) se expanden suavemente al pulsar. En el margen lateral, un módulo compacto consolida la Formación Oficial (DAW en IES San Clemente, Certificado IFCD0210, Marketing y Comercio) y la competencia en Idiomas.
*   **Tarjeta de Contacto Físico:** Caja con biselado de hardware donde se destaca la dirección de correo profesional `agonzalez.develop@gmail.com`. Incluye un botón táctil "Copiar correo" con confirmación visual reactiva de 2 segundos, botones de redirección a LinkedIn y GitHub, y un formulario de mensaje libre de jerga ficticia.
*   **Detalles Transversales de Navegación:**
    *   Integración de `<ClientRouter />` nativo de Astro para transiciones de vista fluidas entre páginas sin refresco de pantalla.
    *   Paleta de comandos accesible (`Ctrl + K` o `Cmd + K`) adaptada al sistema de tokens Neo-Hardware.
    *   Animaciones de scroll activadas mediante `IntersectionObserver` subordinadas estrictamente a la directiva de accesibilidad `@media (prefers-reduced-motion: reduce)`.

## 4. Reglas Innegociables del Proyecto

1.  **Fidelidad Absoluta de la Información:** Queda terminantemente prohibido alterar, inflar o inventar empresas, funciones, métricas o títulos no especificados en el documento `docs/02-content-copy.md`.
2.  **Precisión Terminológica:** Se debe utilizar exclusivamente el acrónimo técnico internacional **"IT"** (*Information Technology*), descartando por completo términos en desuso o ambiguos como "TIC".
3.  **Privacidad y Localización:** Ubicación fijada estrictamente en "Santiago de Compostela · Remoto". No se publicará número de teléfono personal ni cláusulas de disponibilidad de desplazamiento.
4.  **Criterios de Calidad de Código:** Stack cerrado en Astro 5 SSG, TypeScript con tipado estricto habilitado (`strict: true`), Tailwind CSS v4 y gestión de dependencias centralizada vía pnpm. Tipografías cargadas localmente mediante bibliotecas `@fontsource`.
5.  **Métricas de Rendimiento Obligatorias:** Auditoría Lighthouse con puntuaciones mínimas de Performance >= 96, Accessibility = 100, Best Practices = 100, SEO = 100 y una estabilidad visual con Cumulative Layout Shift (CLS) inamovible de 0.00.
6.  **Documentación para Agentes:** Sincronización mandataria de las instrucciones operativas en `AGENTS.md` y `.agents/rules/` del repositorio para salvaguardar la coherencia de este sistema de diseño en futuras iteraciones.

## 5. Plan de Migración en 3 Fases dentro de Antigravity

La transición se ejecuta de manera progresiva y acumulativa sobre la estructura de código existente, sin alterar la configuración del repositorio git ni requerir reinicializaciones destructivas.
```

\+--------------------------------------------------------------------------------+  
\| PLAN MAESTRO DE MIGRACIÓN NEO-HARDWARE (3 FASES)                               \|  
\+--------------------------------------------------------------------------------+  
\| FASE A: Cimientos, Tipografía y Tokens de Estilo                               \|  
\|   1\. Instalación de paquetes: @fontsource/space-grotesk, plus-jakarta-sans.    \|  
\|   2\. Configuración de src/styles/global.css con la directiva @theme v4.        \|  
\|   3\. Actualización de BaseLayout.astro: integración de .       \|  
\|   4\. Rediseño de Header.astro (nuevo Isotipo) y Footer.astro (bloque oscuro).  \|  
\|   5\. Actualización de directivas en AGENTS.md y .agents/rules/.               \|  
\+--------------------------------------------------------------------------------+  
\| FASE B: Reconfiguración del Núcleo de la Portada                               \|  
\|   1\. Reconstrucción de Hero.astro (Bento Grid \+ Interruptor RRHH / Técnico).   \|  
\|   2\. Creación e integración de IncidentFlow.astro (Flujo de 4 pasos interactivo\|  
\|   3\. Depuración y síntesis de SkillsMatrix.astro hacia un formato condensado.  \|  
\+--------------------------------------------------------------------------------+  
\| FASE C: Módulos Interactivos Complejos, Detalle y Certificación                \|  
\|   1\. Renovación de ProjectsGrid.astro (Demos vivas Netwatch y LogLens).        \|  
\|   2\. Implementación de QuickViewDrawer.astro para previsualización accesible.  \|  
\|   3\. Transformación de Homelab.astro en el Rack Anodizado Oscuro (\#141416).    \|  
\|   4\. Migración de Experience.astro a sistema de acordeón minimalista.          \|  
\|   5\. Alineación de vistas /proyectos/\[slug\] y /cv con el Design System.        \|  
\|   6\. Batería de validación: pnpm run check, lint, build y auditoría Lighthouse.\|  
\+--------------------------------------------------------------------------------+

````

### Fase A: Infraestructura de Tokens, Tipografía y Estructura Base

1.  **Dependencias Tipográficas:** Instalar mediante pnpm las fuentes autoalojadas requeridas:
    ```bash
    pnpm add @fontsource/space-grotesk @fontsource/plus-jakarta-sans @fontsource/jetbrains-mono
    ```
2.  **Configuración Global de Estilos:** Sobrescribir `src/styles/global.css` implementando los tokens de la paleta Neo-Hardware, los estilos de matriz de puntos y los actuadores táctiles con biselado físico descritos en la Sección 2.
3.  **Layout y Transiciones:** Incorporar el componente `<ClientRouter />` dentro de `src/layouts/BaseLayout.astro`. Establecer por defecto el lienzo claro industrial (`bg-canvas-stone text-ink-primary`) y el modo oscuro específico para el HomeLab Rack y el pie de página.
4.  **Cabecera y Pie de Página:**
    *   Actualizar `src/components/Header.astro` incorporando el nuevo Isotipo vectorial Agonzalez, enlace rápido al selector de temas y navegación minimalista.
    *   Reescribir `src/components/Footer.astro` empleando el fondo Carbón Neutro Anodizado (`#141416`), micro-texto de especificaciones y enlaces externos de contacto.
5.  **Alineación de Reglas de IA:** Ajustar `AGENTS.md` y los archivos correspondientes en `.agents/rules/` para fijar las reglas de diseño, las prohibiciones visuales de la v1 y los patrones de interactividad permitidos.

### Fase B: Experiencia de Portada y Método Empírico

1.  **Hero Bento Asimétrico:** Reconstruir `src/components/Hero.astro`. Instanciar la retícula principal que alberga el titular tipográfico en `Space Grotesk`, el marco de imagen con bordes técnicos de precisión, el selector reversible de perspectiva (*Modo RRHH* vs. *Modo Técnico IT*) y el módulo de telemetría de hora y disponibilidad.
2.  **Flujo Metodológico de Incidencias:** Crear el componente `src/components/IncidentFlow.astro` con sus 4 estados de operación (*Aislar*, *Comunicar*, *Resolver*, *Documentar*), gestión de foco por teclado, barra de LEDs en Naranja Señal y visualización bivalente de competencia técnica y soft skill respaldada en datos del CV.
3.  **Condensación de Capacidades:** Modificar `src/components/SkillsMatrix.astro` reduciendo la densidad textual mediante el uso de contenedores limpios agrupados en los 3 dominios clave de soporte, infraestructura y desarrollo.

### Fase C: Demos Vivas, Rack de HomeLab, Acordeón y Validación

1.  **Rejilla de Proyectos y Demos Funcionales:**
    *   Actualizar `src/components/ProjectsGrid.astro` implementando la arquitectura Bento asimétrica.
    *   Construir la consola interactiva de comprobación de nodos en tiempo real para el proyecto estrella **Netwatch**.
    *   Construir el filtro interactivo de eventos en vivo para **LogLens**.
    *   Montar los paneles visuales sobrios para el proyecto comunitario **Halla** y la extensión de **Chrome Web Store**.
2.  **Drawer Lateral de Vista Rápida:** Implementar `src/components/QuickViewDrawer.astro` para permitir la inspección profunda de cada caso de estudio con accesibilidad certificada mediante teclado.
3.  **Rack Interactivo del HomeLab:** Reescribir `src/components/Homelab.astro` como un bastidor industrial sobre fondo de Aluminio Anodizado Oscuro (`#141416`), dotado de 4 hojas de servicio clicables y su respectivo panel inspector dinámico con trazado de guía SVG.
4.  **Acordeón de Trayectoria y Sección de Contacto:**
    *   Actualizar `src/components/Experience.astro` implementando filas desplegables fluidas mediante animaciones de transición de altura CSS.
    *   Configurar `src/components/Contact.astro` con la tarjeta táctil de copiado rápido del correo `agonzalez.develop@gmail.com` y acceso a redes profesionales.
5.  **Páginas Secundarias:** Adaptar las plantillas `src/pages/proyectos/[slug].astro` y `src/pages/cv.astro` para heredar de manera uniforme los tokens de color, las tipografías locales y la estructura de componentes del nuevo sistema de diseño.
6.  **Control de Calidad y Cierre de Release:**
    *   Ejecutar validación de tipos TypeScript: `pnpm run check`.
    *   Ejecutar análisis estático de código: `pnpm run lint`.
    *   Compilar el artefacto estático de producción: `pnpm run build`.
    *   Comprobar en navegador la ausencia de regresiones visuales y validar que la auditoría de rendimiento cumpla rigurosamente con los umbrales fijados (Lighthouse >= 96, A11y = 100, CLS = 0.00).
````

