# F2-09 · Página 404 en dos idiomas

Toca SOLO: `src/pages/404.astro` (nuevo), `src/pages/es/404.astro` (nuevo)
Lee como mucho: `src/i18n/ui.ts` (claves `nf.*`, `home.browse`; no lo cambies).
Respuesta final en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/pages/404.astro` (exactamente esto)
```astro
---
import Base from '../layouts/Base.astro';
import { getLang, localize, useT } from '../i18n/ui';
const lang = getLang(Astro.url);
const t = useT(lang);
---
<Base title={t('nf.title')}>
  <div class="grid min-h-[60vh] place-items-center py-16 text-center">
    <div class="max-w-md">
      <p class="font-mono text-sm text-[var(--muted)]">404</p>
      <h1 class="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{t('nf.h1')}</h1>
      <p class="mt-4 text-lg text-[var(--muted)] text-pretty">{t('nf.text')}</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href={localize(lang, '/components')} class="ui-btn">{t('home.browse')} <span aria-hidden="true">→</span></a>
        <button type="button" class="ui-btn ui-btn-outline" data-open-search>{t('nf.search')}</button>
      </div>
    </div>
  </div>
</Base>
<script>
  document.querySelector('[data-open-search]')?.addEventListener('click', () => document.getElementById('open-search')?.click());
</script>
```

## 2 · `src/pages/es/404.astro` (exactamente esto)
```astro
---
import Page from '../404.astro';
---
<Page />
```

## No hagas
Otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes.

## Se comprobará
`pnpm -s build`; existen `dist/404.html` con `Page not found` y `dist/es/404.html` con `Página no encontrada` (lo hace quien encarga).
