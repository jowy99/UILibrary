# F0-G · Copiar el menú lateral nuevo a la página de Button

Toca SOLO: `docs/direcciones/d-button.html`
Lee como mucho: `docs/direcciones/d-galeria.html` líneas 247-268 (CSS), 319-366 (marcado) y 858-873 (script); y `docs/direcciones/d-button.html` líneas 285-295, 338-364 y 765-775.
Tu respuesta final, en español de España.

## Ya decidido (no lo cambies)

1. **CSS.** En `d-button.html`, borra las 3 reglas `.sidenav h3 {`, `.sidenav h3:first-child {` y `.sidenav .toc-link {` (líneas 288-290) y pon en su lugar las líneas 247-268 de `d-galeria.html`, idénticas.
2. **Marcado.** En `d-button.html`, sustituye todo el bloque `<nav class="sidenav" …> … </nav>` (líneas 341-362) por una copia del de `d-galeria.html` (líneas 319-366), con SOLO estos cambios en los `href` de los 16 enlaces `toc-link side-link`:
   - Button: `href="d-button.html"` y además `aria-current="true"` (pon el atributo justo después del `href`).
   - Los otros 15: anteponer `d-galeria.html` al `href` actual. Ejemplo: `href="#c-badge"` → `href="d-galeria.html#c-badge"`.
   - Los 3 de «Getting started» se quedan con `href="#"`.
3. **Script.** Copia las líneas 858-873 de `d-galeria.html` (el bloque `/* Menú lateral: plegar grupos y filtrar */` completo) justo antes de la última línea `</script>` de `d-button.html`.

## No hagas

Cambiar `d-galeria.html` ni nada más de `d-button.html`. Commits, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

5 `class="side-group"`, 16 `toc-link side-link`, 15 `href="d-galeria.html#c-`, 1 `aria-current="true"` en el menú lateral, 0 `.sidenav h3`, y prueba en navegador (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
