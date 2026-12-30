# Reglas de Proyectos, Demos Vivas y Gobernanza (v2.2)

## 1. Honestidad documental y visibilidad de código

- Todo proyecto en `src/content/projects/*.md` debe declarar explícitamente `visibility: 'public' | 'private'` y `deploymentStatus: 'live' | 'local' | 'wip'`.
- PROHIBIDO renderizar enlaces a GitHub si `visibility === 'private'` (mostrar badge "Código privado · Demo pública" o "Python · Entorno local").
- PROHIBIDO listar como destacados en portada o en `/cv` proyectos con `deploymentStatus: 'wip'` o sin artefacto verificable.

## 2. Presupuesto de rendimiento y demos en portada (`/`)

- PROHIBIDO montar etiquetas `<iframe>` durante la carga inicial de `/`.
- Las micro-herramientas interactivas en portada (`SystemdCraft`, `LogLens`, `Netwatch`) deben implementarse en TypeScript nativo sin dependencias externas, sumando `<= 4 KB` gzip adicionales al bundle total.
- Todas las capturas de proyectos deben vivir en `src/assets/images/projects/*.webp` (`<= 140 KB` cada una, proporción consistente `16:10` o `16:9`, `CLS = 0`).

## 3. Seguridad y viabilidad de embebidos (`Click-to-Mount`)

- Los `<iframe>` solo están permitidos en `/proyectos/[slug]` cuando `embeddable: true` y SOLO se montan en el DOM tras clic explícito del usuario ("Probar app en vivo aquí").
- Antes de activar `embeddable: true`, verificar mediante `curl -sI <liveUrl>` que el host destino no envía `X-Frame-Options: DENY/SAMEORIGIN` ni `frame-ancestors 'none'`. Si lo bloquea, fijar `embeddable: false` y dejar únicamente el botón externo "Abrir aplicación en vivo ↗".
- Todo `<iframe>` montado debe incluir `sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"`, `loading="lazy"`, `referrerpolicy="no-referrer"`, `title` descriptivo y botón de escape "Abrir en nueva pestaña ↗".
- En `public/_headers`, la directiva `frame-src` de la CSP debe enumerar únicamente los orígenes permitidos exactos (nunca `*`).

## 4. Accesibilidad y coherencia Neo-Hardware

- Cada widget nativo debe respetar los tokens de tema claro (`#F2F1EC`) y oscuro (`#141416`), ser 100% operable por teclado (`Tab`, `Enter`, `Space`) y usar ARIA válido (`aria-pressed`, `role="switch"`, `aria-live="polite"`).
- Todas las rutas nuevas `/proyectos/[slug]` deben superar Axe WCAG 2.1 AA en ambos temas.

## 5. Sincronización obligatoria con `/cv` y PDF

- Cualquier alta, baja o cambio de orden en proyectos destacados debe reflejarse en `src/pages/cv.astro`.
- Tras modificar `/cv`, ejecutar `pnpm run build && pnpm run generate:cv` y confirmar que `public/cv-andres-gonzalez.pdf` mantiene exactamente **1 página A4** (`< 500 KB`) y contiene la URL definitiva `andresgf.dev`.
