# J-12 · Etiqueta «Nuevo» en el menú y en la ficha

Toca SOLO: `src/lib/registry.ts`, `src/components/Sidebar.astro`, `src/pages/components/[slug].astro`. Lee solo lo necesario de esos tres. Respuesta en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
Un componente es «nuevo» si su JSON tiene `"added": "AAAA-MM-DD"` y esa fecha es de hace 30 días o menos (se calcula al construir la web). Texto: `t('badge.new')`.

## 1 · `src/lib/registry.ts`
a) En `interface Component`, debajo de `cover?: string;`, añade:
```ts
  /** Fecha en que se añadió (AAAA-MM-DD). Marca el componente como «nuevo» 30 días. */
  added?: string;
```
b) Al FINAL del archivo añade:
```ts
/** true si el componente se añadió hace 30 días o menos. */
export const isNew = (c: Component) => !!c.added && Date.now() - new Date(c.added).getTime() <= 30 * 864e5;
```

## 2 · `src/components/Sidebar.astro`
a) En el import de `../lib/registry`, añade `isNew`.
b) En el enlace de cada componente, entre `<span>{c.name}</span>` y `<span class="side-count">…</span>`, añade:
```astro
{isNew(c) && <span class="side-new">{t('badge.new')}</span>}
```

## 3 · `src/pages/components/[slug].astro`
a) En el import de `../../lib/registry`, añade `isNew`.
b) Sustituye la línea del `<h1 …>{c.name}</h1>` por:
```astro
<h1 class="flex flex-wrap items-center gap-3 text-4xl font-semibold tracking-tight sm:text-5xl">{c.name}{isNew(c) && <span class="rounded-full bg-primary-600 px-2.5 py-1 align-middle text-xs font-semibold tracking-normal text-white">{t('badge.new')}</span>}</h1>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
