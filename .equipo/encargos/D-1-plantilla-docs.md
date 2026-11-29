# D-1 · Plantilla común de las docs

Toca SOLO: `src/components/DocLayout.astro` (nuevo), `src/styles/site.css`
No leas nada más salvo `src/i18n/ui.ts` si lo necesitas (no lo cambies). Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/components/DocLayout.astro` (nuevo, exactamente)
```astro
---
import Base from '../layouts/Base.astro';
import { getLang, localize, useT } from '../i18n/ui';
interface Link { href: string; label: string }
interface Props { title: string; subtitle: string; active: string; toc: { id: string; label: string }[]; prev?: Link; next?: Link }
const { title, subtitle, active, toc, prev, next } = Astro.props;
const lang = getLang(Astro.url);
const t = useT(lang);
---
<Base title={`${title} · UILibrary`} active={active}>
  <div class="doc-grid py-10">
    <article class="min-w-0">
      <nav aria-label={t('nav.breadcrumb')} class="text-sm text-[var(--muted)]">
        <ol class="flex flex-wrap items-center gap-1.5">
          <li><a href={localize(lang, '/docs/introduction')} class="hover:text-[var(--fg)]">{t('docs.crumb')}</a></li>
          <li aria-hidden="true">/</li>
          <li class="text-[var(--fg)]" aria-current="page">{title}</li>
        </ol>
      </nav>
      <h1 class="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      <p class="mt-3 max-w-2xl text-lg text-[var(--muted)] text-pretty">{subtitle}</p>
      <div class="doc-body mt-10"><slot /></div>
      {(prev || next) && (
        <nav class="doc-pn mt-16" aria-label={`${t('docs.prev')} / ${t('docs.next')}`}>
          {prev ? <a href={localize(lang, prev.href)} class="doc-pn-link"><small>{t('docs.prev')}</small><span>← {prev.label}</span></a> : <span></span>}
          {next && <a href={localize(lang, next.href)} class="doc-pn-link doc-pn-next"><small>{t('docs.next')}</small><span>{next.label} →</span></a>}
        </nav>
      )}
    </article>
    <aside class="doc-toc" aria-label={t('docs.onThisPage')}>
      <p class="doc-toc-title">{t('docs.onThisPage')}</p>
      {toc.map((s) => <a href={`#${s.id}`} class="doc-toc-link">{s.label}</a>)}
    </aside>
  </div>
</Base>
<script>
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.doc-toc-link')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.toggleAttribute('aria-current', l.hash === '#' + e.target.id));
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  links.forEach((l) => { const el = document.getElementById(l.hash.slice(1)); if (el) io.observe(el); });
</script>
```

## 2 · `src/styles/site.css`
Añade al FINAL del archivo exactamente:
```css
/* ---------- Docs ---------- */
.doc-grid { display:grid; grid-template-columns:minmax(0,1fr); gap:3rem; max-width:64rem; }
@media (min-width:1280px) { .doc-grid { grid-template-columns:minmax(0,1fr) 11rem; } }
.doc-body { display:grid; gap:3rem; max-width:44rem; }
.doc-body section { display:grid; gap:.875rem; scroll-margin-top:5rem; }
.doc-body h2 { font-size:1.375rem; font-weight:600; letter-spacing:-.015em; }
.doc-body p { color:var(--fg); line-height:1.7; text-wrap:pretty; }
.doc-body a:not(.ui-btn) { color:var(--color-primary-600); text-decoration:underline; text-underline-offset:3px; }
.dark .doc-body a:not(.ui-btn) { color:var(--color-primary-400); }
.doc-toc { display:none; }
@media (min-width:1280px) { .doc-toc { display:grid; gap:.25rem; align-content:start; position:sticky; top:5.5rem; height:max-content; font-size:.8125rem; } }
.doc-toc-title { font-size:.6875rem; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); margin-bottom:.375rem; }
.doc-toc-link { color:var(--muted); padding:.2rem 0 .2rem .75rem; border-left:1px solid var(--line-strong); transition:color .2s, border-color .2s; }
.doc-toc-link:hover { color:var(--fg); }
.doc-toc-link[aria-current] { color:var(--fg); border-left-color:var(--color-primary-500); }
.doc-pn { display:grid; grid-template-columns:1fr; gap:.75rem; max-width:44rem; }
@media (min-width:640px) { .doc-pn { grid-template-columns:1fr 1fr; } }
.doc-pn-link { display:grid; gap:.125rem; padding:.875rem 1rem; border:1px solid var(--line-strong); border-radius:.875rem; transition:border-color .2s, background-color .2s; }
.doc-pn-link:hover { border-color:var(--color-primary-500); background:var(--surface); }
.doc-pn-link small { font-size:.75rem; color:var(--muted); }
.doc-pn-link span { font-weight:500; }
.doc-pn-next { text-align:right; grid-column:-2 / -1; }
.steps { display:grid; gap:2.75rem; position:relative; }
.steps::before { content:""; position:absolute; left:.9375rem; top:2.25rem; bottom:.5rem; width:1px; background:var(--line-strong); }
.step { display:grid; grid-template-columns:2rem minmax(0,1fr); gap:1rem; scroll-margin-top:5rem; }
.step-n { position:relative; z-index:1; width:2rem; height:2rem; border-radius:999px; display:grid; place-items:center; font-size:.8125rem; font-weight:600; font-variant-numeric:tabular-nums; background:var(--bg); border:1px solid var(--line-strong); color:var(--color-primary-600); }
.dark .step-n { color:var(--color-primary-400); }
.step-body { display:grid; gap:.75rem; min-width:0; padding-top:.15rem; }
.step-body h2 { font-size:1.125rem; font-weight:600; }
.doc-code { position:relative; }
.doc-code pre { overflow-x:auto; border-radius:.875rem; border:1px solid var(--line); background:var(--surface); padding:1rem 1.125rem; padding-right:5.5rem; font-family:var(--font-mono, ui-monospace, monospace); font-size:.8125rem; line-height:1.65; }
.doc-code .doc-copy { position:absolute; top:.625rem; right:.625rem; }
.doc-code-tabs { display:flex; gap:1.25rem; border-bottom:1px solid var(--line); font-size:.8125rem; }
.doc-code-tabs button { padding:.4rem 0; color:var(--muted); box-shadow:inset 0 -2px 0 transparent; }
.doc-code-tabs button[aria-selected="true"] { color:var(--fg); box-shadow:inset 0 -2px 0 var(--color-primary-500); }
.swatches { display:grid; grid-template-columns:repeat(11,minmax(0,1fr)); border-radius:.875rem; overflow:hidden; border:1px solid var(--line); }
.swatches > div { height:3.5rem; display:grid; align-items:end; justify-items:center; padding-bottom:.35rem; font-size:.625rem; font-family:var(--font-mono, ui-monospace, monospace); }
@media (max-width:639px) { .swatches { grid-template-columns:repeat(6,minmax(0,1fr)); } }
.styles-3 { display:grid; grid-template-columns:1fr; gap:1rem; }
@media (min-width:640px) { .styles-3 { grid-template-columns:repeat(3,minmax(0,1fr)); } }
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
