# E-2 · Fichas: anterior/siguiente y enlace a cada variante

Toca SOLO: `src/pages/components/[slug].astro`, `src/styles/site.css`
Lee como mucho esos dos archivos. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/pages/components/[slug].astro` (frontmatter)
- Tras `const loc = localized(c, lang);` añade:
```ts
const pos = components.findIndex((x) => x.slug === c.slug);
const prevC = components[pos - 1];
const nextC = components[pos + 1];
const linkIcon = '<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8.5 11.5a3 3 0 0 0 4.2 0l2.6-2.6a3 3 0 0 0-4.2-4.2l-1 1M11.5 8.5a3 3 0 0 0-4.2 0l-2.6 2.6a3 3 0 0 0 4.2 4.2l1-1"/></svg>';
```

## 2 · Plantilla
a) En cada `<article class:list={['card', …]} …>` de variante, añade el atributo `id={`v-${v.id}`}`.
b) Justo ANTES del `<button class="card-copy" …>` de cada variante, añade:
```astro
<button class="card-copy card-link" aria-label={t('comp.copyLink', { name: v.name })}><Fragment set:html={linkIcon} /></button>
```
c) Justo después del `</div>` que cierra `<div class="mt-6 space-y-12" id="groups">`, añade:
```astro
<nav class="doc-pn mt-16" aria-label={`${t('docs.prev')} / ${t('docs.next')}`}>
  {prevC ? <a href={localize(lang, `/components/${prevC.slug}`)} class="doc-pn-link"><small>{t('docs.prev')}</small><span>← {prevC.name}</span></a> : <span></span>}
  {nextC && <a href={localize(lang, `/components/${nextC.slug}`)} class="doc-pn-link doc-pn-next"><small>{t('docs.next')}</small><span>{nextC.name} →</span></a>}
</nav>
```

## 3 · Script del final
a) Junto a los imports del `<script>`, añade `import { useT } from '../../i18n/ui';` y `const tr = useT(document.documentElement.lang === 'es' ? 'es' : 'en');` (se llama `tr`, NO `t`: ya hay variables `t` en este script).
b) En el `groupsEl.addEventListener('click', …)`, justo DESPUÉS de la línea `const card = …; if (!card) return;` y ANTES de la línea de `.card-copy`, añade:
```ts
    if ((e.target as Element).closest('.card-link')) {
      const url = `${location.origin}${location.pathname}#${card.id}`;
      history.replaceState(null, '', `#${card.id}`);
      copy(url, tr('comp.linkWord'));
      return;
    }
```
c) Al FINAL del script añade:
```ts
  const target = location.hash.startsWith('#v-') ? document.getElementById(location.hash.slice(1)) : null;
  if (target) {
    target.scrollIntoView({ block: 'center' });
    target.classList.add('flash');
    setTimeout(() => target.classList.remove('flash'), 2000);
  }
```

## 4 · `src/styles/site.css`
Al FINAL del archivo añade:
```css
.card-copy.card-link { right:3.1rem; }
.card.flash { box-shadow:0 0 0 2px var(--color-primary-500); transition:box-shadow .3s; }
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
