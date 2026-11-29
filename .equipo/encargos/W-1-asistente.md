# W-1 · Asistente de personalización en 3 pasos

Toca SOLO: `src/components/Wizard.astro` (nuevo), `src/components/Dock.astro`, `src/layouts/Base.astro`. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/components/Wizard.astro` (nuevo, exactamente)
```astro
---
import { getLang, useT } from '../i18n/ui';
const t = useT(getLang(Astro.url));
const kinds = [
  ['elevated', 'wiz.serious', 'wiz.serious.d', 'rounded-lg shadow-md'],
  ['clay', 'wiz.friendly', 'wiz.friendly.d', 'rounded-full shadow-[inset_0_-3px_0_rgb(0_0_0/.2)]'],
  ['outline', 'wiz.technical', 'wiz.technical.d', 'rounded-sm bg-transparent! border-2 border-primary-600'],
  ['aurora', 'wiz.expressive', 'wiz.expressive.d', 'rounded-lg bg-gradient-to-br from-primary-600 to-fuchsia-700'],
] as const;
const hues = [['255', '1'], ['277', '1'], ['305', '0.95'], ['10', '0.95'], ['30', '0.95'], ['75', '0.9'], ['160', '0.85'], ['195', '0.75']];
const radii = [['sharp', 'radius.sharp', 'rounded-sm'], ['normal', 'radius.normal', 'rounded-lg'], ['round', 'radius.round', 'rounded-2xl']] as const;
---
<dialog id="wizard" class="m-auto w-[min(460px,calc(100vw-1.5rem))] bg-transparent p-0" aria-labelledby="wiz-q">
  <div class="panel grid gap-5 p-5">
    <div class="flex items-center justify-between gap-3">
      <p class="text-xs font-medium text-[var(--muted)]" id="wiz-step">{t('wiz.step', { n: 1 })}</p>
      <form method="dialog"><button class="icon-btn" aria-label={t('detail.close')}><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button></form>
    </div>
    <div class="grid grid-cols-3 gap-1.5" aria-hidden="true"><span class="wiz-bar h-1 rounded-full"></span><span class="wiz-bar h-1 rounded-full"></span><span class="wiz-bar h-1 rounded-full"></span></div>
    <h2 id="wiz-q" class="text-lg font-semibold tracking-tight" data-q1={t('wiz.q1')} data-q2={t('wiz.q2')} data-q3={t('wiz.q3')}>{t('wiz.q1')}</h2>

    <div class="wiz-pane grid gap-2" data-pane-step="1">
      {kinds.map(([ui, name, desc, look]) => (
        <button type="button" class="wiz-opt" data-set-ui={ui} aria-pressed="false">
          <span class={`grid h-8 w-12 shrink-0 place-items-center bg-primary-600 ${look}`} aria-hidden="true"></span>
          <span class="grid text-left"><span class="font-medium">{t(name)}</span><span class="text-xs text-[var(--muted)]">{t(desc)}</span></span>
        </button>
      ))}
    </div>

    <div class="wiz-pane flex flex-wrap gap-3" data-pane-step="2" hidden>
      {hues.map(([h, c]) => <button type="button" class="wiz-hue size-10 rounded-full" style={`background:oklch(0.55 ${0.21 * +c} ${h})`} data-h={h} data-c={c} aria-pressed="false" aria-label={`${h}°`}></button>)}
    </div>

    <div class="wiz-pane grid gap-2" data-pane-step="3" hidden>
      {radii.map(([r, name, look]) => (
        <button type="button" class="wiz-opt" data-set-radius={r} aria-pressed="false">
          <span class={`h-8 w-12 shrink-0 border-2 border-primary-600 ${look}`} aria-hidden="true"></span>
          <span class="font-medium">{t(name)}</span>
        </button>
      ))}
    </div>

    <div class="flex justify-between gap-3">
      <button type="button" class="ui-btn ui-btn-outline" id="wiz-back">{t('wiz.back')}</button>
      <button type="button" class="ui-btn" id="wiz-next" data-next={t('wiz.next')} data-done={t('wiz.done')}>{t('wiz.next')}</button>
    </div>
  </div>
</dialog>
<style>
  .wiz-bar { background:var(--line-strong); }
  .wiz-bar.on { background:var(--color-primary-500); }
  .wiz-opt { display:flex; align-items:center; gap:.875rem; padding:.75rem; border-radius:.875rem; border:1px solid var(--line-strong); background:var(--surface); text-align:left; }
  .wiz-opt:hover { border-color:var(--color-primary-400); }
  .wiz-opt[aria-pressed="true"], .wiz-hue[aria-pressed="true"] { outline:2px solid var(--color-primary-500); outline-offset:2px; }
  .wiz-opt:focus-visible, .wiz-hue:focus-visible { outline:2px solid var(--fg); outline-offset:2px; }
</style>
<script>
  const dlg = document.getElementById('wizard') as HTMLDialogElement;
  const root = document.documentElement;
  const q = document.getElementById('wiz-q')!;
  const stepEl = document.getElementById('wiz-step')!;
  const next = document.getElementById('wiz-next') as HTMLButtonElement;
  const back = document.getElementById('wiz-back') as HTMLButtonElement;
  const stepTpl = stepEl.textContent!.replace('1', '{n}');
  let step = 1;
  function mark() {
    dlg.querySelectorAll<HTMLElement>('[data-set-ui]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setUi === root.dataset.ui)));
    const h = root.style.getPropertyValue('--h').trim() || '255';
    dlg.querySelectorAll<HTMLElement>('[data-h]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.h === h)));
    const r = root.dataset.radius ?? 'normal';
    dlg.querySelectorAll<HTMLElement>('[data-set-radius]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setRadius === r)));
  }
  function show(n: number) {
    step = n;
    dlg.querySelectorAll<HTMLElement>('[data-pane-step]').forEach((p) => { p.hidden = p.dataset.paneStep !== String(n); });
    dlg.querySelectorAll('.wiz-bar').forEach((b, i) => b.classList.toggle('on', i < n));
    q.textContent = q.dataset['q' + n] ?? '';
    stepEl.textContent = stepTpl.replace('{n}', String(n));
    back.hidden = n === 1;
    next.textContent = n === 3 ? next.dataset.done! : next.dataset.next!;
    mark();
  }
  dlg.addEventListener('click', (e) => {
    const el = e.target as HTMLElement;
    if (el === dlg) { dlg.close(); return; }
    const ui = el.closest<HTMLElement>('[data-set-ui]');
    if (ui) document.querySelector<HTMLElement>(`#styles [data-ui="${ui.dataset.setUi}"]`)?.click();
    const hue = el.closest<HTMLElement>('[data-h]');
    if (hue) {
      const sw = [...document.querySelectorAll<HTMLElement>('.swatch')].find((s) => s.style.getPropertyValue('--sh').trim() === hue.dataset.h);
      if (sw) sw.click(); else { root.style.setProperty('--h', hue.dataset.h!); root.style.setProperty('--c', hue.dataset.c!); try { localStorage.setItem('ui:h', hue.dataset.h!); localStorage.setItem('ui:c', hue.dataset.c!); } catch {} }
    }
    const rad = el.closest<HTMLElement>('[data-set-radius]');
    if (rad) {
      if (rad.dataset.setRadius === 'normal') delete root.dataset.radius; else root.dataset.radius = rad.dataset.setRadius!;
      try { localStorage.setItem('ui:radius', rad.dataset.setRadius!); } catch {}
    }
    if (ui || hue || rad) requestAnimationFrame(mark);
  });
  next.addEventListener('click', () => { if (step < 3) show(step + 1); else dlg.close(); });
  back.addEventListener('click', () => show(Math.max(1, step - 1)));
  document.querySelectorAll('[data-open-wizard]').forEach((b) => b.addEventListener('click', () => { show(1); dlg.showModal(); }));
</script>
```

## 2 · `src/components/Dock.astro`
Justo ANTES de `<button class="icon-btn" id="dark-toggle" …>` añade:
```astro
  <button type="button" class="ui-btn ui-btn-sm" data-open-wizard>{t('wiz.open')}</button>
```

## 3 · `src/layouts/Base.astro`
a) Junto a los imports de componentes: `import Wizard from '../components/Wizard.astro';`
b) Justo después de `<KeysDialog />`: `<Wizard />`

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
