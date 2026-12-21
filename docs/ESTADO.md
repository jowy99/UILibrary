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

## Medido (pantallas.mjs, 77 rutas, 2 motores, 320/1280/1512, claro/oscuro)
- Antes: 4640 fallos. Ahora: 260 en 71 grupos (I-01 en botones w-full «Start», swatches a 320, tarjetas contenedor, etiquetas de gráfico «DEC», select; R-01 «projects»/«home» en breadcrumbs).
- Excepciones aceptadas en `.equipo/pantallas.excepciones.json` (avatares circulares, «on this page»).

## Pendiente
- Decidir qué hacer con el I-01 restante (algunos son lecturas de contenedores, otros reales: «Contact sales» 11<12, «Start free trial» 10<12).
- CLS portada 0.075.
- deploy.yml: contrato de `deploy-web` (¿publica el workspace o `dist/`?) y runner/DNS son del usuario.
- Sin push (rama local).
