# E-1 · Ancho máximo, pie de página y barra que no tapa

Toca SOLO: `src/components/Footer.astro` (nuevo), `src/layouts/Base.astro`, `src/styles/site.css`
Lee como mucho esos archivos y `src/i18n/ui.ts` (no lo cambies). Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/styles/site.css`
a) En el `@media (min-width:1024px)` de «Navegación lateral», sustituye la línea
`  .nav-side main.relative { margin-left:14rem; margin-right:0; max-width:none; }`
por
`  .nav-side main.relative { margin-left:14rem; margin-right:0; max-width:none; padding-inline:max(1.5rem, calc((100vw - 14rem - 80rem) / 2)); }`
y añade justo debajo:
`  .nav-side .site-footer { margin-left:14rem; }`
b) Al FINAL del archivo añade:
```css
/* ---------- Pie ---------- */
.site-footer { border-top:1px solid var(--line); }
.site-footer-in { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2rem; max-width:80rem; margin:0 auto; padding:3rem 1.5rem 8rem; font-size:.875rem; }
@media (min-width:768px) { .site-footer-in { grid-template-columns:2fr 1fr 1fr 1fr; } }
.site-footer-brand { grid-column:1 / -1; display:grid; gap:.5rem; align-content:start; color:var(--muted); max-width:22rem; }
@media (min-width:768px) { .site-footer-brand { grid-column:auto; } }
.site-footer h2 { font-size:.75rem; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-bottom:.75rem; }
.site-footer ul { display:grid; gap:.5rem; }
.site-footer a { color:var(--fg); }
.site-footer a:hover { color:var(--color-primary-600); }
.dark .site-footer a:hover { color:var(--color-primary-400); }
```
(El `8rem` de abajo deja sitio a la barra de estilo y color para que no tape nada al llegar al final.)

## 2 · `src/components/Footer.astro` (nuevo, exactamente)
```astro
---
import { CATEGORIES } from '../lib/registry';
import { getLang, localize, switchTo, useT } from '../i18n/ui';
const lang = getLang(Astro.url);
const t = useT(lang);
const docs = [['/docs/introduction', 'doc.introduction'], ['/docs/installation', 'doc.installation'], ['/docs/theming', 'doc.theming']] as const;
---
<footer class="site-footer">
  <div class="site-footer-in">
    <div class="site-footer-brand">
      <a href={localize(lang, '/')} class="flex items-center gap-2 font-semibold text-[var(--fg)]">
        <span class="grid size-6 place-items-center rounded-lg bg-gradient-to-br from-primary-400 to-primary-700"><span class="size-2 rounded-full bg-white"></span></span>
        UILibrary
      </a>
      <p>{t('meta.description')}</p>
    </div>
    <nav aria-label={t('foot.docs')}>
      <h2>{t('foot.docs')}</h2>
      <ul>{docs.map(([href, key]) => <li><a href={localize(lang, href)}>{t(key)}</a></li>)}</ul>
    </nav>
    <nav aria-label={t('nav.components')}>
      <h2>{t('nav.components')}</h2>
      <ul>{CATEGORIES.map((c) => <li><a href={localize(lang, `/components?cat=${c.id}`)}>{t(('cat.' + c.id) as 'cat.basics')}</a></li>)}</ul>
    </nav>
    <nav aria-label={t('foot.project')}>
      <h2>{t('foot.project')}</h2>
      <ul>
        <li><a href="#">GitHub</a></li>
        <li><a href={switchTo(Astro.url, lang === 'es' ? 'en' : 'es')} hreflang={lang === 'es' ? 'en' : 'es'}>{t('lang.other')}</a></li>
      </ul>
    </nav>
  </div>
</footer>
```

## 3 · `src/layouts/Base.astro`
- Añade `import Footer from '../components/Footer.astro';` junto a los otros imports de componentes.
- Justo después de `</main>` (dentro del mismo `<div class="relative overflow-x-clip">`), añade `<Footer />`.
- En el `<main …>`, cambia `pb-44` por `pb-16` (el hueco para la barra ahora lo da el pie).

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
