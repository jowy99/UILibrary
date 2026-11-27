# F0-A · Boceto HTML de la dirección visual A «Precisión»

Toca SOLO: `docs/direcciones/a-precision.html` (archivo nuevo)
Lee como mucho: nada más que este encargo.
Todo texto visible de la página, en inglés, exactamente como se da aquí. Tu respuesta final, en español de España.

## Ya decidido (no lo cambies)

Un único archivo HTML autónomo. Tailwind v4 por CDN. Es un boceto de la página de un componente de una librería de UI.

### Cabecera del archivo (cópiala tal cual)

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Direction A · Precision</title>
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<style type="text/tailwindcss">
@custom-variant dark (&:where(.dark, .dark *));
@theme {
  --color-primary-50:  oklch(0.97 calc(0.02 * var(--c)) var(--h));
  --color-primary-100: oklch(0.93 calc(0.04 * var(--c)) var(--h));
  --color-primary-500: oklch(0.62 calc(0.19 * var(--c)) var(--h));
  --color-primary-600: oklch(0.55 calc(0.21 * var(--c)) var(--h));
  --color-primary-700: oklch(0.48 calc(0.19 * var(--c)) var(--h));
}
:root { --h: 277; --c: 1; }
</style>
</head>
```

### Estilo de esta dirección

- Fondo de página `bg-white dark:bg-zinc-950`; texto `text-zinc-900 dark:text-zinc-100`; texto secundario `text-zinc-600 dark:text-zinc-400`.
- Bordes `border-zinc-200 dark:border-zinc-800`. Radio `rounded-md` en paneles y botones.
- Tipografía del sistema (la de Tailwind por defecto). Títulos `font-semibold tracking-tight`.
- Sin sombras.

### Estructura (de arriba abajo)

1. **Cabecera** `<header>`: `sticky top-0 z-10 h-14 border-b bg-white/90 dark:bg-zinc-950/90 backdrop-blur`. Dentro, contenedor `mx-auto flex h-full max-w-[1440px] items-center gap-6 px-4 sm:px-6`:
   - Logo: un `<a href="#">` con un cuadrado `size-5 rounded bg-primary-600` y el texto `UILibrary` (`font-semibold`).
   - `<nav>` con tres enlaces `Components`, `Themes`, `Docs`, oculto por debajo de `md` (`hidden md:flex gap-5 text-sm`).
   - A la derecha (`ml-auto flex items-center gap-2`): texto `EN · ES` (`text-sm`), botón con `id="dark-toggle"` y `aria-label="Toggle dark mode"` que muestra `◐`, y enlace `GitHub` (`hidden sm:inline text-sm`).
2. **Menú móvil**: justo bajo la cabecera, `<details class="lg:hidden border-b px-4 py-3">` con `<summary>` `Components` y dentro la misma lista de la barra lateral.
3. **Cuerpo**: `mx-auto max-w-[1440px] lg:grid lg:grid-cols-[240px_1fr]`.
   - **Barra lateral** `<aside class="hidden lg:block sticky top-14 h-[calc(100dvh-3.5rem)] overflow-y-auto border-r px-4 py-6">`. Cuatro grupos; título del grupo en `text-xs font-medium uppercase tracking-wide text-zinc-500`, enlaces en `text-sm`, con `mt-6` entre grupos:
     - Basics: Button, Badge, Input, Card
     - Forms: Select, Checkbox, Switch, Textarea, Form examples
     - Navigation: Navbar, Tabs, Breadcrumb
     - Feedback: Alert, Modal, Toast, Tooltip
     - «Button» es el activo: `aria-current="page"` y `font-medium text-primary-600`.
   - **Principal** `<main class="min-w-0 px-4 py-8 sm:px-8">` con contenido en `max-w-4xl`:
     1. Migas `<nav aria-label="Breadcrumb">`: `Components / Basics / Button` (`text-sm text-zinc-500`).
     2. `<h1>` `Button` (`mt-2 text-3xl sm:text-4xl`).
     3. Párrafo: `Triggers an action. Three styles, any color, ready for React, Vue and HTML.` (`mt-3 max-w-2xl text-zinc-600`).
     4. **Controles** (`mt-8 flex flex-wrap items-center gap-x-8 gap-y-4`):
        - Grupo «Style»: etiqueta `Style` (`text-sm font-medium`) y control segmentado de 3 botones `Minimal`, `Glass`, `Soft` dentro de un contenedor con borde `inline-flex rounded-md border p-0.5`; cada botón `px-3 py-1.5 text-sm rounded`; el activo es `Minimal` con `aria-pressed="true"` y `bg-zinc-100 dark:bg-zinc-800`; los demás `aria-pressed="false"`. Llevan el atributo `data-style="minimal"`, `data-style="glass"`, `data-style="soft"`.
        - Grupo «Color»: etiqueta `Color` y 8 botones redondos `size-7 rounded-full ring-1 ring-black/10` con estos `aria-label`, `data-h` y `data-c` (y como fondo en línea `style="background: oklch(0.55 calc(0.21 * C) H)"` con sus valores):
          Indigo 277 1 · Blue 255 1 · Emerald 160 1 · Rose 15 1 · Amber 70 1 · Violet 295 1 · Slate 255 0.15 · Orange 45 1.
          El activo (Indigo) lleva `aria-pressed="true"` y `ring-2 ring-offset-2 ring-zinc-900 dark:ring-zinc-100`. Después, un `<label>` con texto `Custom` y un `<input type="color" id="custom-color" value="#4f46e5">`.
     5. **Vista previa** (`mt-6 rounded-md border`): zona `flex min-h-60 flex-wrap items-center justify-center gap-3 p-8` con 4 botones:
        - `Get started`: `rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600`
        - `Secondary`: `rounded-md border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900`
        - `Ghost`: `rounded-md px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 dark:hover:bg-zinc-900`
        - `Disabled`: igual que «Get started» con el atributo `disabled` y `disabled:opacity-50 disabled:cursor-not-allowed`.
     6. **Código** (`mt-6 overflow-hidden rounded-md border border-zinc-800 bg-zinc-950 text-zinc-100`, igual en claro y oscuro):
        - Barra superior `flex items-center border-b border-zinc-800 px-2`: `<div role="tablist" aria-label="Framework">` con 3 botones `role="tab"` `React` (`aria-selected="true"`, `border-b-2 border-primary-500`), `Vue`, `HTML` (`aria-selected="false"`), cada uno `px-3 py-2.5 text-sm`; a la derecha (`ml-auto`) botón `Copy` (`rounded px-2.5 py-1 text-xs ring-1 ring-zinc-700 hover:bg-zinc-800`).
        - `<pre class="overflow-x-auto p-4 text-sm leading-relaxed"><code>` con exactamente este texto (escapa `<` y `>` como `&lt;` y `&gt;`):
          ```
          export function Button({ variant = "primary", ...props }) {
            return (
              <button
                className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700"
                {...props}
              />
            );
          }
          ```
     7. **Props**: `<h2>` `Props` (`mt-10 text-xl`) y una tabla dentro de `<div class="mt-4 overflow-x-auto rounded-md border">`, tabla `w-full text-left text-sm`, cabecera `Prop | Type | Default` con fondo `bg-zinc-50 dark:bg-zinc-900`, celdas `px-4 py-2.5 border-t`, tipos en `font-mono text-xs`:
        - `variant` | `"primary" | "secondary" | "ghost"` | `"primary"`
        - `size` | `"sm" | "md" | "lg"` | `"md"`
        - `disabled` | `boolean` | `false`
4. **Pie** `<footer class="border-t px-4 py-6 text-center text-sm text-zinc-500">`: `MIT License · Built with Astro and Tailwind`.

### Script (cópialo tal cual antes de `</body>`)

```html
<script>
const root = document.documentElement;
document.getElementById('dark-toggle').addEventListener('click', () => root.classList.toggle('dark'));
const swatches = document.querySelectorAll('[data-h]');
function setActive(btn) {
  swatches.forEach(s => {
    const on = s === btn;
    s.setAttribute('aria-pressed', on);
    s.classList.toggle('ring-2', on); s.classList.toggle('ring-offset-2', on);
  });
}
swatches.forEach(btn => btn.addEventListener('click', () => {
  root.style.setProperty('--h', btn.dataset.h);
  root.style.setProperty('--c', btn.dataset.c);
  setActive(btn);
}));
document.getElementById('custom-color').addEventListener('input', e => {
  const n = parseInt(e.target.value.slice(1), 16);
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  root.style.setProperty('--h', Math.round(h * 60 + 360) % 360 + 25);
  root.style.setProperty('--c', d < 0.1 ? 0.15 : 1);
  setActive(null);
});
document.querySelectorAll('[data-style]').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('[data-style]').forEach(b => {
    const on = b === btn;
    b.setAttribute('aria-pressed', on);
    b.classList.toggle('bg-zinc-100', on); b.classList.toggle('dark:bg-zinc-800', on);
  });
}));
</script>
```

## Haz

1. Crea `docs/direcciones/a-precision.html` con la cabecera, la estructura y el script exactos de arriba.
2. Pon `class="border-zinc-200 dark:border-zinc-800"` en todo elemento con `border`, `border-b`, `border-r` o `border-t` que no tenga ya color de borde indicado.

## No hagas

Commits, dependencias nuevas, otros archivos, subagentes, mejoras no pedidas, textos distintos, ejecutar órdenes o crear guiones.

## Se comprobará

Que el archivo exista y contenga `data-style="glass"`, `aria-label="Rose"`, `role="tablist"`, `Form examples`, `MIT License` y `id="custom-color"`; y lo miraré en el navegador a 320, 390, 1280 y 1920 px en claro y oscuro (lo hace quien encarga; tú no tienes consola).

## Si algo no encaja

Para y escribe qué has encontrado. No improvises.
