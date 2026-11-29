# H-1 · Portada nueva en 4 bloques

Toca SOLO `src/pages/index.astro`. No leas nada más. Respuesta en español de España. No tienes consola: no ejecutes nada.

Sustituye el archivo ENTERO por exactamente esto:
```astro
---
import Base from '../layouts/Base.astro';
import { components } from '../lib/registry';
import { STYLES } from '../lib/styles';
import { getLang, localize, useT } from '../i18n/ui';
const lang = getLang(Astro.url);
const t = useT(lang);
const variants = components.reduce((n, c) => n + c.variants.length, 0);
const demo = components.find((c) => c.slug === 'login-form')!.variants.find((v) => v.id === 'login')!;
const code = Object.fromEntries(STYLES.map((s) => [s, demo.code[s]]));
const stats = [
  [components.length, t('home2.stat.components')], [variants, t('home2.stat.variants')],
  [STYLES.length, t('home2.stat.styles')], [3, t('home2.stat.frameworks')],
] as const;
const why = [
  ['home2.why1.h', 'home2.why1.p', '<path d="M7 6 3 10l4 4M13 6l4 4-4 4"/>'],
  ['home2.why2.h', 'home2.why2.p', '<circle cx="10" cy="10" r="7"/><path d="M7 10.5 9 12.5 13 8"/>'],
  ['home2.why3.h', 'home2.why3.p', '<circle cx="10" cy="10" r="7"/><path d="M10 3v14M3.5 7.5h13"/>'],
] as const;
---
<Base title={t('home.title')}>
  <!-- 1 · Título y producto -->
  <section class="grid justify-items-center gap-6 pt-14 pb-16 text-center lg:pt-20">
    <p class="reveal inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--muted)]" style="--i:0"><span class="dot-pulse"></span> {t('home2.eyebrow')}</p>
    <h1 class="reveal max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl" style="--i:1">{t('home2.h1a')} <span class="text-primary-600 dark:text-primary-400">{t('home2.h1b')}</span></h1>
    <p class="reveal reveal-rise max-w-xl text-lg text-[var(--muted)] text-pretty" style="--i:2">{t('home2.lead')}</p>
    <div class="reveal flex flex-wrap justify-center gap-3" style="--i:3">
      <a href={localize(lang, '/components')} class="ui-btn">{t('home2.ctaAll', { n: components.length })} <span aria-hidden="true">→</span></a>
      <a href={localize(lang, '/docs/installation')} class="ui-btn ui-btn-outline">{t('home2.ctaInstall')}</a>
    </div>
    <dl class="reveal flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-[var(--muted)]" style="--i:4">
      {stats.map(([n, label]) => <div class="flex items-baseline gap-1.5"><dt class="sr-only">{label}</dt><dd class="text-base font-semibold text-[var(--fg)] tabular-nums">{n}</dd><span aria-hidden="true">{label}</span></div>)}
    </dl>

    <div class="reveal-rise reveal mt-6 w-full max-w-5xl overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] text-left shadow-2xl shadow-black/10" style="--i:5">
      <div class="grid lg:grid-cols-2">
        <div class="hero-stage relative grid min-h-80 place-items-center p-6 sm:p-10">
          <div class="w-full max-w-sm">{STYLES.map((s) => <div data-pane={s}><Fragment set:html={demo.preview[s]} /></div>)}</div>
        </div>
        <div class="flex min-w-0 flex-col border-t border-[var(--line)] bg-stone-950 text-stone-200 lg:border-t-0 lg:border-l">
          <div class="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
            <div class="seg ui-tabs" role="tablist" aria-label={t('detail.framework')} id="hero-fw">
              <span class="seg-ind" aria-hidden="true"></span>
              <button role="tab" aria-selected="true" data-fw="react">React</button>
              <button role="tab" aria-selected="false" data-fw="vue">Vue</button>
              <button role="tab" aria-selected="false" data-fw="html">HTML</button>
            </div>
            <button type="button" class="ui-btn ui-btn-sm" id="hero-copy">{t('detail.copy')}</button>
          </div>
          <pre class="max-h-96 flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed"><code id="hero-code"></code></pre>
        </div>
      </div>
      <p class="border-t border-[var(--line)] px-4 py-2.5 text-center text-xs text-[var(--muted)]">{t('home2.hint')}</p>
    </div>
  </section>

  <!-- 2 · Por qué -->
  <section class="py-14" aria-labelledby="why-h">
    <h2 id="why-h" class="text-2xl font-semibold tracking-tight">{t('home2.why')}</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-3">
      {why.map(([h, p, icon]) => (
        <div class="card grid content-start gap-3 p-6">
          <span class="grid size-10 place-items-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-200"><svg class="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" set:html={icon} /></span>
          <h3 class="font-semibold">{t(h)}</h3>
          <p class="text-sm text-[var(--muted)] text-pretty">{t(p)}</p>
        </div>
      ))}
    </div>
  </section>

  <!-- 3 · Componentes -->
  <section class="py-14" aria-labelledby="all-h">
    <div class="flex flex-wrap items-baseline justify-between gap-3">
      <h2 id="all-h" class="text-2xl font-semibold tracking-tight">{t('home.all')}</h2>
      <a href={localize(lang, '/components')} class="text-sm font-medium text-primary-600 hover:underline dark:text-primary-400">{t('home2.catalog')} →</a>
    </div>
    <div class="gallery mt-6">
      {components.map((c) => (
        <article class="card">
          <a href={localize(lang, `/components/${c.slug}`)} class="card-link"><span class="sr-only">{c.name}: {c.variants.length} {c.variants.length === 1 ? t('cat.variant') : t('cat.variants')}</span></a>
          <div class="card-stage" inert>
            {STYLES.map((s) => <div data-pane={s}><Fragment set:html={(c.variants.find((v) => v.id === c.cover) ?? c.variants[0]).preview[s]} /></div>)}
          </div>
          <footer class="card-meta"><span class="font-medium">{c.name}</span><span class="card-cat">{c.variants.length} {c.variants.length === 1 ? t('cat.variant') : t('cat.variants')}</span></footer>
        </article>
      ))}
    </div>
  </section>

  <!-- 4 · Cierre -->
  <section class="my-14 grid justify-items-center gap-4 rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 px-6 py-14 text-center text-white">
    <h2 class="text-3xl font-semibold tracking-tight text-balance">{t('home2.final.h')}</h2>
    <p class="max-w-md text-white/85 text-pretty">{t('home2.final.p')}</p>
    <div class="flex flex-wrap justify-center gap-3">
      <a href={localize(lang, '/components')} class="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-4 text-sm font-medium text-stone-900 hover:bg-white/90">{t('home2.ctaAll', { n: components.length })} <span aria-hidden="true">→</span></a>
      <a href={localize(lang, '/docs/installation')} class="inline-flex h-10 items-center rounded-xl border border-white/40 px-4 text-sm font-medium text-white hover:bg-white/10">{t('home2.ctaInstall')}</a>
    </div>
  </section>
  <script type="application/json" id="hero-data" set:html={JSON.stringify(code)} />
</Base>
<script>
  import { copy, select } from '../scripts/site';
  type Fw = 'react' | 'vue' | 'html';
  const data = JSON.parse(document.getElementById('hero-data')!.textContent!) as Record<string, Record<Fw, string>>;
  const root = document.documentElement;
  const tabs = document.getElementById('hero-fw')!;
  const out = document.getElementById('hero-code')!;
  let fw: Fw = (localStorage.getItem('fw') as Fw) || 'react';
  const current = () => data[root.dataset.ui || 'minimal'][fw];
  const render = () => { out.textContent = current(); };
  function setFw(f: Fw) {
    fw = f;
    try { localStorage.setItem('fw', fw); } catch {}
    select(tabs, tabs.querySelector(`[data-fw="${fw}"]`), 'aria-selected');
    render();
  }
  tabs.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('button'); if (b) setFw(b.dataset.fw as Fw); });
  document.getElementById('hero-copy')!.addEventListener('click', () => copy(current(), `Login form · ${fw === 'html' ? 'HTML' : fw === 'vue' ? 'Vue' : 'React'}`));
  new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['data-ui'] });
  setFw(fw);
</script>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
