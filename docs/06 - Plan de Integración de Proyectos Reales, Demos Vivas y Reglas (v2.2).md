# **06 \- Plan de Integración de Proyectos Reales, Demos Vivas y Reglas (v2.2)**

Documento técnico de arquitectura e ingeniería para la plataforma web profesional andresgf.dev.

# **1\. Objetivo y Diagnóstico de la Actualización v2.2**

El objetivo central de la actualización v2.2 es sanear, profesionalizar y alinear el catálogo de proyectos expuesto en andresgf.dev con la realidad operativa, verificable y técnica del perfil de Andrés González Fernández.

## **1.1 Diagnóstico de Inconsistencias Heredadas**

* **Proyectos fantasma o sin despliegue:** El catálogo anterior contenía iniciativas en fase conceptual o sin entorno demostrable accesible (Halla, ContextXRay, Plataforma Audiovisual). Esto generaba una fricción reputacional directa con reclutadores y equipos técnicos.  
* **Metadatos e hipervínculos erróneos:** Casos críticos como Netwatch mostraban la etiqueta "Repositorio público", apuntando a hipervínculos inexistentes o fallidos, cuando en realidad se trata de un software de monitorización desarrollado en Python para un entorno local HomeLab con repositorio privado.  
* **Falta de tracción interactiva:** Existía una desconexión entre la propuesta de valor técnica y la experiencia de usuario: el portfolio mostraba representaciones pasivas de software interactivo sin permitir validar la competencia del profesional en vivo.

## **1.2 Directrices Clave de la Revisión v2.2**

* **Sustitución integral:** Reemplazar de forma atómica todo proyecto no verificable por proyectos desplegados en producción y utilidades operativas reales.  
* **Honestidad técnica estricta:** Reflejar con exactitud la naturaleza de cada proyecto (producción pública, desarrollo local HomeLab, repositorio privado o código abierto con licencia MIT).  
* **Demostrabilidad sin degradación de rendimiento:** Incorporar capacidades interactivas y entornos de ejecución en vivo sin comprometer el presupuesto de rendimiento establecido:  
  * Tamaño total transferido en la página de inicio (`/`) inferior a **150 KB gzip**.  
  * Métricas Core Web Vitals en umbrales óptimos: **Lighthouse \>= 96** en todas las categorías, **CLS \= 0** y **LCP \< 1.2s**.  
  * Preservación rigurosa de la línea gráfica **Neo-Hardware** (paleta basada en Piedra Cálida, bordes mecánicos de precisión y alto contraste tipográfico).

# **2\. Análisis de Viabilidad: Demos en Vivo dentro del Portfolio (Arquitectura Híbrida de 2 Niveles)**

## **2.1 Justificación Técnica: Inviabilidad de iframes en Portada (`/`)**

La inserción directa de etiquetas `<iframe>` cargadas de inicio en la raíz del sitio web queda terminantemente descartada por los siguientes factores de ingeniería:

* **Penalización crítica de métricas Web Vitals:** Cada marco embebido inicializa un árbol DOM independiente, subprocesos de parseo JavaScript y solicitudes HTTP en cascada de terceros. Esto degrada de forma terminal el Largest Contentful Paint (LCP) y pulveriza el presupuesto de transferencia (\< 150 KB).  
* **Fricción de coherencia estética Neo-Hardware:** Las aplicaciones externas operan con sistemas de diseño propios (frecuentemente interfaces oscuras o paletas de saturación diversa). Su inserción directa en la portada destruye la continuidad cromática del modo claro Piedra Cálida.  
* **Bloqueos por directivas de seguridad:** El intento de embebido directo expone el sitio a marcos vacíos derivados de políticas HTTP defensivas externas (`X-Frame-Options: DENY` o `Content-Security-Policy: frame-ancestors`).  
* **Ergonomía degradada en dispositivos móviles:** Los marcos de navegación incrustados generan colisiones de scroll vertical, atrapando el foco del usuario y arruinando la navegación táctil.

## **2.2 Solución Arquitectónica Híbrida en 2 Niveles**

```
+-------------------------------------------------------------------------------+

| NIVEL 1: Portada (/) -> Bento Grid                                            |
|---|
| [ SystemdCraft Builder ]    [ LogLens Inspector ]    [ Netwatch LAN Monitor ] |
+---------------------------------------+---------------------------------------+
                                        | (Navegación al detalle)
                                        v
+-------------------------------------------------------------------------------+
| NIVEL 2: Ficha Técnica (/proyectos/[slug])                                    |
| Sandboxing bajo demanda (Click-to-Mount)                                      |
| [ Preview Estática WebP ] ---> Click "Probar en vivo" ---> [ <iframe> Seguro ]|
+-------------------------------------------------------------------------------+
```

### **Nivel 1 — Micro-herramientas Nativas en el Bento Grid de Portada (`/`)**

Se implementan componentes interactivos desacoplados, programados en TypeScript nativo, con un peso total combinado inferior a **4 KB gzip** y cero dependencias externas. Estos widgets respetan los tokens visuales del sistema Neo-Hardware y ofrecen valor técnico inmediato:

* **SystemdCraft Mini-Builder:**  
  * **Presets reales:** Selector entre *Script Python*, *Copia rsync* y *Worker Node.js*.  
  * **Endurecimiento de seguridad en vivo:** Conmutadores funcionales para directivas reales: `NoNewPrivileges=true`, `PrivateTmp=true` y `ProtectSystem=strict`.  
  * **Métricas dinámicas:** Cálculo reactivo de puntuación de seguridad (p. ej., de 60 a 95 / 100\) en función de las directivas activas.  
  * **Salida interactiva:** Previsualización reactiva de la unidad `.service` resultante con botón de copiado directo al portapapeles y enlace saliente: `Abrir constructor completo -> https://andresgf95.github.io/SystemdCraft/`.  
* **LogLens Mini-Inspector:**  
  * **Filtrado por severidad:** Segmentación operativa en tiempo real para eventos de tipo `ALL`, `ERROR`, `WARN` e `INFO`.  
  * **Búsqueda instantánea:** Filtrado en memoria de líneas de registro mediante coincidencia de texto predictivo.  
  * **Anonimizador en cliente:** Interruptor funcional "Anonimizar datos" ejecutado mediante expresiones regulares nativas para enmascarar en vivo direcciones IP privadas (`192.168.x.x`, `10.x.x.x`), rutas de sistema de archivos (`/home/user/...`) y correos electrónicos.  
  * **Navegación:** Enlace directo: `Abrir analizador completo -> https://andresgf95.github.io/loglens/`.  
* **Netwatch LAN Monitor (Consola HomeLab):**  
  * **Panel demostrativo interactivo:** Simulación reactiva de sondeo y latencias de topología de red local previamente construida.  
  * **Transparencia técnica:** Etiquetado inequívoco como `Python · Entorno local / HomeLab`, sin enlaces ficticios a repositorios públicos.

### **Nivel 2 — Sandbox en Vivo Bajo Demanda (Click-to-Mount) en Páginas de Detalle (`/proyectos/[slug]`)**

Para aquellos proyectos marcados con la propiedad `embeddable: true` en su frontmatter, se implementa un patrón diferido de montaje bajo demanda:

1. **Estado inicial estático:** La página de detalle renderiza una captura optimizada WebP dentro de un contenedor rígido con proporción 16:9 / 16:10. Se presentan dos acciones claras: *"Probar app en vivo aquí"* y *"Abrir en nueva pestaña"*.  
2. **Ciclo de vida del montaje:** El elemento `<iframe>` **no existe en el DOM inicial**. Se instancia única y exclusivamente tras un evento `click` voluntario del usuario sobre el botón interactivo, asegurando un consumo de **0 KB adicionales** durante la carga de la página.  
3. **Aislamiento y atributos defensivos obligatorios:**

```
<iframe
  src="https://..."
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"
  loading="lazy"
  referrerpolicy="no-referrer"
  title="Demo interactiva de [Nombre del Proyecto]"
  class="w-full h-full border-0 rounded-md"
></iframe>
```

4. **Validación previa de cabeceras HTTP:** Antes de autorizar `embeddable: true`, el pipeline técnico verifica la accesibilidad mediante:

```
curl -sI https://url-del-proyecto.com | grep -Ei 'x-frame-options|content-security-policy'
```

   Si se detecta `X-Frame-Options: DENY`, `SAMEORIGIN` o directivas `frame-ancestors` restrictivas, el proyecto debe registrarse obligatoriamente con `embeddable: false`, sustituyendo el sandbox por un acceso directo saliente.

   

5. **Configuración de seguridad en el servidor (`public/_headers`):**  
   Actualización estricta de la directiva `frame-src` en la cabecera `Content-Security-Policy` sin recurrir a comodines (`*`):

```
Content-Security-Policy: ... frame-src 'self' https://andresgf95.github.io https://file-converter-xi.vercel.app https://currencyx-alpha.vercel.app https://marketer-seven.vercel.app;
```

# **3\. Catálogo Definitivo de Proyectos v2.2 (Tabla Maestra de Verdad)**

| Proyecto / Slug | Categoría | Estado y Despliegue | Visibilidad y Licencia | URLs de Producción y Código | Stack Tecnológico | Resumen Funcional | Integración en Portada |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| **SystemdCraft**`systemdcraft` | Sistemas / Linux (Destacado \#1) | En producción(GitHub Pages) | Repositorio públicoLicencia MIT | **Live:** `https://andresgf95.github.io/SystemdCraft/`**Repo:** `https://github.com/andresgf95/SystemdCraft` | TypeScript, HTML5/CSS3, systemd (.service / .timer), 100% Client-side | Constructor visual en navegador para unidades systemd con validación de calendarios, endurecimiento de directivas y exportación de archivos lista para despliegue. | Widget interactivo nativo Mini-Builder (presets, directivas y cálculo dinámico). |
| **LogLens**`loglens` | Sistemas / Diagnóstico (Destacado \#2) | En producción(GitHub Pages) | Repositorio públicoLicencia MIT | **Live:** `https://andresgf95.github.io/loglens/`**Repo:** `https://github.com/andresgf95/loglens` | TypeScript, Regex, Parseo (.log, .txt, .jsonl), 100% local | Analizador de registros en navegador con filtrado por severidad, búsqueda por expresiones regulares, histograma de actividad temporal y anonimización de trazas. | Widget interactivo nativo Mini-Inspector con enmascaramiento reactivo de IPs y rutas. |
| **Netwatch**`netwatch` | Redes / HomeLab | Ejecución local(HomeLab) | Repositorio privado | **Live:** No aplica (Entorno local)**Repo:** No disponible (Privado) | Python, Sockets, ICMP, Monitorización LAN, Linux | Herramienta en Python para inventariado, latencias y comprobación de disponibilidad de servicios expuestos en red local HomeLab. | Consola interactiva demostrativa con topología de red simulada. |
| **Convertit**`convertit` | Desarrollo Web / Utilidades | En producción(Vercel) | Repositorio privadoLicencia MIT | **Live:** `https://file-converter-xi.vercel.app`**Repo:** No disponible (Privado) | TypeScript, Web APIs nativas, Canvas/Blob, Local-first | Conversor de formatos de ficheros multimedia y documentos en cliente, garantizando absoluta privacidad al prescindir de transferencia a servidores. | Captura WebP Neo-Hardware \+ badge `100% local · 0 subidas`. |
| **Tasora**`tasora` | Desarrollo Web / Datos | En producción(Vercel) | Repositorio privado | **Live:** `https://currencyx-alpha.vercel.app`**Repo:** No disponible (Privado) | TypeScript, REST APIs (BCE, CoinGecko, Gold API), Gráficos reactivos | Conversor multidivisa, criptoactivos y metales preciosos con cálculo de evolución temporal, utilidades freelance y almacenamiento en navegador. | Captura WebP Neo-Hardware \+ badge `Datos en vivo · Sin registro`. |
| **CV Builder**`cv-builder` | Desarrollo Web / Producto | En producción(Vercel) | Repositorio privado | **Live:** `https://marketer-seven.vercel.app`**Repo:** No disponible (Privado) | JavaScript, Generación ATS, Motor PDF, Importación JSON/LinkedIn | Generador de currículums orientados a superar filtros ATS, con validación de diseño en vivo, cálculo de legibilidad y exportación nativa a PDF. | Captura WebP Neo-Hardware \+ badge `ATS en vivo · Sin registro`. |

## **Proyectos Excluidos de la Portada v2.2 por Criterio de Rigor**

* **ContextXRay, Plataforma Audiovisual y Halla:** Retirados formalmente de la portada y del Bento Grid. No se publicarán en el escaparate principal hasta disponer de versiones estables, desplegadas y auditadas en producción.  
* **Xestión Fogar:** Descartado como proyecto público navegable al procesar estructuras de datos domésticas privadas. Se evaluará a futuro exclusivamente como caso de estudio técnico con datos anonimizados.

# **4\. Contrato de Datos (Esquema Zod en `src/content.config.ts`)**

La colección `projects` debe estructurarse obligatoriamente bajo el siguiente esquema TypeScript respaldado por Zod, garantizando la consistencia tipada en tiempo de compilación y aplicando validaciones lógicas cruzadas:

```
import { defineCollection, z } from 'astro:content';

export const collections = {
  projects: defineCollection({
    type: 'content_layer',
    schema: z
      .object({
        title: z.string().min(1, 'El título es obligatorio'),
        slug: z.string().min(1, 'El slug identificativo es obligatorio'),
        subtitle: z.string().min(1, 'El subtítulo técnico es obligatorio'),
        summary: z.string().min(1, 'El resumen ejecutivo es obligatorio'),
        category: z.enum(['sistemas-redes', 'desarrollo-web', 'utilidades-it']),
        featured: z.boolean().default(false),
        order: z.number().int().positive(),
        visibility: z.enum(['public', 'private']),
        deploymentStatus: z.enum(['live', 'local', 'wip']),
        liveUrl: z.string().url().optional(),
        repoUrl: z.string().url().optional(),
        embeddable: z.boolean().default(false),
        interactiveWidget: z
          .enum(['systemdcraft', 'loglens', 'netwatch', 'none'])
          .default('none'),
        stack: z.array(z.string()).min(1, 'Debe especificarse al menos una tecnología'),
        badges: z.array(z.string()).default([]),
        screenshot: z.string().optional(),
      })
      .refine(
        (data) => {
          // Si el repositorio es privado, no puede existir repoUrl pública
          if (data.visibility === 'private' && data.repoUrl) {
            return false;
          }
          return true;
        },
        {
          message:
            'Inconsistencia de seguridad: Un proyecto con visibility "private" no puede definir una "repoUrl".',
          path: ['repoUrl'],
        }
      )
      .refine(
        (data) => {
          // Si está en producción (live), debe existir liveUrl
          if (data.deploymentStatus === 'live' && !data.liveUrl) {
            return false;
          }
          return true;
        },
        {
          message:
            'Un proyecto con deploymentStatus "live" exige una "liveUrl" válida y accesible.',
          path: ['liveUrl'],
        }
      ),
  }),
};
```

# **5\. Regla Permanente del Repositorio (`.agents/rules/projects-and-demos.md`)**

El siguiente bloque define las directrices maestras que regirán el comportamiento de desarrollo de agentes e ingenieros sobre el repositorio:

```
# Directiva Técnica: Proyectos, Demostraciones y Consistencia de Portfolio

## Regla 1: Honestidad de Estado, Visibilidad y Código Fuente
* Queda estrictamente prohibido enlazar a repositorios marcados como privados o asociar etiquetas de "Repositorio público" a proyectos cuyo código fuente no sea auditable bajo licencias permisivas.
* Ningún desarrollo sin despliegue activo o en fase de diseño preliminar podrá listarse como solución en producción. Proyectos locales o de laboratorio deben etiquetarse sin excepción bajo el descriptor de infraestructura real (ej. "Python · Entorno local / HomeLab").

## Regla 2: Presupuesto de Rendimiento en Página Principal (/)
* Se prohíbe el renderizado o inserción en el DOM de elementos <iframe> durante la carga inicial de la página raíz.
* La suma de las micro-herramientas nativas interactivas (SystemdCraft, LogLens, Netwatch) no podrá superar un peso combinado de 4 KB gzip.
* Queda vetada la instalación de librerías externas de interfaz para la interacción del Bento Grid. Todo widget debe implementarse en TypeScript nativo.

## Regla 3: Protocolo Defensivo para Embebidos Bajo Demanda
* La activación del atributo `embeddable: true` en /proyectos/[slug] requiere la auditoría previa de las cabeceras HTTP de origen:
  curl -sI [URL] | grep -Ei 'x-frame-options|content-security-policy'
* Todo iframe interactivo diferido debe implementar los atributos:
  sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"
  loading="lazy"
  referrerpolicy="no-referrer"
* La cabecera Content-Security-Policy en public/_headers debe listar individualmente los dominios admitidos en frame-src. Queda estrictamente prohibido el uso de comodines (*).

## Regla 4: Coherencia de Diseño Neo-Hardware y Accesibilidad
* Los widgets deben integrarse de forma fluida en el esquema de temas (Piedra Cálida / Modo Oscuro) sin rupturas de contraste.
* Se exige compatibilidad por teclado total en controles interactivos (tabulación lógica, focus visibles mecánicos).
* Los componentes deben incorporar atributos ARIA semánticos: role="switch", aria-pressed, aria-live="polite".
* Todo cambio debe verificar el cumplimiento de las pautas WCAG 2.1 nivel AA mediante el motor Axe Core sin registrar advertencias.

## Regla 5: Sincronización Obligatoria con el Currículum Vitae (/cv y PDF)
* Cualquier mutación en la selección de proyectos destacados debe trasladarse inmediatamente al template src/pages/cv.astro.
* Es mandatorio ejecutar el script `pnpm run generate:cv` y comprobar que el documento PDF resultante mantenga una extensión exacta de 1 página A4 y un peso inferior a 500 KB.
```

# **6\. Sincronización del Currículum (`/cv` \+ PDF)**

Para mantener una alineación simétrica entre la presencia web y la documentación enviada a procesos de selección, la sección *"Proyectos Técnicos y Laboratorio Personal"* en `src/pages/cv.astro` debe estructurarse con los siguientes 5 activos troncales:

1. **SystemdCraft:** Constructor visual en navegador para generación de unidades systemd (`.service` / `.timer`), verificación de directivas de endurecimiento (*hardening*) y exportación para servidores Linux. (TypeScript, Linux, 100% Client-side).  
2. **LogLens:** Analizador visual de registros de diagnóstico con filtrado mediante expresiones regulares, histograma temporal y anonimización de direcciones IP/rutas locales. (TypeScript, Regex).  
3. **Netwatch:** Sistema en Python para monitorización y auditoría continua de red local en laboratorio HomeLab: descubrimiento de hosts, cálculo de latencias e inventario de puertos. (Python, Sockets, Redes).  
4. **Convertit:** Conversor local-first de ficheros y assets visuales en cliente sin envío de datos a servidores externos, optimizado para privacidad y rapidez operativa. (TypeScript, Web APIs).  
5. **HomeLab Operativo:** Infraestructura de virtualización e ingeniería de sistemas: estación de trabajo dual-boot Fedora / Windows 11 Pro, entornos virtualizados Debian 13 y Kali en VirtualBox, contenedores Docker y suite USB multi-boot de diagnóstico y rescate.

## **Acciones de Saneamiento en CV**

* Retirar definitivamente la mención a Halla del currículum web y de la versión impresa hasta su despliegue operativo.  
* Ejecutar la regeneración del documento físico mediante el pipeline de Puppeteer:

```
pnpm run generate:cv
```

* **Criterio de aceptación:** El archivo `public/cv-andres-gonzalez.pdf` debe consolidarse estrictamente en **una única página A4**, con un peso de archivo menor a **500 KB** y conteniendo los hipervínculos funcionales a `andresgf.dev` y `SystemdCraft`.

# **7\. Activos Gráficos y Plan de Verificación Determinista (E2E)**

## **7.1 Gestión de Activos Gráficos**

Las capturas de interfaz se alojan en el directorio `src/assets/images/projects/`, optimizadas en formato WebP con un límite estricto de **140 KB** por archivo y relación de aspecto consistente (16:10 o 16:9):

* `systemdcraft.webp`  
* `loglens.webp`  
* `convertit.webp`  
* `tasora.webp`  
* `cv-builder.webp`

*Reserva defensiva:* Si un activo gráfico no se encuentra disponible durante el renderizado estático, el componente visual aplicará un contenedor fallback estructurado con la estética Neo-Hardware, exponiendo los metadatos técnicos, el stack y el selector de acciones sin deformar la rejilla.

## **7.2 Batería de Validación Automatizada**

Tras completar la integración de la versión v2.2, se ejecutará la secuencia de validación integral del repositorio:

```
pnpm run check
pnpm run lint
pnpm run format:check
pnpm run build
pnpm run generate:cv
```

## **7.3 Pruebas de Integración E2E (Playwright)**

Se configuran los siguientes tests de regresión en la suite automatizada para blindar las reglas de entrega:

* **Inspección de iframes en Portada:**  
  Evaluar que la carga de `http://localhost:4321/` contenga exactamente `0` elementos de tipo `iframe` en el árbol DOM inicial.  
* **Interactividad de SystemdCraft Mini-Builder:**  
  Simular el cambio de preset a *Worker Node.js*, conmutar `ProtectSystem=strict`, comprobar que el indicador numérico de endurecimiento se incrementa de forma coherente y verificar que el bloque de previsualización de texto incluye las directivas seleccionadas.  
* **Anonimización en LogLens Mini-Inspector:**  
  Introducir una cadena de log conteniendo una IP privada y una cuenta de correo, activar el switch de anonimización y verificar mediante aserciones de texto que los datos han sido transformados en cadenas enmascaradas `[REDACTED_IP]` / `[REDACTED_EMAIL]`.  
* **Privacidad de Enlaces a Repositorios:**  
  Escanear todas las fichas de proyectos con `visibility === 'private'` y asegurar que ningún nodo contenga hipervínculos a dominios de `github.com`.  
* **Auditoría de Accesibilidad (Axe Core):**  
  Ejecutar el escaneo completo WCAG 2.1 AA sobre `/`, `/proyectos/systemdcraft`, `/proyectos/convertit` y `/cv` en modos claro y oscuro, exigiendo cero violaciones reportadas.  
* **Integridad del Currículum PDF:**  
  Inspeccionar mediante utilidades de análisis de PDF que `public/cv-andres-gonzalez.pdf` consta de exactamente **1 página**, con un tamaño de transferencia inferior a **500 KB** y presencia verificada de los términos clave de producción.

