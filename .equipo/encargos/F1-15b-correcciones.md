# F1-15b · Correcciones de Navbar y Toast

Toca SOLO: `registry/navbar.html`, `registry/toast.html`
Tu respuesta final, en español de España.

## Está mal y cómo se arregla

1. **Navbar «simple» y «search» llevan bloques que no se pidieron.** Causa: el encargo decía «SIN bloques». Arreglo: en esas dos variantes deja SOLO el contenido de `<preview>` (sin las líneas `<preview>`, `</preview>` ni los bloques `<react>`, `<vue>`, `<html>`). El marcado queda directamente entre `<variant …>` y `</variant>`.
2. **Marcas de tamaño equivocadas.** Arreglo, las líneas de apertura deben quedar exactamente así:
   - `<variant id="simple" name="Simple" group="desktop" full>`
   - `<variant id="search" name="With search" group="desktop" full>`
   - `<variant id="mobile" name="Mobile menu" group="responsive" full tall>`
   - en `toast.html`: `success`, `error` y `action` terminan en ` full>` en vez de ` wide>` (trigger se queda igual).
3. **`data-demo` en el código que se copia.** Causa: `data-demo` es solo para la vista previa de la web. Arreglo, en la variante «mobile» de `navbar.html`:
   - en `<react>`, `<vue>` y `<html>`: borra el atributo ` data-demo="menu"` del `<div>` exterior (déjalo en `<preview>`).
   - en el `<script>` de `<html>`: sustituye todo el bloque `document.querySelectorAll("[data-demo='menu']").forEach((root) => { … });` por:
     ```js
       const button = document.getElementById("menu-button");
       const menu = document.getElementById("mobile-menu");
       button.addEventListener("click", () => {
         const open = button.getAttribute("aria-expanded") !== "true";
         button.setAttribute("aria-expanded", String(open));
         menu.hidden = !open;
       });
     ```

## No hagas
Otros cambios, otros archivos, commits, ejecutar órdenes.

## Se comprobará
`grep -c data-demo registry/navbar.html` = 1, las 6 líneas de apertura como arriba, `pnpm build` y el navegador.
