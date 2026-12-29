# **05 \- Plan Maestro v2.1: Pulido Neo-Hardware, Nuevo CV (ATS \+ PDF) y Lanzamiento**

Guía técnica integral y directiva de implementación para la plataforma web profesional de Andrés González Fernández (Agonzalez).

# **1\. Resumen de Estado y Diagnóstico v2.0 → v2.1**

## **Base Técnica Verificada**

La auditoría funcional de la versión v2.0 ratifica la solidez estructural del proyecto: arquitectura sobre Astro 5 en generación estática pura (SSG), tipado estricto con TypeScript, maquetación con Tailwind CSS v4 y un bundle cliente optimizado de aproximadamente 6.9 KB JavaScript gzippeado. La suite de pruebas cuenta con 18 tests E2E y análisis de accesibilidad Axe (WCAG AA) totalmente en verde, manteniendo cero errores en consola y un rendimiento de carga instantáneo.

## **Hallazgo Visual Decisivo**

La evaluación comparativa de interacción demuestra que el modo claro industrial (Piedra Cálida `#F2F1EC`, blanco papel `#FFFFFF`, acentos Naranja Señal `#FF4D00` y Azul Eléctrico `#2563EB`) expresa con máxima fidelidad la identidad Neo-Hardware: evoca instrumental técnico de medición, manuales de laboratorio y consolas operativas. Frente a un modo oscuro estándar de estética plana, el esquema claro multiplica la diferenciación profesional de Andrés. La versión 2.1 se concibe como un refinamiento sistemático para transformar una arquitectura técnicamente correcta en una experiencia memorable y distintiva.

## **Los 8 Ajustes Quirúrgicos Obligatorios (v2.1)**

| Módulo / Componente | Diagnóstico Previo (v2.0) | Especificación de Corrección Quirúrgica (v2.1) | Impacto Técnico / UX |
| :---- | :---- | :---- | :---- |
| **01\. Política de Tema (Light-First)** | La primera visita hereda `prefers-color-scheme: dark` del SO; arrastra la clave antigua de localStorage. | Forzar Light-First absoluto en carga inicial. Migrar la clave a `agonzalez-theme-v2`. Si no existe guardado previo, renderizar siempre esquema claro. | Identidad de marca inmediata; sin desajustes de contraste visual en la primera impresión. |
| **02\. Integridad de Texto (Sin Truncados)** | Uso de `line-clamp-2` y `line-clamp-3` en tarjetas de Hero y Capacidades Técnicas provocando cortes abruptos. | Supresión absoluta de `line-clamp`. Reescribir textos y calibrar verticalmente las tarjetas para albergar párrafos completos con holgura. | Cero elisiones arbitrarias (`...`); jerarquía tipográfica editorial fluida y legible. |
| **03\. Escala y Presencia en Desktop** | El contenedor principal `max-w-5xl` queda estrecho en monitores \>= 1440px; el titular H1 carece de pegada. | Escalar contenedor a `max-w-6xl` (1152px–1200px). H1 tipográfico en `Space Grotesk` con escala fluida `clamp(2.5rem, 5vw, 4.25rem)` y tracking ajustado. | Sensación de sistema de instrumentación avanzado y alta jerarquía visual en pantalla grande. |
| **04\. Tarjeta Derecha del Hero** | Gráfico vectorial oscuro con exceso de espacio vacío superior e inferior; desbalance respecto al texto izquierdo. | Reemplazar contenedor con marco editorial estilizado en ratio `aspect-[4/3]` o `aspect-[4/5]`, preparado para la imagen real `andres-portrait.webp`. | Protagonismo balanceado; sustitución directa del placeholder por la fotografía real. |
| **05\. Bento Grid de Proyectos** | Halla y Extensión Chrome emplean iconos estáticos/SVGs genéricos sin interactividad. | Implementar mini-vistas funcionales dedicadas: tarjeta interactiva con selector de estado en Halla y mini-popup v1.1 funcional en Extensión Chrome. | Muestra capacidades técnicas tangibles antes de abrir el repositorio o demo. |
| **06\. Pulido de Micro-componentes** | Conector SVG del Rack HomeLab flota desconectado en ciertas resoluciones; la paleta `Ctrl + K` repite categorías. | Anclar nodos del bus del HomeLab a coordenadas CSS fijas. Agrupar resultados de `Ctrl + K` bajo cabeceras únicas (`ACCIONES`, `NAVEGACIÓN`, `PROYECTOS`). | Limpieza visual de precisión milimétrica; reducción de ruido cognitivo en la búsqueda rápida. |
| **07\. Chispa y Dinamismo Controlado** | Interacciones estáticas y conmutadores sin respuesta táctil suficiente; estética aséptica en detalles de ubicación. | Coordenadas industriales fijas (`42.88° N · 8.54° W - Santiago de Compostela`); transición de acento dinámico: Naranja Señal en `Modo RRHH`, Azul Eléctrico en `Modo Técnico IT`. | Micro-interacciones reactivas con feedback háptico-visual claro y coherencia de rol. |
| **08\. Resiliencia del Contacto** | Formulario HTML dependiente de cliente estático sin backend definido; riesgo de mensajes desatendidos. | Arquitectura híbrida: envío vía endpoint (`PUBLIC_WEB3FORMS_KEY` o Formspree) con degradación elegante a `mailto:` estructurado y copiado de email. | Garantía de contacto total sin depender de servidor dedicado ni perder consultas de reclutadores. |

# **2\. Rediseño Integral del Currículum Vitae (/cv \+ Generación de PDF)**

## **Diagnóstico de la Versión Anterior**

El archivo PDF previo presentaba severas limitaciones operativas: estructura visual plana similar a una exportación de texto sin formato, saturación de bloques de texto denso que impedían la lectura rápida, inclusión inconsistente del alias en mayúsculas `(AGONZALEZ)` junto al nombre legal, y un desbordamiento involuntario hacia una segunda página ocupada por apenas cuatro líneas huérfanas.

## **Principios de Ingeniería del Nuevo CV v2.0 (1 Página A4 Exacta)**

* **Compatibilidad ATS Garantizada:** Estructura de lectura lineal en árbol de nodos DOM estricto. Cero tablas anidadas ilegibles, cero barras de progreso gráfico para habilidades, cero iconos sustituyendo palabras clave y total ausencia de capas rasterizadas sobre información crítica.  
* **Identidad Neo-Hardware Editorial:** Cabecera con filete técnico industrial de 3px en Naranja Señal (`#FF4D00`), micro-bordes separadores de sección en gris piedra `#D4D1C7`, tipografía de títulos en `Space Grotesk`, desarrollo de cuerpo en `Plus Jakarta Sans` y metadatos/fechas en `JetBrains Mono`. Márgenes perimetrales fijos entre 11 mm y 13 mm.  
* **Encabezado Formal:**  
  * H1: Andrés González Fernández  
  * Subtítulo: Soporte Técnico IT · Sistemas, Redes y Desarrollo Web  
  * Línea de contacto consolidada: Santiago de Compostela, Galicia (Remoto / Presencial) · agonzalez.develop@gmail.com · linkedin.com/in/andres-gonzalez-fernandez · github.com/andresgf95

## **Arquitectura de Contenidos del CV (Bloques Calibrados)**

### **Bloque 1: Perfil Profesional (Máximo 3 líneas)**

Técnico IT con perfil multidisciplinar enfocado en soporte a usuarios, administración de sistemas (Linux/Windows), despliegue de redes locales y desarrollo web moderno. Combina método analítico de diagnóstico, capacidad demostrada de resolución bajo presión en entornos de alta demanda y comunicación empática orientada al cliente interno y externo.

### **Bloque 2: Experiencia Laboral Relevante**

* **Operaciones Logísticas — Leroy Merlín** (2025–2026)  
  * Gestión operativa en BackOffice y terminales de radiofrecuencia (RF) para control de inventario y resolución de discrepancias de stock.  
  * Intermediación con el portal de tránsito interno, asegurando sincronización de flujos y cumplimiento de tiempos de respuesta en equipo.  
* **Operativa Logística y Fulfillment — DHL / MediaMarkt** (2026)  
  * Ejecución de procesos de clasificación, trazabilidad y preparación de pedidos bajo cumplimiento riguroso de SLAs de entrega.  
  * Identificación de incidencias en cadena de suministro con escalado y documentación ágil en sistemas de gestión centralizados.  
* **Administrativo de Tráfico y Soporte a Usuarios — Monbus** (2022)  
  * Soporte técnico N1 a usuarios y personal de flota: configuración de hardware, diagnóstico de smartphones corporativos y gestión de accesos.  
  * Resolución directa de incidencias de software de gestión, canalizando averías críticas hacia los equipos de sistemas centrales.  
* **Marketing Digital y Posicionamiento Web — TCI Galicia / Concello de Lugo** (2019–2021)  
  * Mantenimiento técnico de portales web municipales (proyecto Arqueolucus), auditorías de indexación y optimización de rendimiento en buscadores.

### **Bloque 3: Proyectos Técnicos y Laboratorio Personal**

* **Netwatch:** Monitorización y escaneo pasivo/activo de redes locales con detección de caídas, cálculo de latencias e interfaz reactiva (JS/TS, Node.js, Shell).  
* **LogLens:** Utilidad CLI para parsing, depuración y clasificación automatizada de registros de auditoría y trazas de sistema (Bash, Python, Regex).  
* **Halla:** Plataforma web comunitaria orientada a la economía circular con sistema de inventario y filtros de estado en tiempo real (Astro, TypeScript, SQLite).  
* **Extensión Chrome Web Store (v1.1):** Módulo de productividad validado en tienda oficial bajo especificación Manifest V3, optimizando flujos de trabajo diario.  
* **HomeLab Operativo:** Infraestructura local con doble arranque (Fedora Workstation / Windows 11 Pro), virtualización KVM/VirtualBox (Debian 13, Kali), orquestación Docker y pendrive multi-boot Ventoy para tareas de rescate y despliegue rápido.

### **Bloque 4: Competencias Técnicas Estructuradas**

* **Soporte IT y Sistemas:** Diagnóstico de hardware, Windows 10/11 Pro, GNU/Linux (Fedora, Debian, Ubuntu), Active Directory (básico), gestión de permisos, ticketing y asistencia remota.  
* **Redes y Entornos:** TCP/IP, DNS, DHCP, VLANs, enrutamiento básico, Wireshark, Docker, VirtualBox, SSH, terminales Bash/PowerShell y copias de seguridad.  
* **Desarrollo Web y Datos:** HTML5 semántico, CSS3/Tailwind, JavaScript, TypeScript, Astro, Node.js, Git/GitHub, SQL relacional (PostgreSQL/MySQL) y Java (POO).

### **Bloque 5: Formación Académica, Certificaciones e Idiomas**

* **CFGS Desarrollo de Aplicaciones Web (DAW)** — IES San Clemente (En curso: Java y SQL; aprobados Sistemas Informáticos, LMSGI, Entornos de Desarrollo, FOL y EIE).  
* **Certificado de Profesionalidad Nivel 3:** Desarrollo de Aplicaciones con Tecnologías Web (IFCD0210).  
* **Certificado de Profesionalidad Nivel 3:** Gestión de Marketing y Comunicación.  
* **Idiomas:** Castellano (Nativo) · Gallego (Nativo) · Inglés (Intermedio B1/B2 técnico, lectura y redacción fluida de documentación).

## **Pipeline de Generación Determinista (`scripts/generate-cv.mjs`)**

El proceso automatizado se implementa con Playwright sobre la ruta estática compilada de Astro, controlando dimensiones físicas para garantizar que el archivo nunca supere una hoja.

```js
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument } from 'pdf-lib';

async function generateCvPdf() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const targetUrl = process.env.CV_RENDER_URL || 'http://localhost:4321/cv';
  await page.goto(targetUrl, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });

  const outputPath = path.resolve('public/cv-andres-gonzalez.pdf');
  
  await page.pdf({
    path: outputPath,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' }
  });

  await browser.close();

  // Validación estricta de una sola página y peso
  const pdfBytes = fs.readFileSync(outputPath);
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const pageCount = pdfDoc.getPageCount();
  const fileSizeKb = pdfBytes.length / 1024;

  if (pageCount !== 1) {
    throw new Error(`Fallo de compilación de CV: el documento tiene ${pageCount} páginas (debe ser exactamente 1).`);
  }

  if (fileSizeKb > 500) {
    throw new Error(`Alerta de peso de CV: el archivo pesa ${fileSizeKb.toFixed(2)} KB (límite: 500 KB).`);
  }

  console.log(`CV generado con éxito: 1 página A4 (${fileSizeKb.toFixed(2)} KB) -> ${outputPath}`);
}

generateCvPdf().catch(err => {
  console.error(err);
  process.exit(1);
});
```

En la vista web `/cv`, la interfaz cuenta con una barra de control superior con utilidades rápidas: botón de descarga directa de `public/cv-andres-gonzalez.pdf`, disparador de impresión nativa `window.print()` y enlace de retorno al inicio. Esta barra está protegida con la regla CSS `@media print { .cv-control-bar { display: none !important; } }`.

# **3\. Plan de Producción de Activos Reales**

| Activo Técnico | Ubicación de Destino | Especificaciones Técnicas y Encuadre | Propósito y Validaciones |
| :---- | :---- | :---- | :---- |
| **Fotografía Profesional** | `src/assets/images/andres-portrait.webp` | Retrato neutro, luz natural difusa, fondo neutro piedra o estudio. Proporción fija 4:5 o 4:3, formato WebP, peso menor a 120 KB. | Conexión humana inmediata en el Hero. Sustituye la caja abstracta manteniendo el encuadre industrial. |
| **Captura: Netwatch** | `src/assets/images/projects/netwatch.webp` | Resolución 16:9 (1280x720 o 1920x1080), WebP, compresión 85%. Muestra del panel con métricas activas y tabla de hosts descubiertos. | Evidencia empírica de monitorización de redes en tiempo real. |
| **Captura: Halla** | `src/assets/images/projects/halla.webp` | Resolución 16:9 WebP. Captura del catálogo modular con tarjetas de artículos, filtros y selector de disponibilidad en vivo. | Muestra de arquitectura front-end con integración de base de datos. |
| **Captura: LogLens** | `src/assets/images/projects/loglens.webp` | Terminal con formato 16:9 WebP, tipografía monoespaciada nítida ejecutando filtrado de errores con código de colores Bash. | Muestra de desarrollo de utilidades CLI de soporte y automatización. |
| **Captura: Extensión Chrome** | `src/assets/images/projects/chrome-extension.webp` | Resolución 16:9 WebP mostrando el popup desplegado sobre el navegador junto a la insignia de Chrome Web Store. | Demostración de software empaquetado, auditado y publicado en producción. |
| **Imagen Open Graph (OG)** | `public/og-image.png` | 1200 x 630 píxeles, PNG optimizado (\< 180 KB). Fondo `#F2F1EC`, logotipo Agonzalez, tipografía `Space Grotesk`, acento `#FF4D00`. | Previsualización en LinkedIn, Twitter y plataformas de mensajería técnica. |
| **Vídeo Demo (Opcional v2.2)** | `public/videos/netwatch-demo.mp4` | Clip de 30 a 45 s, H.264 / AAC, 720p (\< 6 MB), subtítulos incrustados, etiqueta con atributos `preload="none"` y póster estático. | Recorrido audiovisual sin penalización de velocidad de carga inicial. |

# **4\. Roadmap de Ejecución Ordenado**

## **Hito 1: Implementación Técnica en Antigravity (Sesión de Desarrollo)**

1. Aplicar variables de tema en Tailwind v4 para esquema Light-First: fijar clase predeterminada y modificar el script inline del `<head>` para leer la clave `agonzalez-theme-v2`.  
2. Remover clases `line-clamp-*` en Hero y sección de Capacidades, ajustando espaciados internos.  
3. Actualizar el ancho del layout central a `max-w-6xl` y redefinir el H1 en `Space Grotesk` con escala tipográfica `clamp(2.5rem, 5vw, 4.25rem)`.  
4. Reemplazar la caja abstracta del Hero por el contenedor responsivo con ratio `aspect-[4/3]`.  
5. Integrar componentes interactivos en el Bento Grid: vista de tarjeta comunitaria en Halla y mock funcional del popup v1.1 en Extensión Chrome.  
6. Ajustar las coordenadas SVG del bus del Rack HomeLab y agrupar visualmente la paleta `Ctrl + K`.  
7. Conectar el formulario de contacto con fallback resiliente mediante `mailto:` preformateado.  
8. Crear la página estática `/cv` optimizada para hoja única A4 y validar la ejecución del script Playwright `pnpm run generate:cv`.

## **Hito 2: Incorporación de Activos Personales (\~30 a 45 min)**

1. Exportar la fotografía de Andrés a WebP optimizado (resolución máxima 1000px de ancho) y ubicarla en `src/assets/images/andres-portrait.webp`.  
2. Generar las cuatro capturas de pantalla de proyectos en 16:9 y guardarlas en `src/assets/images/projects/`.  
3. Compilar el entorno local (`pnpm run build`), ejecutar el script de generación del currículum con `pnpm run generate:cv` y comprobar que `public/cv-andres-gonzalez.pdf` se crea en 1 página exacta sin desbordamiento.

## **Hito 3: Control de Versiones y Limpieza**

1. Ejecutar `git status` para comprobar que no existan artefactos temporales ni dependencias no rastreadas.  
2. Confirmar que los tests unitarios y de accesibilidad pasen sin errores: `pnpm run test && pnpm run test:e2e`.  
3. Crear el commit formal: `git commit -m "feat: complete neo-hardware v2.1 polish and 1-page ATS CV generator"`.  
4. Sincronizar cambios: `git push origin main`.

## **Hito 4: Despliegue en Cloudflare Pages y Verificación Final**

1. Vincular el repositorio `andresgf95` al panel de Cloudflare Pages estableciendo los parámetros de despliegue: comando `pnpm run build`, directorio de salida `dist` y Node.js versión 20+.  
2. Configurar la URL definitiva en la variable `site` de `astro.config.mjs` para garantizar la correcta generación de etiquetas canónicas, `sitemap-index.xml` y metadatos sociales Open Graph.  
3. Activar el servicio de Cloudflare Web Analytics (modo sin cookies de rastreo).  
4. Configurar el archivo `public/_headers` para servir el PDF como recurso embebible y descargable con cabeceras de caché adecuadas (`Content-Disposition: inline; filename="cv-andres-gonzalez.pdf"`).

# **5\. Checklist Final de Calidad (Pre-Lanzamiento)**

Comprobaciones indispensables que deben verificarse en verde en el entorno de producción antes de la difusión del enlace:

- [ ] **Esquema de Tema Inicial:** La página abre en modo claro industrial en navegadores limpios, en modo incógnito y sin preferencia previa guardada.  
- [ ] **Integridad Textual:** Ninguna descripción de proyecto, habilidad ni tarjeta del Hero exhibe texto truncado con puntos suspensivos (`...`).  
- [ ] **Presencia Visual de Cabecera:** El nombre Andrés González se muestra a gran escala en `Space Grotesk` fluido y el contenedor mantiene el balance en 1200px.  
- [ ] **Retrato Personal:** La fotografía real carga en formato WebP con dimensiones estables, sin desplazamientos acumulativos de diseño (CLS \= 0).  
- [ ] **Micro-interacciones de Proyectos:** El Bento Grid responde a eventos de ratón y teclado; las mini-vistas de Halla y Extensión Chrome son operativas.  
- [ ] **Mapeo HomeLab y Comando:** Las líneas del esquema del rack coinciden con sus conectores y el buscador `Ctrl + K` lista comandos agrupados bajo cabeceras únicas.  
- [ ] **Resiliencia de Contacto:** El formulario envía los datos de manera transparente o abre el cliente de correo predeterminado con asunto y cuerpo formateados si la clave API no está presente.  
- [ ] **Certificación del CV en PDF:** El archivo descargable `/cv-andres-gonzalez.pdf` consta de exactamente 1 página A4 en cualquier visor estándar, mantiene texto seleccionable para lectores ATS y pesa menos de 500 KB.  
- [ ] **Validación de Metadatos Sociales:** El inspector de URLs de LinkedIn y Twitter genera la tarjeta previa con título, descripción e imagen representativa (`og-image.png`).  
- [ ] **Auditoría de Rendimiento Lighthouse:** Métricas en producción iguales o superiores a 96 en Rendimiento y 100 en Accesibilidad, Buenas Prácticas y SEO en entornos de escritorio y dispositivos móviles.

