# **01 \- Biblia del Proyecto: Web Personal Andrés González (Agonzalez)**

Especificación técnica integral, arquitectura de información y estrategia de marca profesional

# **1\. Resumen Ejecutivo y Visión del Producto**

## **1.1. Propósito de la Plataforma**

Diseñar, construir y desplegar la plataforma web profesional oficial de Andrés González Fernández (marca técnica: **Agonzalez**), radicada en Santiago de Compostela, Galicia. La solución actúa como un punto de verdad unificado que centraliza su perfil profesional, proyectos demostrables y competencias operativas con un estándar riguroso de ingeniería de software.

## **1.2. Posicionamiento Estratégico**

El posicionamiento se define formalmente como **Perfil Técnico Híbrido: Soporte IT (N1/Sistemas), Redes y Desarrollo Web (DAW)**. Este perfil se diferencia en el mercado mediante:

* **Capacidad de diagnóstico empírico:** Metodología estructurada de resolución de incidencias en sistemas operativos y capa de red.  
* **Comunicación resolutiva:** Traducción de casuísticas técnicas complejas a lenguaje operativo para usuarios corporativos y clientes.  
* **Fiabilidad operativa:** Estabilidad probada bajo entornos de alta concurrencia y demanda física/mental.  
* **Evolución continua y pragmática:** Formación académica reglada en curso complementada con infraestructura local propia (HomeLab).

## **1.3. Problema que Resuelve**

El mercado tecnológico adolece de polarización entre perfiles estrictamente de Helpdesk sin nociones de automatización y candidaturas juniors categorizadas engañosamente como "Full-Stack Senior". La web elimina esta ambigüedad:

* Evita el etiquetado artificial de perfiles sin sustento práctico real.  
* Supera las limitaciones del currículum tradicional en PDF, que oculta el criterio de diseño, la configuración de infraestructura y la arquitectura de código.  
* Demuestra dominio integral: diagnóstico de hardware/software, administración Linux (entorno base Fedora), entornos Windows, virtualización de servidores, contenedores Docker y desarrollo de utilidades web funcionales.

## **1.4. Coherencia Multicanal**

La plataforma se sincroniza de forma bidireccional con los canales oficiales del perfil profesional:

* **LinkedIn:** [linkedin.com/in/andres-gonzalez-fernandez/](https://linkedin.com/in/andres-gonzalez-fernandez/)  
* **GitHub:** [github.com/andresgf95](https://github.com/andresgf95)  
* **CV Imprimible / Descargable:** Orientado a puestos de entrada IT, soporte a sistemas y despliegues remotos o presenciales en Santiago de Compostela (omitiendo deliberadamente cláusulas de disponibilidad geográfica genéricas).

# **2\. Audiencias Objetivo y Objetivos de Conversión**

| Audiencia Objetivo | Perfil y Necesidades Críticas | Objetivo de Conversión (Acción Clave) | Métricas de Éxito Primarias |
| :---- | :---- | :---- | :---- |
| **Reclutadores IT / Talento RRHH** | Búsqueda activa de perfiles fiables y sin ambigüedades. Necesitan validar formación (DAW, IFCD0210), estabilidad y competencias transversales de forma ágil. | Escaneo completo del perfil en \< 45 segundos, validación de encaje y descarga del CV oficial en formato PDF. | Tasa de clics en descarga de CV, rebote menor al 40% y tiempo de permanencia en la sección de experiencia superior a 30s. |
| **Responsables Técnicos / Leads de Sistemas** | Validación de criterios técnicos reales, capacidades de troubleshooting, estructura de redes y calidad de código sin adornos cosméticos. | Inspección de repositorios en GitHub, verificación de la lógica de resolución en Netwatch/LogLens y consulta de arquitectura del HomeLab. | Clics dirigidos a repositorios técnicos de GitHub y lectura detallada de las fichas de proyecto (/proyectos/\[slug\]). |
| **Clientes y Colaboradores Freelance** | Necesidad de resolución puntual: pequeñas aplicaciones web, scripts de automatización de tareas o soporte informático especializado. | Contacto ágil y directo sin barreras de entrada ni formularios complejos que exijan registros. | Apertura del cliente de correo nativo vía enlace `mailto:`, copia de dirección en un clic y envíos a través del formulario directo. |

# **3\. Principios de Marca y Narrativa (Híbrido: Técnico \+ Humano)**

## **3.1. Tono de Voz y Reglas de Comunicación**

* **Sobrio, empírico y honesto:** Exposición analítica basada en hechos, métricas y resoluciones observables.  
* **Erradicación de clichés:** Queda estrictamente prohibido el uso de términos vacíos como *"ninja del software"*, *"rockstar de los datos"*, *"apasionado incansable"* o barras gráficas de progreso de conocimiento porcentual (ej. *"Java 80%"*).  
* **Normalización terminológica:** Se utilizará siempre el acrónimo estándar internacional **IT** (Tecnologías de la Información), descartando por completo el uso de variantes locales desfasadas como "TIC".

## **3.2. Regla de Evidencia Estricta**

Cada aseveración técnica o humana debe estar anclada a una experiencia verificable:

* **Formato de competencias (Soft Skills):** Toda habilidad interpersonal debe vincularse a un hecho operativo concreto (ejemplo: la orientación al cliente se respalda con el manejo diario de incidencias con usuarios y coordinación logística en Monbus y Leroy Merlin).  
* **Formato de proyectos (Hard Skills):** Estructura obligatoria en fichas y resúmenes:  
  * **Problema:** Brecha operativa detectada en un flujo de trabajo.  
  * **Solución:** Herramienta o arquitectura desplegada para mitigarla.  
  * **Stack:** Componentes técnicos utilizados con justificación.  
  * **Qué Demuestra:** Competencia operativa demostrada en producción o laboratorio.

## **3.3. Protocolo de Privacidad y Seguridad Personal**

* **Exclusión de datos sensibles:** No se publicará número de teléfono particular ni dirección postal exacta en la web pública.  
* **Ubicación declarada:** Santiago de Compostela, Galicia, España (disponible para esquemas presenciales locales, híbridos o remotos).  
* **Canales autorizados:**  
  * Correo electrónico corporativo/profesional: `agonzalez.develop@gmail.com`  
  * Redes profesionales: Perfil de LinkedIn y perfil de GitHub validados.  
  * Formulario transaccional protegido mediante mecanismos anti-spam desprovistos de trackers intrusivos (ej. honeypot o captcha sin cookies).

# **4\. Arquitectura de Información y Mapa del Sitio**

```
[ Landing Page Principal (/) ]
 ├── Hero Section (Identidad, Posicionamiento y CTA primarios)
 ├── Metodología Operativa ("Cómo Trabajo" - 4 Pilares)
 ├── Capacidades Técnicas (Soporte/Sistemas, Redes/Lab, Desarrollo/Datos)
 ├── Casos de Estudio y Proyectos (Grid 4 + HomeLab)
 ├── Trayectoria y Formación (Línea temporal consolidada)
 ├── Contacto Directo
 └── Pie de Página Técnico
 │
 ├── Casos de Estudio Detallados:
 │    ├── /proyectos/netwatch
 │    ├── /proyectos/halla
 │    ├── /proyectos/loglens
 │    └── /proyectos/chrome-extension
 │
 ├── Vista Optimizada para Impresión: /cv
 └── Archivo Estático: /cv-andres-gonzalez.pdf
```

## **4.1. Secuencia de Contenidos de la Página Principal (Home)**

* **1\. Navegación Principal (Sticky Header):** Logotipo minimalista "Agonzalez", enlaces directos ancla (*Sobre mí*, *Fortalezas*, *Capacidades*, *Proyectos*, *Trayectoria*, *Contacto*), botón selector de tema claro/oscuro y botón directo de descarga para el currículum.  
* **2\. Hero Section (Validación en 5 segundos):** Retrato profesional con iluminación neutra, título principal: *Soporte IT · Redes · Desarrollo Web*, extracto de valor de dos líneas, geolocalización clara en Santiago de Compostela y botones de acción principal (*Ver Proyectos*, *Contactar*).  
* **3\. Metodología Operativa ("Cómo Trabajo"):** Cuatro pilares fundamentales que vinculan capacidades humanas con evidencias:  
  * *Resolución de Problemas:* Desglose analítico de incidentes desde la capa física hasta la capa lógica.  
  * *Atención a Usuarios:* Escucha activa y pedagogía técnica derivada del soporte de nivel operativo.  
  * *Resiliencia y Trabajo Bajo Presión:* Experiencia en logística de alta concurrencia y entornos de ritmo elevado.  
  * *Pragmatismo Técnico:* Preferencia por herramientas robustas, documentadas y mantenibles frente a tendencias efímeras.  
* **4\. Capacidades Técnicas (Estructura en 3 Bloques):**  
  * *Soporte IT y Sistemas:* Linux (distribución principal: Fedora), administración de Windows 10/11/Server, mantenimiento de hardware, diagnóstico de fallos y clonación/recuperación de imágenes.  
  * *Redes, Virtualización y Entornos:* VirtualBox, VMware, orquestación ligera con Docker/Docker Compose, direccionamiento IPv4/IPv6, topologías LAN/VLAN, DHCP, DNS y configuración de switches/routers en HomeLab.  
  * *Desarrollo Web y Datos:* PHP, JavaScript vanilla/TypeScript moderno, HTML5/CSS3 semántico, frameworks reactivos (Astro/React según pertinencia), bases de datos relacionales (MySQL/MariaDB, SQLite) y control de versiones con Git/GitHub.  
* **5\. Proyectos Técnicos Destacados:**  
  * *Netwatch:* Monitor de latencia y estado de servicios de red locales con alertas y métricas operativas.  
  * *Halla:* Aplicación web enfocada a la gestión y búsqueda de recursos locales.  
  * *LogLens:* Parser y visualizador de registros del sistema para acelerar el análisis de incidencias.  
  * *Extensión Web para Chrome:* Utilidad publicada orientada a resolver una fricción concreta de productividad en el navegador.  
  * *Bloque Destacado "HomeLab y Laboratorio Local":* Espacio dedicado a explicar la arquitectura del servidor casero, segmentación de servicios, políticas de copias de seguridad e investigación constante.  
* **6\. Trayectoria y Formación Académica (Línea Temporal Consolidada):**  
  * *Leroy Merlin (2025 \- 2026):* Gestión operativa, coordinación logística, capacidad de trabajo en equipo multidisciplinar y soporte continuo.  
  * *Monbus:* Atención a usuarios en entorno crítico, manejo de aplicaciones corporativas de despacho y resolución de incidencias en tiempo real.  
  * *Experiencia en Marketing Digital y SEO:* Optimización técnica para motores de búsqueda, analítica web y estructuración semántica de contenidos.  
  * *CFGS Desarrollo de Aplicaciones Web (DAW):* IES San Clemente (en curso, modalidad a distancia).  
  * *Certificaciones Profesionales:* Confección y Publicación de Páginas Web (IFCD0210) y Certificado de Profesionalidad en Marketing Digital.  
  * *Idiomas:* Español y Gallego (nativos/bilingües), Inglés (competencia técnica para lectura de documentación y redacción de incidentes).  
* **7\. Contacto Directo:** Dirección de correo en texto plano con botón de copiado rápido al portapapeles con confirmación visual interactiva, enlaces a redes y formulario accesible.  
* **8\. Pie de Página:** Firma sobria, año actualizado automáticamente, enlaces de navegación, declaración técnica sobre ausencia de rastreadores invasivos y licencia del contenido.

# **5\. Dirección de Arte y Sistema de Diseño (Design System)**

## **5.1. Filosofía Visual y Modo de Despliegue**

La dirección visual adopta el paradigma de **Ingeniería Sobria y Cercana**. Comunica precisión y solidez técnica sin caer en la estética cruda de un terminal de comandos de los años 80 ni en plantillas comerciales sobrecargadas.

* **Dark-First por defecto:** Se adopta un modo oscuro suave como paleta por defecto, altamente confortable para lectura prolongada por parte de ingenieros y evaluadores de sistemas.  
* **Modo Claro Completo:** Soporte integral que respeta `prefers-color-scheme` del sistema operativo o la preferencia seleccionada manualmente en el selector de la interfaz, persistida en almacenamiento local (`localStorage`).

## **5.2. Definición Cromática (WCAG AA Cumplido)**

```
[ Paleta Primaria Dark ]          [ Paleta Primaria Light ]
Fondo:      #0B0F17 (Slate 950)   Fondo:      #F8FAFC (Slate 50)
Superficie: #111827 (Gray 900)    Superficie: #FFFFFF (Blanco puro)
Bordes:     #1F2937 (Gray 800)    Bordes:     #E2E8F0 (Slate 200)
Texto:      #F1F5F9 (Slate 100)   Texto:      #0F172A (Slate 900)

[ Acentos de Ingeniería ]
Primario:   #10B981 (Verde Esmeralda - Sistemas Operativos / "Healthy")
Secundario: #38BDF8 (Cian Técnico - Servicios / Redes)
```

* **Modo Oscuro:**  
  * Fondo Principal: `#0B0F17` (Slate profundo, minimiza la fatiga ocular).  
  * Superficie / Tarjetas: `#111827` (Gris frío con contraste suficiente).  
  * Bordes de Componentes: `#1F2937` (Delimitación sutil).  
  * Tipografía Base: `#F1F5F9` (Contraste 13.8:1 contra el fondo).  
  * Tipografía Secundaria / Metadatos: `#94A3B8`.  
* **Modo Claro:**  
  * Fondo Principal: `#F8FAFC` (Slate neutro claro).  
  * Superficie / Tarjetas: `#FFFFFF` (Blanco puro).  
  * Bordes de Componentes: `#E2E8F0` (Borde neutro).  
  * Tipografía Base: `#0F172A` (Contraste 15.2:1).  
  * Tipografía Secundaria / Metadatos: `#64748B`.  
* **Colores Semánticos y de Acento:**  
  * *Verde Esmeralda Operativo (`#10B981`):* Transmite estado óptimo de servicio (*status: operational*), resolución y fiabilidad.  
  * *Cian de Red (`#38BDF8`):* Utilizado como acento secundario para insignias de infraestructura y enlaces técnicos.

## **5.3. Sistema Tipográfico**

* **Cuerpo y Encabezados de Interfaz:** `Inter` o `Plus Jakarta Sans`. Excelente legibilidad en pantallas de alta densidad y proporciones neutrales.  
* **Notación Técnica y Badges:** `JetBrains Mono` reservada estrictamente para comandos de consola, etiquetas de arquitectura, puertos de red, parámetros de configuración y nombres de binarios/servicios.  
* **Estrategia de Carga:** Autoalojamiento estático mediante `@fontsource` en formatos WOFF2 para asegurar cero solicitudes a servidores de terceros (evitando bloqueos por regulaciones de privacidad y garantizando carga instantánea).

## **5.4. Recursos Gráficos y Microinteracciones**

* **Fotografía de Autor:** Retrato real en plano medio corto, expresión natural y accesible, fondo neutro desenfocado, sin retoques artificiales.  
* **Capturas Técnicas:** Imágenes reales en alta resolución de las interfaces de Netwatch, Halla, LogLens y la extensión de Chrome, optimizadas en WebP y AVIF con atributos `width` y `height` explícitos.  
* **Transiciones e Interactividad:** Curvas de aceleración tipo `cubic-bezier(0.4, 0, 0.2, 1)` con duración estricta de entre 150ms y 200ms. Compatibilidad total con la directiva `@media (prefers-reduced-motion: reduce)`.

# **6\. Requisitos del Sistema**

## **6.1. Requisitos Funcionales (RF)**

* **RF-01 (Conmutación de Tema):** Cambio de paleta oscuro/claro en un solo clic mediante botón flotante en la barra superior, sin parpadeo de estilos durante la carga (*Flash of Unstyled Content, FOUC*).  
* **RF-02 (Filtrado de Proyectos):** Filtrado dinámico en cliente de las tarjetas de casos de estudio por categorías: *Sistemas / Redes*, *Desarrollo Web*, *Automatización*.  
* **RF-03 (Acción Rápida de Contacto):** Botón adyacente a la dirección de correo electrónico que copie la cadena exacta `agonzalez.develop@gmail.com` al portapapeles del sistema, desplegando un estado de retroalimentación accesible ("Copiado").  
* **RF-04 (Gestión de Descarga del CV):** Enlace directo al archivo `/cv-andres-gonzalez.pdf` con headers HTTP correctos para descarga directa, junto con una ruta web (/cv) formateada con estilos `@media print` para impresión limpia.  
* **RF-05 (Detalle de Proyectos Modular):** Renderizado estático de fichas técnicas individuales a partir de archivos Markdown o MDX estructurados.  
* **RF-06 (Metadatos Automatizados):** Generación en tiempo de construcción (*build time*) del mapa del sitio (`sitemap.xml`), archivo `robots.txt` y etiquetas de Open Graph para previsualización enriquecida en LinkedIn y plataformas de mensajería.

## **6.2. Requisitos No Funcionales (RNF)**

| Identificador | Dimensión de Calidad | Especificación Técnica y Criterio de Medición |
| :---- | :---- | :---- |
| **RNF-01** | **Rendimiento (Core Web Vitals)** | Puntuación de **Lighthouse \>= 98** en Desktop y Mobile en Performance, Accessibility, Best Practices y SEO. LCP \< 1.2s, FID/INP \< 100ms, CLS \= 0\. |
| **RNF-02** | **Carga y Peso de Red** | El peso inicial total de la landing page transferida por red no debe superar los **150 KB** (excluyendo capturas de proyectos en caché). |
| **RNF-03** | **Diseño Adaptativo** | Compatibilidad responsive verificada en resoluciones desde 360x640px (móviles compactos) hasta 2560x1440px (pantallas QHD y 4K). |
| **RNF-04** | **Accesibilidad Universal** | Conformidad completa con las directrices **WCAG 2.1 Nivel AA**. Ratios de contraste comprobados, soporte íntegro de navegación por teclado y etiquetas `aria-*` semánticas. |
| **RNF-05** | **Privacidad y Cumplimiento Normativo** | Ausencia absoluta de cookies de seguimiento de terceros y scripts publicitarios. No requiere la inclusión de un banner de consentimiento intrusivo. |
| **RNF-06** | **Despliegue y Disponibilidad** | Servido sobre redes Edge de baja latencia con certificados TLS/HTTPS automáticos y compresión moderna (Brotli/Gzip activada). |

# **7\. Roadmap de Implementación y Criterios de Aceptación**

## **7.1. Fases de Desarrollo**

```
Fase 1: MVP v1.0 (Producción)
 ├── Estructura base SSG + Sistema de diseño funcional
 ├── Contenido 100% real (sin texto provisional)
 ├── 4 Fichas de proyectos + Bloque HomeLab
 ├── Descarga de CV + /cv para impresión
 └── Despliegue en Edge (Cloudflare/GitHub Pages)
       │
Fase 2: v1.1 - Pulido y Analítica
 ├── Diagramas de arquitectura en proyectos
 ├── Generación de imágenes Open Graph dinámicas
 ├── Analítica sin cookies (Cloudflare / Umami)
 └── Pruebas automatizadas de rendimiento en CI
       │
Fase 3: v2.0 - Escalabilidad
 ├── Internacionalización completa (i18n ES / EN)
 └── Sección técnica "Runbooks y Notas de Troubleshooting"
```

* **Fase 1: Producto Mínimo Viable (MVP v1.0)**  
  * Implementación de la plantilla semántica con motor estático (Astro o Next.js exportado a estático).  
  * Redacción y consolidación de todos los textos definitivos en español.  
  * Creación de las fichas de los cuatro proyectos y detalle del HomeLab.  
  * Aseguramiento del selector de modo oscuro/claro sin parpadeos.  
  * Generación del CV estandarizado en PDF y página `/cv`.  
  * Despliegue inicial continuo en Cloudflare Pages o GitHub Pages con dominio propio asignado.  
* **Fase 2: Pulido Técnico y Medición Ligera (v1.1)**  
  * Incorporación de diagramas de red y arquitectura técnica en SVG dentro de los casos de estudio.  
  * Generación automática de imágenes dinámicas para Open Graph (OG images en build time).  
  * Implementación de analítica ligera y respetuosa de la privacidad (Cloudflare Web Analytics o instancia de Umami autohospedada).  
  * Automatización de auditorías de Lighthouse mediante flujos de trabajo de GitHub Actions.  
* **Fase 3: Escalabilidad y Contenido Técnico Continuo (v2.0)**  
  * Soporte multilingüe (Español / Inglés) configurable por el usuario.  
  * Lanzamiento de la subsección *"Notas de Troubleshooting"*: bitácoras breves sobre diagnóstico de fallos en servidores Linux, configuración de Docker, segmentación de subredes y resolución de cuellos de botella reales en entornos locales.

## **7.2. Lista de Criterios de Aceptación (Definition of Done)**

Para considerar el despliegue a producción de cualquier iteración, se debe satisfacer el siguiente checklist sin excepciones:

- [ ] **Contenido Validado:** Cero bloques de texto genérico (*Lorem Ipsum*) y ausencia de valores porcentuales inventados en habilidades.  
- [ ] **Validación Cruzada de Enlaces:** Verificación con código de respuesta HTTP 200 de todos los hipervínculos externos (LinkedIn, perfil de GitHub, repositorios de proyectos y correo).  
- [ ] **Verificación de Descarga:** El enlace al CV descarga un archivo PDF de menos de 1 MB, perfectamente legible en monocromo y optimizado para sistemas ATS.  
- [ ] **Prueba de Modo Claro/Oscuro:** El cambio de paleta no produce saltos visuales ni textos ilegibles por contraste deficiente en ningún componente.  
- [ ] **Auditoría Automatizada de Lighthouse:** Puntuación documentada de 100/100 en Accesibilidad y Best Practices, y no menor a 98 en Rendimiento y SEO.  
- [ ] **Inspección de Accesibilidad por Teclado:** Se puede navegar por la totalidad del sitio utilizando únicamente la tecla `Tab`, con estados de foco (`:focus-visible`) contrastados.  
- [ ] **Metadatos y Redes Sociales:** Las etiquetas `<meta>` sociales devuelven previsualizaciones correctas en el depurador de Open Graph de LinkedIn y Twitter Card Validator.  
- [ ] **Ausencia de Dependencias Externas en Ejecución:** Las tipografías provienen del servidor local y no se inyectan librerías desde redes CDN de terceros no confiables.

