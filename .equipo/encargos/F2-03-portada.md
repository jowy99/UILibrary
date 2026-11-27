# F2-03 · Nueva portada con accesos rápidos y animaciones

Toca SOLO: `src/pages/index.astro` (reescribir entero), `src/scripts/reveal.ts` (nuevo), `src/styles/global.css`
Lee como mucho: `src/pages/index.astro` actual, `src/lib/registry.ts` (líneas 1-45) y el final de `src/styles/global.css`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)
La portada ya no es la cuadrícula de todo (eso vive ahora en `/components`). Es una página de entrada con accesos directos.

### 1 · `src/pages/index.astro`
Frontmatter:
```ts
import Base from '../layouts/Base.astro';
import { byCategory, components } from '../lib/registry';
import { STYLES } from '../lib/styles';
const bySlug = Object.fromEntries(components.map((c) => [c.slug, c]));
const show = (slug: string, i = 0) => bySlug[slug]?.variants[i];
const blurbs: Record<string, string> = {
  basics: 'Buttons, badges, inputs and cards.',
  forms: 'Selects, checkboxes, switches and full forms.',
  navigation: 'Navbars, tabs and breadcrumbs.',
  feedback: 'Alerts, modals, toasts and tooltips.',
};
const sorted = [...components].sort((a, b) => a.name.localeCompare(b.name));
```
Una función de ayuda para pintar una variante en los 3 estilos (úsala donde ponga VIVO(slug, índice)):
```astro
{STYLES.map((s) => <div data-pane={s}><Fragment set:html={show(SLUG, ÍNDICE)?.preview[s]} /></div>)}
```

Cuerpo dentro de `<Base title="UILibrary · Copy. Paste. Ship.">`, 4 secciones:

**A · Portada** `<section class="grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">`
- Columna 1 (`<div>`):
  - `<p class="reveal inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--muted)]" style="--i:0"><span class="dot-pulse"></span> {components.length} components · 3 styles · React, Vue &amp; HTML</p>`
  - `<h1 class="reveal shimmer mt-6 text-5xl font-semibold tracking-tight text-balance sm:text-6xl" style="--i:1">Copy. Paste. Ship.</h1>`
  - `<p class="reveal mt-5 max-w-lg text-lg text-[var(--muted)] text-pretty" style="--i:2">Accessible components for React, Vue and plain HTML. Pick a style and a color, then copy code that already matches.</p>`
  - `<div class="reveal mt-8 flex flex-wrap gap-3" style="--i:3">` con `<a href="/components" class="ui-btn">Browse components <span aria-hidden="true">→</span></a>` y `<a href="#categories" class="ui-btn ui-btn-outline">Quick access</a>`.
- Columna 2: `<div class="showcase relative hidden min-h-[26rem] sm:block" aria-hidden="true" inert>` con 3 `<div>`:
  - `<div class="float absolute left-0 top-0 w-72" style="--d:0s">` VIVO('login-form', 0) `</div>`
  - `<div class="float absolute right-0 top-10" style="--d:-2s">` VIVO('toast', 0) `</div>`
  - `<div class="float absolute bottom-0 right-8" style="--d:-4s">` VIVO('tabs', 0) `</div>`

**B · Accesos rápidos** `<section id="categories" class="scroll-mt-24 py-10">`
- `<h2 class="reveal text-2xl font-semibold tracking-tight">Quick access</h2>` y `<p class="reveal mt-2 text-[var(--muted)]">Jump straight to a group or a component.</p>`
- `<div class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">` con un bloque por cada `g` de `byCategory` que tenga elementos (usa `i` del map):
```astro
<div class="tile reveal card p-5" style={`--i:${i}`}>
  <div class="flex items-baseline justify-between">
    <h3 class="text-lg font-semibold">{g.title}</h3>
    <span class="text-sm text-[var(--muted)]">{g.items.length}</span>
  </div>
  <p class="mt-1 text-sm text-[var(--muted)]">{blurbs[g.id]}</p>
  <div class="mt-4 flex flex-wrap gap-1.5">
    {g.items.map((c) => <a href={`/components/${c.slug}`} class="chip">{c.name}</a>)}
  </div>
  <a href={`/components?cat=${g.id}`} class="mt-5 inline-flex text-sm font-medium text-primary-600 hover:underline dark:text-primary-400">Browse {g.title} →</a>
</div>
```

**C · Todos** `<section class="py-10">`
- `<h2 class="reveal text-2xl font-semibold tracking-tight">All components</h2>`
- `<div class="reveal mt-5 flex flex-wrap gap-2">` con, por cada `c` de `sorted`: `<a href={`/components/${c.slug}`} class="chip chip-lg"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" set:html={c.icon} />{c.name}<span class="text-[var(--muted)]">{c.variants.length}</span></a>`

**D · Ventajas** `<section class="grid gap-4 py-10 sm:grid-cols-3">` con 3 bloques `<div class="reveal card p-5" style="--i:N">` (N = 0, 1, 2), cada uno `<h3 class="font-semibold">TÍTULO</h3><p class="mt-1 text-sm text-[var(--muted)]">TEXTO</p>`:
- Any framework · Copy as React, Vue or HTML. Same markup, same classes.
- Three styles · Minimal, Glass and Soft. Switch and the whole library follows.
- Your colors · Pick any color, save your favourites. The code uses it.

Al final del archivo:
```astro
<script>
  import '../scripts/reveal';
</script>
```

### 2 · `src/scripts/reveal.ts`
```ts
/* Aparición al entrar en pantalla (respeta «reducir movimiento» vía CSS) */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
```

### 3 · `src/styles/global.css`
Al final, añade:
```css
/* Portada: animaciones */
.reveal { opacity: 0; translate: 0 14px; transition: opacity .6s cubic-bezier(.2,.8,.2,1), translate .6s cubic-bezier(.2,.8,.2,1); transition-delay: calc(var(--i, 0) * 70ms); }
.reveal.in { opacity: 1; translate: 0 0; }
.shimmer { background: linear-gradient(100deg, var(--fg) 30%, var(--color-primary-500) 50%, var(--fg) 70%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shimmer 6s ease-in-out infinite; }
@keyframes shimmer { 0%, 100% { background-position: 100% 0; } 50% { background-position: 0 0; } }
.float { animation: float 7s ease-in-out infinite; animation-delay: var(--d, 0s); }
@keyframes float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -10px; } }
.tile { display: block; height: auto; cursor: default; }
.chip { display: inline-flex; align-items: center; gap: .4rem; padding: .25rem .65rem; border-radius: 999px; font-size: .8125rem; border: 1px solid var(--line-strong); background: var(--surface); color: var(--fg); transition: border-color .2s, background-color .2s, translate .2s; }
.chip:hover { border-color: var(--color-primary-500); translate: 0 -1px; }
.chip-lg { padding: .45rem .85rem; font-size: .875rem; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; translate: none; } }
```

## No hagas
Tocar otros archivos (ni `site.css`, ni otras páginas), commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores y la portada en el navegador a 390, 1280 y 1920 px (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
