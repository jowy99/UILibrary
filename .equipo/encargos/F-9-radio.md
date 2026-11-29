# F-9 · Elegir el radio de las esquinas en Temas

Toca SOLO: `src/styles/global.css`, `src/scripts/theming.ts`, `src/pages/docs/[page].astro`
Lee como mucho esos tres. Respuesta en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
Tres opciones: Rectas (`sharp`), Normales (`normal`, el valor por defecto) y Redondas (`round`). Se guarda en `localStorage` como `ui:radius` y se aplica como `data-radius` en `<html>` (eso ya lo hace `Base.astro`). Cambia las variables `--radius-*` de Tailwind, así que cambian a la vez la web, las vistas previas y el código del tema.

## 1 · `src/styles/global.css`
Al FINAL añade:
```css
html[data-radius="sharp"] { --radius-xs:.0625rem; --radius-sm:.125rem; --radius-md:.125rem; --radius-lg:.125rem; --radius-xl:.1875rem; --radius-2xl:.25rem; --radius-3xl:.25rem; }
html[data-radius="round"] { --radius-xs:.25rem; --radius-sm:.375rem; --radius-md:.625rem; --radius-lg:.875rem; --radius-xl:1.125rem; --radius-2xl:1.5rem; --radius-3xl:2rem; }
```

## 2 · `src/scripts/theming.ts`
a) En `render()`, sustituye la línea que asigna `out.textContent = …` por:
```ts
  const radius: Record<string, string[]> = {
    sharp: ['--radius-sm: 0.125rem;', '--radius-md: 0.125rem;', '--radius-lg: 0.125rem;', '--radius-xl: 0.1875rem;', '--radius-2xl: 0.25rem;'],
    round: ['--radius-sm: 0.375rem;', '--radius-md: 0.625rem;', '--radius-lg: 0.875rem;', '--radius-xl: 1.125rem;', '--radius-2xl: 1.5rem;'],
  };
  const extra = (radius[document.documentElement.dataset.radius ?? ''] ?? []).map((l) => `  ${l}`);
  out.textContent = `@custom-variant dark (&:where(.dark, .dark *));\n\n@theme {\n${[...lines, ...extra].join('\n')}\n}`;
```
b) En las DOS líneas `new MutationObserver(…).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });`, cambia `['style']` por `['style', 'data-radius']`.
c) Al FINAL del archivo añade:
```ts
const radiusBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-radius-set]')];
function markRadius() {
  const v = document.documentElement.dataset.radius ?? 'normal';
  radiusBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.radiusSet === v)));
}
radiusBtns.forEach((b) => b.addEventListener('click', () => {
  const v = b.dataset.radiusSet!;
  if (v === 'normal') delete document.documentElement.dataset.radius; else document.documentElement.dataset.radius = v;
  try { localStorage.setItem('ui:radius', v); } catch {}
  markRadius();
}));
markRadius();
```

## 3 · `src/pages/docs/[page].astro`
En la página `theming`, dentro de `<div class="card grid gap-5 p-5">`, justo DESPUÉS del `</label>` del control de tono, añade:
```astro
<div class="flex flex-wrap items-center gap-4 text-sm">
  <span class="font-medium">{t('theme.radius')}</span>
  <div class="seg" role="group" aria-label={t('theme.radius')}>
    <button type="button" aria-pressed="false" data-radius-set="sharp">{t('radius.sharp')}</button>
    <button type="button" aria-pressed="true" data-radius-set="normal">{t('radius.normal')}</button>
    <button type="button" aria-pressed="false" data-radius-set="round">{t('radius.round')}</button>
  </div>
</div>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
