# F-10b · Favoritos: estrella en las fichas y página «Favoritos»

Toca SOLO: `src/pages/components/[slug].astro`, `src/pages/favorites.astro` (nuevo), `src/pages/es/favorites.astro` (nuevo)
Lee como mucho `src/pages/components/[slug].astro`. Respuesta en español de España. No tienes consola: no ejecutes nada.
(`getFavs` y `toggleFav` ya existen en `src/scripts/site.ts`.)

## 1 · `src/pages/components/[slug].astro`
a) Frontmatter, debajo de `const linkIcon = …;`:
`const starIcon = '<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="m10 2.8 2.2 4.5 5 .7-3.6 3.5.9 4.9L10 14.1l-4.5 2.3.9-4.9L2.8 8l5-.7z"/></svg>';`
b) En cada variante, justo ANTES de `<button class="card-copy card-share" …>`, añade:
```astro
<button class="card-copy card-fav" aria-pressed="false" aria-label={t('comp.fav', { name: v.name })} data-fav={`${c.slug}#${v.id}`}><Fragment set:html={starIcon} /></button>
```
c) Script: en `import { copy, select, slide, vt } from '../../scripts/site';` añade `getFavs, toggleFav`.
d) Script: en el `groupsEl.addEventListener('click', …)`, justo DESPUÉS de `const card = …; if (!card) return;` añade:
```ts
    const fav = (e.target as Element).closest<HTMLElement>('.card-fav');
    if (fav) { fav.setAttribute('aria-pressed', String(toggleFav(fav.dataset.fav!))); return; }
```
e) Script: al FINAL añade:
```ts
  const favSet = new Set(getFavs());
  document.querySelectorAll<HTMLElement>('.card-fav').forEach((b) => b.setAttribute('aria-pressed', String(favSet.has(b.dataset.fav!))));
```

## 2 · `src/pages/favorites.astro` (nuevo, exactamente)
```astro
---
import Base from '../layouts/Base.astro';
import { components } from '../lib/registry';
import { STYLES } from '../lib/styles';
import { getLang, localize, useT } from '../i18n/ui';
const lang = getLang(Astro.url);
const t = useT(lang);
const starIcon = '<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="m10 2.8 2.2 4.5 5 .7-3.6 3.5.9 4.9L10 14.1l-4.5 2.3.9-4.9L2.8 8l5-.7z"/></svg>';
---
<Base title={`${t('fav.title')} · UILibrary`} active="/favorites">
  <div class="py-10">
    <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">{t('fav.title')}</h1>
    <p class="mt-3 max-w-2xl text-lg text-[var(--muted)] text-pretty">{t('fav.lead')}</p>
    <div class="mt-10 grid place-items-center gap-4 rounded-2xl border border-dashed border-[var(--line-strong)] px-6 py-16 text-center" data-fav-empty>
      <p class="max-w-sm text-[var(--muted)] text-pretty">{t('fav.empty')}</p>
      <a href={localize(lang, '/components')} class="ui-btn">{t('home.browse')} <span aria-hidden="true">→</span></a>
    </div>
    <div class="vgrid mt-10" data-fav-grid>
      {components.flatMap((c) => c.variants.map((v) => (
        <article class:list={['card', { wide: v.wide, tall: v.tall, xtall: v.xtall, full: v.full }]} data-fav-key={`${c.slug}#${v.id}`} hidden>
          <div class="card-stage">{STYLES.map((s) => <div data-pane={s}><Fragment set:html={v.preview[s]} /></div>)}</div>
          <footer class="card-meta"><a href={localize(lang, `/components/${c.slug}#v-${v.id}`)} class="font-medium hover:underline">{c.name} · {v.name}</a></footer>
          <button class="card-copy card-fav" aria-pressed="true" aria-label={t('comp.fav', { name: v.name })} data-fav={`${c.slug}#${v.id}`}><Fragment set:html={starIcon} /></button>
        </article>
      )))}
    </div>
  </div>
</Base>
<script>
  import { getFavs, toggleFav } from '../scripts/site';
  const cards = [...document.querySelectorAll<HTMLElement>('[data-fav-key]')];
  const empty = document.querySelector<HTMLElement>('[data-fav-empty]')!;
  function render() {
    const favs = new Set(getFavs());
    let n = 0;
    cards.forEach((c) => { const on = favs.has(c.dataset.favKey!); c.hidden = !on; if (on) n++; });
    empty.hidden = n > 0;
  }
  document.querySelector('[data-fav-grid]')!.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('.card-fav');
    if (!b) return;
    toggleFav(b.dataset.fav!);
    render();
  });
  render();
</script>
```

## 3 · `src/pages/es/favorites.astro` (nuevo, exactamente)
```astro
---
import Page from '../favorites.astro';
---
<Page />
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
