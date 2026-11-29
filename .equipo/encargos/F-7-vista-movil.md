# F-7 · Vista en tamaño móvil en el detalle de una variante

Toca SOLO: `src/components/DetailDialog.astro`, `src/pages/components/[slug].astro`, `src/styles/site.css`
Lee como mucho esos tres. Respuesta en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
Un botón «Móvil» junto a «Copiar código». Al activarlo, la vista previa se muestra dentro de un `<iframe>` de 375 px (así se aplican las reglas de móvil de verdad), con marco de teléfono. Al desactivarlo, vuelve a lo de siempre.

## 1 · `src/components/DetailDialog.astro`
Justo ANTES de `<button class="ui-btn ui-btn-sm ml-auto" id="d-copy">`, añade:
```astro
<button type="button" class="ui-btn ui-btn-sm ui-btn-outline ml-auto" id="d-mobile" aria-pressed="false">
  <svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="6" y="2.5" width="8" height="15" rx="2"/><path d="M9 15h2"/></svg>
  {t('detail.mobile')}
</button>
```
y en el botón `id="d-copy"` quita `ml-auto` (queda `class="ui-btn ui-btn-sm"`).

## 2 · `src/pages/components/[slug].astro` (script)
a) Justo ANTES de la línea `/* Detalle: solo la tarjeta pulsada se transforma en la ventana */`, añade:
```ts
  const dStage = document.getElementById('d-stage')!;
  const dMobile = document.getElementById('d-mobile')!;
  let mobile = false;
  function renderStage() {
    if (!current) return;
    const html = current.querySelector('.card-stage')!.innerHTML;
    if (!mobile) { dStage.innerHTML = html; return; }
    const css = [...document.querySelectorAll('link[rel="stylesheet"], style')].map((n) => n.outerHTML).join('');
    const r = document.documentElement;
    const doc = `<!doctype html><html lang="${r.lang}" class="${r.className}" data-ui="${r.dataset.ui ?? 'minimal'}" style="${r.getAttribute('style') ?? ''}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${css}</head><body style="margin:0;min-height:100vh;display:grid;place-items:center;padding:16px;background:var(--bg);color:var(--fg)">${html}</body></html>`;
    const f = document.createElement('iframe');
    f.className = 'd-phone';
    f.title = tr('detail.mobile');
    f.srcdoc = doc;
    dStage.replaceChildren(f);
  }
  dMobile.addEventListener('click', () => { mobile = !mobile; dMobile.setAttribute('aria-pressed', String(mobile)); renderStage(); });
  new MutationObserver(() => { if (mobile) renderStage(); }).observe(root, { attributes: true, attributeFilter: ['data-ui', 'class', 'style'] });
```
b) En `openDetail`, sustituye la línea
`    document.getElementById('d-stage')!.innerHTML = card.querySelector('.card-stage')!.innerHTML;`
por
`    renderStage();`
(`current = card` ya está asignado antes; no lo muevas.)

## 3 · `src/styles/site.css`
Al FINAL añade:
```css
.d-phone { width:375px; max-width:100%; height:min(600px, 70dvh); border:8px solid var(--fg); border-radius:2rem; background:var(--bg); }
#d-mobile[aria-pressed="true"] { border-color:var(--color-primary-500); color:var(--color-primary-600); }
.dark #d-mobile[aria-pressed="true"] { color:var(--color-primary-400); }
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
