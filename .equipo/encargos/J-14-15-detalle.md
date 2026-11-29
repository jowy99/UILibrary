# J-14/15 · Detalle: fondo a elegir y «Copiar sin tema»

Toca SOLO: `src/components/DetailDialog.astro`, `src/pages/components/[slug].astro`, `src/styles/site.css`. Lee solo lo necesario. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/components/DetailDialog.astro`
a) Sustituye `<div class="relative grid min-h-72 place-items-center border-b border-[var(--line)] p-8" id="d-stage"></div>` por:
```astro
<div class="relative border-b border-[var(--line)]">
  <div class="grid min-h-72 place-items-center p-8" id="d-stage" data-bg="default"></div>
  <div class="d-bgs absolute top-3 right-3 flex gap-1.5" role="group" aria-label={t('detail.bg')}>
    <button type="button" class="d-bg" data-bg="default" aria-pressed="true" aria-label={t('bg.default')}></button>
    <button type="button" class="d-bg" data-bg="light" aria-pressed="false" aria-label={t('bg.light')}></button>
    <button type="button" class="d-bg" data-bg="dark" aria-pressed="false" aria-label={t('bg.dark')}></button>
    <button type="button" class="d-bg" data-bg="color" aria-pressed="false" aria-label={t('bg.color')}></button>
    <button type="button" class="d-bg" data-bg="image" aria-pressed="false" aria-label={t('bg.image')}></button>
  </div>
</div>
```
b) En la fila de botones (`<div class="flex items-center gap-2 px-4 pt-3">`), cambia esa clase por `flex flex-wrap items-center gap-2 px-4 pt-3`.
c) Justo ANTES de `<button class="ui-btn ui-btn-sm" id="d-copy">`, añade:
```astro
<button type="button" class="ui-btn ui-btn-sm ui-btn-outline" id="d-copy-raw" title={t('detail.copyRawHint')}>{t('detail.copyRaw')}</button>
```

## 2 · `src/styles/site.css` (al FINAL)
```css
.d-bg { width:1.5rem; height:1.5rem; border-radius:.5rem; border:1px solid var(--line-strong); cursor:pointer; }
.d-bg[aria-pressed="true"] { outline:2px solid var(--color-primary-500); outline-offset:2px; }
.d-bg:focus-visible { outline:2px solid var(--fg); outline-offset:2px; }
.d-bg[data-bg="default"] { background:var(--bg); }
.d-bg[data-bg="light"] { background:#ffffff; }
.d-bg[data-bg="dark"] { background:#0c0a09; }
.d-bg[data-bg="color"] { background:var(--color-primary-600); }
.d-bg[data-bg="image"], #d-stage[data-bg="image"] { background:linear-gradient(135deg, #f97316, #db2777 45%, #7c3aed); }
#d-stage[data-bg="light"] { background:#ffffff; }
#d-stage[data-bg="dark"] { background:#0c0a09; }
#d-stage[data-bg="color"] { background:var(--color-primary-600); }
```

## 3 · `src/pages/components/[slug].astro` (script)
a) Justo DESPUÉS de la línea `dMobile.addEventListener('click', …);`, añade:
```ts
  const bgs = [...document.querySelectorAll<HTMLButtonElement>('.d-bg')];
  bgs.forEach((b) => b.addEventListener('click', () => {
    dStage.dataset.bg = b.dataset.bg!;
    dStage.classList.toggle('dark', b.dataset.bg === 'dark');
    bgs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
```
b) Justo DESPUÉS de la línea `document.getElementById('d-copy')!.addEventListener('click', …);`, añade:
```ts
  const STEPS: Record<string, [number, number]> = { '50': [0.97, 0.02], '100': [0.93, 0.04], '200': [0.88, 0.08], '300': [0.8, 0.12], '400': [0.7, 0.16], '500': [0.62, 0.19], '600': [0.55, 0.21], '700': [0.48, 0.19], '800': [0.4, 0.15], '900': [0.33, 0.12], '950': [0.25, 0.09] };
  function withoutTheme(code: string) {
    const h = root.style.getPropertyValue('--h').trim() || '255';
    const c = Number(root.style.getPropertyValue('--c').trim() || '1');
    return code.replace(/\b(bg|text|border|ring|outline|from|via|to|fill|stroke|shadow|accent|caret|decoration|divide|placeholder)-primary-(50|100|200|300|400|500|600|700|800|900|950)\b/g,
      (_, p: string, k: string) => `${p}-[oklch(${STEPS[k][0]}_${(STEPS[k][1] * c).toFixed(3)}_${h})]`);
  }
  document.getElementById('d-copy-raw')!.addEventListener('click', () => current && copy(withoutTheme(source(current)), `${current.dataset.name} · ${label()}`));
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
