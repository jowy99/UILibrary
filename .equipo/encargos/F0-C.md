# F0-C · Boceto HTML de la dirección visual C «Estudio»

Toca SOLO: `docs/direcciones/c-estudio.html` (archivo nuevo)
Lee como mucho: `docs/direcciones/a-precision.html` (es el patrón)
Tu respuesta final, en español de España.

## Ya decidido (no lo cambies)

Copia `a-precision.html` entero: misma estructura, mismos textos, mismo script, mismos atributos (`data-*`, `aria-*`, `role`). Cambia SOLO lo que se lista aquí. Esta dirección es cálida y editorial, con más aire.

1. `<title>`: `Direction C · Studio`.
2. En el `<style>`, sustituye `:root { --h: 277; --c: 1; }` por `:root { --h: 160; --c: 1; }` y añade dentro de `@theme`:
   `--font-serif: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;`
3. Colores, en todo el archivo:
   - Fondo de página: `bg-[#faf8f5] dark:bg-[#171412]` (en `<body>`). Cabecera: `bg-[#faf8f5]/90 dark:bg-[#171412]/90`.
   - `zinc` → `stone` en todas las clases (texto, bordes, fondos, anillos), salvo el panel de código.
   - Panel de código: `border-stone-800 bg-[#1f1b18]` (separadores internos `border-stone-800`).
4. Títulos: `<h1>` pasa a `font-serif font-normal text-4xl sm:text-5xl tracking-tight`; `<h2>` a `font-serif font-normal text-2xl`. El texto `UILibrary` del logo, `font-serif text-lg`.
5. Radios: `rounded-md` → `rounded-2xl` en paneles (vista previa, código, tabla de props, control segmentado); botones de la vista previa: `rounded-full`; botones del control segmentado: `rounded-xl`.
6. Paneles de vista previa y tabla de props: añade `bg-white dark:bg-stone-900 shadow-sm`.
7. Más aire: `<main>` con `py-12`; los `mt-8`/`mt-6` del contenido principal pasan a `mt-10`/`mt-8`; la zona de botones de la vista previa a `p-12`.
8. Swatch activo por defecto: **Emerald**, con `aria-pressed="true"` y los anillos; Indigo pasa a `aria-pressed="false"` sin anillos. `<input type="color">` con `value="#059669"`.

## No hagas

Commits, dependencias nuevas, otros archivos, subagentes, mejoras no pedidas, textos distintos, ejecutar órdenes o crear guiones.

## Se comprobará

Que exista y contenga `font-serif`, `#faf8f5`, `rounded-full`, `aria-label="Rose"`, `Form examples`, `id="custom-color"`, y que no quede `zinc` fuera del panel de código; y lo miraré en el navegador (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado. No improvises.
