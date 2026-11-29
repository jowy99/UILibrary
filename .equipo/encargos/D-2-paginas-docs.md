# D-2 · Las tres páginas de docs con la plantilla nueva

Toca SOLO: `src/pages/docs/[page].astro`, `src/scripts/theming.ts`, `src/scripts/site.ts`
No leas nada más (todo lo necesario está aquí). Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/scripts/site.ts`
Cambia `function setColor(h: string, c: string) {` por `export function setColor(h: string, c: string) {`. Nada más.

## 2 · `src/scripts/theming.ts`
Añade al FINAL del archivo exactamente:
```ts
import { setColor } from './site';
const hue = document.querySelector<HTMLInputElement>('[data-hue]');
const hueOut = document.querySelector<HTMLElement>('[data-hue-value]');
function syncHue() {
  const h = document.documentElement.style.getPropertyValue('--h').trim() || '277';
  if (hue && document.activeElement !== hue) hue.value = h;
  if (hueOut) hueOut.textContent = h;
}
hue?.addEventListener('input', () => setColor(hue.value, document.documentElement.style.getPropertyValue('--c').trim() || '1'));
syncHue();
new MutationObserver(syncHue).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
```
(El `import` puede ir al final; si prefieres, súbelo a la primera línea. Es lo mismo.)

## 3 · `src/pages/docs/[page].astro`
Sustituye el archivo ENTERO por exactamente esto:
```astro
---
import DocLayout from '../../components/DocLayout.astro';
import { getLang, useT } from '../../i18n/ui';
import { components } from '../../lib/registry';
import { STYLES } from '../../lib/styles';

export function getStaticPaths() {
  return ['introduction', 'installation', 'theming'].map((page) => ({ params: { page }, props: {} }));
}
const { page } = Astro.params as { page: 'introduction' | 'installation' | 'theming' };
const lang = getLang(Astro.url);
const t = useT(lang);
const button = components.find((c) => c.slug === 'button')!.variants[0];
const styleNames = { minimal: 'Minimal', glass: 'Glass', soft: 'Soft' } as const;
const pm = [
  ['npm', 'npm install tailwindcss @tailwindcss/vite'],
  ['pnpm', 'pnpm add tailwindcss @tailwindcss/vite'],
  ['yarn', 'yarn add tailwindcss @tailwindcss/vite'],
  ['bun', 'bun add tailwindcss @tailwindcss/vite'],
] as const;
const vite = `import { defineConfig } from 'vite';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({\n  plugins: [tailwindcss()],\n});`;
const themeStart = `@import "tailwindcss";\n@custom-variant dark (&:where(.dark, .dark *));\n\n@theme {\n  --color-primary-500: oklch(0.62 0.19 277);\n  /* … */\n}`;
const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const shadeClass: Record<string, string> = {
  '50': 'bg-primary-50 text-stone-800', '100': 'bg-primary-100 text-stone-800', '200': 'bg-primary-200 text-stone-800',
  '300': 'bg-primary-300 text-stone-900', '400': 'bg-primary-400 text-white', '500': 'bg-primary-500 text-white',
  '600': 'bg-primary-600 text-white', '700': 'bg-primary-700 text-white', '800': 'bg-primary-800 text-white',
  '900': 'bg-primary-900 text-white', '950': 'bg-primary-950 text-white',
};
const copyLabel = t('docs.copy');
---
{page === 'introduction' && (
  <DocLayout title={t('doc.introduction')} subtitle={t('intro.sub')} active="/docs/introduction"
    toc={[{ id: 'what', label: t('intro.what.h') }, { id: 'styles', label: t('intro.styles.h') }, { id: 'frameworks', label: t('intro.fw.h') }]}
    next={{ href: '/docs/installation', label: t('doc.installation') }}>
    <section id="what"><h2>{t('intro.what.h')}</h2><p>{t('intro.what.p')}</p></section>
    <section id="styles">
      <h2>{t('intro.styles.h')}</h2><p>{t('intro.styles.p')}</p>
      <div class="styles-3">
        {STYLES.map((s) => (
          <figure class="card" data-ui-preview={s}>
            <div class="card-stage min-h-32"><Fragment set:html={button.preview[s]} /></div>
            <figcaption class="card-meta"><span class="font-medium">{styleNames[s]}</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
    <section id="frameworks"><h2>{t('intro.fw.h')}</h2><p>{t('intro.fw.p')}</p></section>
  </DocLayout>
)}

{page === 'installation' && (
  <DocLayout title={t('doc.installation')} subtitle={t('inst.sub')} active="/docs/installation"
    toc={[{ id: 'install', label: t('inst.s1.h') }, { id: 'theme', label: t('inst.s2.h') }, { id: 'copy', label: t('inst.s3.h') }]}
    prev={{ href: '/docs/introduction', label: t('doc.introduction') }}
    next={{ href: '/docs/theming', label: t('doc.theming') }}>
    <ol class="steps">
      <li class="step" id="install">
        <span class="step-n" aria-hidden="true">1</span>
        <div class="step-body">
          <h2>{t('inst.s1.h')}</h2>
          <p>{t('inst.s1.p')}</p>
          <div class="doc-code-tabs" role="tablist" aria-label="Package manager" data-pm-tabs>
            {pm.map(([name], i) => <button type="button" role="tab" aria-selected={i === 0 ? 'true' : 'false'} data-pm={name}>{name}</button>)}
          </div>
          <div class="doc-code">
            <pre><code id="c-install" data-pm-code>{pm[0][1]}</code></pre>
            <button type="button" class="ui-btn ui-btn-sm doc-copy" data-copy-from="c-install">{copyLabel}</button>
          </div>
          <p>{t('inst.s1.vite')}</p>
          <div class="doc-code">
            <pre><code id="c-vite">{vite}</code></pre>
            <button type="button" class="ui-btn ui-btn-sm doc-copy" data-copy-from="c-vite">{copyLabel}</button>
          </div>
        </div>
      </li>
      <li class="step" id="theme">
        <span class="step-n" aria-hidden="true">2</span>
        <div class="step-body">
          <h2>{t('inst.s2.h')}</h2>
          <p>{t('inst.s2.before')} <a href={lang === 'es' ? '/es/docs/theming' : '/docs/theming'}>{t('doc.theming')}</a>{lang === 'es' ? '' : ' '}{t('inst.s2.after')}</p>
          <div class="doc-code">
            <pre><code id="c-theme-start">{themeStart}</code></pre>
            <button type="button" class="ui-btn ui-btn-sm doc-copy" data-copy-from="c-theme-start">{copyLabel}</button>
          </div>
        </div>
      </li>
      <li class="step" id="copy">
        <span class="step-n" aria-hidden="true">3</span>
        <div class="step-body"><h2>{t('inst.s3.h')}</h2><p>{t('inst.s3.p')}</p></div>
      </li>
    </ol>
  </DocLayout>
)}

{page === 'theming' && (
  <DocLayout title={t('doc.theming')} subtitle={t('theme.sub')} active="/docs/theming"
    toc={[{ id: 'pick', label: t('theme.pick.h') }, { id: 'code', label: t('theme.code.h') }]}
    prev={{ href: '/docs/installation', label: t('doc.installation') }}
    next={{ href: '/components', label: t('home.browse') }}>
    <section id="pick">
      <h2>{t('theme.pick.h')}</h2><p>{t('theme.pick.p')}</p>
      <div class="card grid gap-5 p-5">
        <label class="flex flex-wrap items-center gap-4 text-sm">
          <span class="font-medium">{t('theme.hue')}</span>
          <input type="range" min="0" max="359" step="1" value="277" data-hue class="min-w-40 flex-1 accent-primary-600" />
          <output class="w-10 text-right font-mono tabular-nums" data-hue-value>277</output>
        </label>
        <div class="swatches" role="img" aria-label="primary-50 … primary-950">
          {shades.map((k) => <div class={shadeClass[k]}>{k}</div>)}
        </div>
        <div class="grid gap-2">
          <p class="text-sm text-[var(--muted)]">{t('theme.preview')}</p>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" class="ui-btn">{t('sample.save')}</button>
            <button type="button" class="ui-btn ui-btn-outline">{t('sample.save')}</button>
            <span class="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-700 dark:bg-primary-900 dark:text-primary-200">{t('sample.new')}</span>
            <span class="inline-block h-5 w-9 rounded-full bg-primary-600 p-0.5"><span class="ml-auto block size-4 rounded-full bg-white"></span></span>
          </div>
        </div>
      </div>
    </section>
    <section id="code">
      <h2>{t('theme.code.h')}</h2><p>{t('theme.code.p')}</p>
      <div class="doc-code">
        <pre><code id="c-theme" data-theme-snippet></code></pre>
        <button type="button" class="ui-btn ui-btn-sm doc-copy" data-copy-from="c-theme">{copyLabel}</button>
      </div>
      <p class="text-sm text-[var(--muted)]">{t('theme.dark')}</p>
    </section>
  </DocLayout>
)}

<script>
  import '../../scripts/theming';
  import { copy } from '../../scripts/site';
  import { useT } from '../../i18n/ui';
  const t = useT(document.documentElement.lang === 'es' ? 'es' : 'en');
  document.querySelectorAll<HTMLButtonElement>('[data-copy-from]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const el = document.getElementById(btn.dataset.copyFrom ?? '');
      if (!el) return;
      copy(el.textContent ?? '', document.documentElement.lang === 'es' ? 'fragmento' : 'snippet');
      const label = btn.textContent;
      btn.textContent = t('docs.copied');
      setTimeout(() => { btn.textContent = label; }, 2000);
    });
  });
  const cmds: Record<string, string> = {
    npm: 'npm install tailwindcss @tailwindcss/vite',
    pnpm: 'pnpm add tailwindcss @tailwindcss/vite',
    yarn: 'yarn add tailwindcss @tailwindcss/vite',
    bun: 'bun add tailwindcss @tailwindcss/vite',
  };
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-pm]')];
  const code = document.querySelector<HTMLElement>('[data-pm-code]');
  function pick(name: string) {
    if (!code || !(name in cmds)) return;
    tabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.pm === name)));
    code.textContent = cmds[name];
    try { localStorage.setItem('ui:pm', name); } catch {}
  }
  tabs.forEach((b) => b.addEventListener('click', () => pick(b.dataset.pm!)));
  try { const saved = localStorage.getItem('ui:pm'); if (saved) pick(saved); } catch {}
</script>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
