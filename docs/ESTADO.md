# Estado — UILibrary (rama prueba-orquestador)

Actualizado: 21-12-2026

## Hecho
- Portada nueva, dock, packageManager pnpm fijado.
- Accesibilidad según axe: foco en bloques de código, landmarks, Skeleton, avatar, contraste del menú. Queda solo `landmark-unique` (moderate) en demos Breadcrumb/Navbar/Pagination con aria-label repetido entre variantes (inherente al copiar/pegar).
- Lighthouse móvil: /components/button/ 100/100/100/100; / 100/100/100 (CLS 0.075 sin tocar; rendimiento LCP/TBT sin medir).
- Contraste de demos (avatares, estrellas, chips, «…», step-n, enlaces de doc) un tono más oscuro.
- Menú móvil <1024 px: botón en cabecera abre el panel con buscador, filtro y Primeros pasos.
- Espaciado: badges py-1, campo px-3.5, pestañas de código, swatches, selector de categoría.
- Repo premium local (.github con ci, release, codeql, deploy, plantillas; rama dev). CI y deploy ahora usan `pnpm check`.

## Medido (21-12-2026)
- pantallas.mjs (77 rutas, Chromium y WebKit, 320/1280/1512, claro y oscuro): sin fallos de carga, CSS, A-01, I-01 ni R-01 (con excepciones justificadas en `.equipo/pantallas.excepciones.json`: avatares circulares, miniaturas del catálogo, escala de color, índice lateral ≥1280, navbar colapsada a 320).
- axe: solo `landmark-unique` (moderate) en demos Breadcrumb/Navbar/Pagination (aceptado).
- CLS portada a 390 px: 0.004 (medido con PerformanceObserver). LCP/TBT sin medir.
- check 0 errores, test 38/38, build 78 páginas.

## Cambios visibles recientes
- Pricing: rejilla adaptable (auto-fit 11rem) en vez de 3 columnas fijas.
- Bloque de fecha de Card: py-3. Dock: entra sin fundido (solo desplazamiento).

## Pendiente (del usuario)
- Contrato de `deploy-web` (¿workspace o `dist/`?), runner y DNS.
- Sin push (rama local).
