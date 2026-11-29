# F2-04 · Páginas Getting started (Introduction, Installation, Theming)

Toca SOLO: `src/pages/docs/[page].astro` (nuevo), `src/components/Sidebar.astro`, `src/scripts/theming.ts` (nuevo)
Lee como mucho: `src/pages/components/[slug].astro` (líneas 1-40, para el formato de cabecera), `src/components/Sidebar.astro` y `src/styles/global.css` (las líneas `@theme`).
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/components/Sidebar.astro`
En el array `start`, añade a cada elemento una propiedad `href`: Introduction → `/docs/introduction`, Installation → `/docs/installation`, Theming → `/docs/theming`. En el `<a href="#" class="side-link">` de ese bloque usa `href={l.href}` y añade `aria-current={active === l.href ? 'true' : undefined}`.

## 2 · `src/pages/docs/[page].astro`
`getStaticPaths` devuelve 3 páginas: `introduction`, `installation`, `theming`. Usa `Base` con `active={'/docs/' + page}` y `title={TÍTULO + ' · UILibrary'}`. Cabecera igual que en la página de componente: migas `Docs / TÍTULO`, `<h1>` y párrafo. Cuerpo dentro de `<div class="prose-ui mt-10 max-w-3xl space-y-6">`. Bloques de código: `<pre class="code overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4"><code>…</code></pre>` con botón `<button class="ui-btn ui-btn-sm" data-copy-from="ID-DEL-CODE">Copy</button>` encima, alineado a la derecha.

**introduction** · TÍTULO `Introduction` · párrafo `What UILibrary is and how to use it.` · cuerpo, 3 párrafos:
- `UILibrary is a collection of components you copy into your own project. There is nothing to install from npm: the code is yours to change.`
- `Every component comes in three styles (Minimal, Glass and Soft) and works with any color. Pick them in the bar at the bottom; the previews and the code follow.`
- `Copy as React, Vue or plain HTML. All versions use the same Tailwind CSS classes.`
y un enlace `<a href="/docs/installation" class="ui-btn">Next: Installation →</a>`.

**installation** · TÍTULO `Installation` · párrafo `Set up Tailwind CSS once, then copy any component.` · cuerpo:
- `<h2 class="text-xl font-semibold">1. Install Tailwind CSS v4</h2>` + código (id `c-install`): `npm install tailwindcss @tailwindcss/vite`
- `<h2 …>2. Add the theme</h2>` + `<p>` `Paste the color theme into your main CSS file. Get yours, with your color, on the <a href="/docs/theming" class="text-primary-600 underline dark:text-primary-400">Theming</a> page.</p>`
- `<h2 …>3. Copy a component</h2>` + `<p>` `Open any component, choose React, Vue or HTML in “Copy as” and press Copy.</p>`

**theming** · TÍTULO `Theming` · párrafo `Your color as a Tailwind theme. It updates when you change the color in the bar.` · cuerpo:
- `<p>` `Paste this into your main CSS file, after @import "tailwindcss". Components use primary-50 … primary-950.</p>`
- código con id `c-theme` y `data-theme-snippet` (vacío; lo rellena el script).
- `<p class="text-sm text-[var(--muted)]">` `Dark mode uses the class strategy: add the dark class to <html>.</p>`
Al final del archivo, solo en la página theming: `<script> import '../../scripts/theming'; </script>` (usa `{page === 'theming' && <script …/>}` no vale en Astro: pon el `<script>` siempre; el script no hace nada si no encuentra `[data-theme-snippet]`). También un `<script>` en todas para los botones `data-copy-from`: al pulsar, copia el `textContent` del elemento con ese id usando `copy` de `../../scripts/site` con la etiqueta `snippet`.

## 3 · `src/scripts/theming.ts`
```ts
const out = document.querySelector<HTMLElement>('[data-theme-snippet]');
const steps: [string, number, number][] = [
  ['50', 0.97, 0.02], ['100', 0.93, 0.04], ['200', 0.88, 0.08], ['300', 0.80, 0.12], ['400', 0.70, 0.16],
  ['500', 0.62, 0.19], ['600', 0.55, 0.21], ['700', 0.48, 0.19], ['800', 0.40, 0.15], ['900', 0.33, 0.12], ['950', 0.25, 0.09],
];
function render() {
  if (!out) return;
  const r = document.documentElement.style;
  const h = r.getPropertyValue('--h').trim() || '277', c = Number(r.getPropertyValue('--c').trim() || '1');
  const lines = steps.map(([k, l, ch]) => `  --color-primary-${k}: oklch(${l} ${(ch * c).toFixed(3)} ${h});`);
  out.textContent = `@custom-variant dark (&:where(.dark, .dark *));\n\n@theme {\n${lines.join('\n')}\n}`;
}
render();
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
```

## No hagas
Otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores; las 3 páginas en el navegador; en Theming, cambiar de color cambia el bloque (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
