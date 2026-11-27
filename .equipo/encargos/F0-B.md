# F0-B · Boceto HTML de la dirección visual B «Lienzo»

Toca SOLO: `docs/direcciones/b-lienzo.html` (archivo nuevo)
Lee como mucho: `docs/direcciones/a-precision.html` (es el patrón)
Tu respuesta final, en español de España.

## Ya decidido (no lo cambies)

Copia `a-precision.html` entero: misma estructura, mismos textos, mismo script, mismos atributos (`data-*`, `aria-*`, `role`). Cambia SOLO lo que se lista aquí. Esta dirección es oscura por defecto, con la zona de vista previa como protagonista.

1. `<title>`: `Direction B · Canvas`.
2. `<html lang="en" class="dark">`.
3. En el `<style>`, sustituye `:root { --h: 277; --c: 1; }` por `:root { --h: 295; --c: 1; }` y añade debajo:
   ```css
   .dots { background-image: radial-gradient(circle, rgb(0 0 0 / 0.12) 1px, transparent 1px); background-size: 18px 18px; }
   .dark .dots { background-image: radial-gradient(circle, rgb(255 255 255 / 0.10) 1px, transparent 1px); }
   ```
4. Colores, en todo el archivo:
   - Fondo de página: `bg-white dark:bg-[#0a0a0f]` (en `<body>`). Cabecera: `bg-white/70 dark:bg-[#0a0a0f]/70`.
   - Todos los bordes `border-zinc-200 dark:border-zinc-800` → `border-black/10 dark:border-white/10`.
   - Panel de código: `border-white/10 bg-[#111118]` (sus separadores internos `border-white/10`).
5. Radios: `rounded-md` → `rounded-xl` en paneles (vista previa, código, tabla de props, control segmentado). Botones de la vista previa y del control segmentado: `rounded-lg`.
6. **Vista previa**: el contenedor pasa a `relative mt-6 overflow-hidden rounded-xl border` y dentro, antes de los botones, añade:
   `<div aria-hidden="true" class="pointer-events-none absolute left-1/2 top-1/2 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/25 blur-3xl"></div>`
   La zona de botones lleva además `dots relative`.
7. Swatch activo por defecto: **Violet** (no Indigo), con `aria-pressed="true"` y los anillos; Indigo pasa a `aria-pressed="false"` sin anillos. `<input type="color">` con `value="#7c3aed"`.
8. Barra lateral: el enlace activo además `rounded-lg bg-primary-500/10 px-2 py-1 -mx-2`.

## No hagas

Commits, dependencias nuevas, otros archivos, subagentes, mejoras no pedidas, textos distintos, ejecutar órdenes o crear guiones.

## Se comprobará

Que exista y contenga `class="dark"`, `blur-3xl`, `.dots`, `aria-label="Rose"`, `Form examples`, `id="custom-color"`; y lo miraré en el navegador (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado. No improvises.
