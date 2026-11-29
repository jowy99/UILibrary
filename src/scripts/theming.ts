const out = document.querySelector<HTMLElement>('[data-theme-snippet]');
const steps: [string, number, number][] = [
  ['50', 0.97, 0.02], ['100', 0.93, 0.04], ['200', 0.88, 0.08], ['300', 0.80, 0.12], ['400', 0.70, 0.16],
  ['500', 0.62, 0.19], ['600', 0.55, 0.21], ['700', 0.48, 0.19], ['800', 0.40, 0.15], ['900', 0.33, 0.12], ['950', 0.25, 0.09],
];
function render() {
  if (!out) return;
  const r = document.documentElement.style;
  const h = r.getPropertyValue('--h').trim() || '277', c = Number(r.getPropertyValue('--c').trim() || '1');
  const lines = steps.map(([k, l, ch]) => `  --color-primary-${k}: oklch(${l} ${(ch * c).toFixed(3)} ${h});`);
  out.textContent = `@custom-variant dark (&:where(.dark, .dark *));\n\n@theme {\n${lines.join('\n')}\n}`;
}
render();
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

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
