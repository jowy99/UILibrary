# F2-02 · Catálogo de componentes con búsqueda y filtros

Toca SOLO: `src/pages/components/index.astro` (nuevo), `src/scripts/catalog.ts` (nuevo), `src/styles/global.css`
Lee como mucho: `src/pages/index.astro` (es la galería actual: copia su forma de pintar tarjetas), `src/lib/registry.ts` (líneas 1-40) y `src/styles/global.css`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)

Ruta `/components`. Todas las tarjetas a la vista; la persona filtra sin recargar y la URL guarda los filtros (`?q=…&cat=…&type=…&sort=…`) para poder compartirla.

### 1 · `src/pages/components/index.astro`
Usa `Base` con `title="Components · UILibrary"`. Importa `components`, `CATEGORIES` de `../../lib/registry` y `STYLES` de `../../lib/styles`. Estructura:

```astro
<div class="py-10">
  <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Components</h1>
  <p class="mt-3 max-w-2xl text-lg text-[var(--muted)]">Every component, live. Search, filter and open any of them for its code.</p>

  <div class="catalog-bar sticky top-[6.25rem] z-20 -mx-4 mt-8 flex flex-wrap items-center gap-3 bg-[color-mix(in_oklch,var(--bg)_85%,transparent)] px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
    <label class="relative min-w-0 flex-1 sm:max-w-xs">
      <span class="sr-only">Search components</span>
      <svg class="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>
      <input id="cat-q" type="search" placeholder="Search by name or use…" autocomplete="off" class="h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] pl-9 pr-3 text-sm outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/20" />
    </label>
    <nav class="seg" id="cat-filter" aria-label="Category">
      <span class="seg-ind" aria-hidden="true"></span>
      <button aria-pressed="true" data-v="all">All</button>
      {CATEGORIES.map((c) => <button aria-pressed="false" data-v={c.id}>{c.title}</button>)}
    </nav>
    <nav class="seg" id="type-filter" aria-label="Type">
      <span class="seg-ind" aria-hidden="true"></span>
      <button aria-pressed="true" data-v="all">Any</button>
      <button aria-pressed="false" data-v="static">Static</button>
      <button aria-pressed="false" data-v="interactive">Interactive</button>
    </nav>
    <label class="ml-auto flex items-center gap-2 text-sm text-[var(--muted)]">
      Sort
      <select id="cat-sort" class="h-9 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] px-2 text-sm text-[var(--fg)]">
        <option value="category">Category</option>
        <option value="az">A–Z</option>
        <option value="variants">Most variants</option>
      </select>
    </label>
  </div>

  <p class="mt-4 text-sm text-[var(--muted)]" id="cat-count" aria-live="polite"></p>

  <div class="gallery mt-4" id="cat-grid">
    TARJETAS
  </div>

  <div id="cat-empty" class="mt-16 text-center" hidden>
    <p class="text-lg font-medium">No components match.</p>
    <button id="cat-clear" class="mt-4 inline-flex h-9 items-center rounded-full border border-[var(--line-strong)] px-4 text-sm">Clear filters</button>
  </div>
</div>
```
TARJETAS: una por componente, en el orden de `components`, igual que en `src/pages/index.astro` (un `<a class="card" …>` con `card-stage` que tiene un `<div data-pane={s}>` por estilo con `c.variants[0].preview[s]` y `inert`, y `card-meta`). Añade al `<a>` estos atributos: `data-name={c.name}`, `data-cat={c.category}`, `data-type={c.interactive ? 'interactive' : 'static'}`, `data-variants={c.variants.length}`, `data-text={(c.name + ' ' + c.description + ' ' + c.category).toLowerCase()}`, `data-order={i}` (índice en `components`) y `style={`--i:${i}`}`. En `card-meta`, a la derecha: `{c.variants.length} variants`.

Al final del archivo:
```astro
<script>
  import '../../scripts/catalog';
</script>
```

### 2 · `src/scripts/catalog.ts`
```ts
import { select, vt } from './site';

const grid = document.getElementById('cat-grid')!;
const cards = [...grid.querySelectorAll<HTMLElement>('.card')];
const q = document.getElementById('cat-q') as HTMLInputElement;
const catNav = document.getElementById('cat-filter')!;
const typeNav = document.getElementById('type-filter')!;
const sort = document.getElementById('cat-sort') as HTMLSelectElement;
const count = document.getElementById('cat-count')!;
const empty = document.getElementById('cat-empty')!;
const state = { q: '', cat: 'all', type: 'all', sort: 'category' };

function fromUrl() {
  const p = new URLSearchParams(location.search);
  state.q = p.get('q') ?? ''; state.cat = p.get('cat') ?? 'all'; state.type = p.get('type') ?? 'all'; state.sort = p.get('sort') ?? 'category';
  q.value = state.q; sort.value = state.sort;
  select(catNav, catNav.querySelector(`[data-v="${state.cat}"]`), 'aria-pressed');
  select(typeNav, typeNav.querySelector(`[data-v="${state.type}"]`), 'aria-pressed');
}
function toUrl() {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.cat !== 'all') p.set('cat', state.cat);
  if (state.type !== 'all') p.set('type', state.type);
  if (state.sort !== 'category') p.set('sort', state.sort);
  history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
}
function apply(animate = true) {
  const words = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const run = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (state.cat === 'all' || c.dataset.cat === state.cat)
        && (state.type === 'all' || c.dataset.type === state.type)
        && words.every((w) => c.dataset.text!.includes(w));
      c.hidden = !ok; if (ok) shown++;
    });
    const key = (c: HTMLElement) => state.sort === 'az' ? c.dataset.name! : state.sort === 'variants' ? String(999 - Number(c.dataset.variants)).padStart(3, '0') : c.dataset.order!.padStart(3, '0');
    [...cards].sort((a, b) => key(a).localeCompare(key(b))).forEach((c) => grid.append(c));
    count.textContent = `${shown} of ${cards.length} components`;
    empty.hidden = shown > 0;
  };
  if (!animate) return run();
  cards.forEach((c, i) => { c.style.viewTransitionName = `cat-${i}`; });
  const t = vt(run);
  const clear = () => cards.forEach((c) => { c.style.viewTransitionName = ''; });
  t ? t.finished.finally(clear) : clear();
}

let typing: number | undefined;
q.addEventListener('input', () => { clearTimeout(typing); typing = window.setTimeout(() => { state.q = q.value; toUrl(); apply(); }, 150); });
catNav.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return; select(catNav, b, 'aria-pressed'); state.cat = b.dataset.v!; toUrl(); apply(); });
typeNav.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return; select(typeNav, b, 'aria-pressed'); state.type = b.dataset.v!; toUrl(); apply(); });
sort.addEventListener('change', () => { state.sort = sort.value; toUrl(); apply(); });
document.getElementById('cat-clear')!.addEventListener('click', () => { history.replaceState(null, '', location.pathname); fromUrl(); apply(); });
addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); q.focus(); } });

fromUrl();
apply(false);
```

### 3 · `src/styles/global.css`
Al final, añade:
```css
/* Catálogo */
@media (max-width: 1023px) { .catalog-bar { top: 6.25rem; } }
@media (min-width: 1024px) { .nav-side .catalog-bar { top: 3.5rem; } }
.catalog-bar .seg { max-width: 100%; overflow-x: auto; }
```

## No hagas
Tocar `src/pages/index.astro` ni otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores; en el navegador `/components` con búsqueda «form», filtro Forms, tipo Interactive, orden A–Z, la URL cambia y al recargar se mantiene (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
