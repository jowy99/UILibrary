/** Comportamiento común de la web: estilo, color, oscuro, buscador, copiar y menú lateral. */
import { useT } from '../i18n/ui';
const root = document.documentElement;
const t = useT(document.documentElement.lang === 'es' ? 'es' : 'en');
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const vt = (fn: () => void) =>
  'startViewTransition' in document && !reduced() ? document.startViewTransition(fn) : (fn(), undefined);

/* Indicador deslizante de los controles segmentados */
export function slide(seg: Element | null) {
  if (!seg) return;
  const on = seg.querySelector<HTMLElement>('[aria-pressed="true"],[aria-selected="true"]');
  const ind = seg.querySelector<HTMLElement>('.seg-ind');
  if (!on || !ind) return;
  ind.style.width = on.offsetWidth + 'px';
  ind.style.transform = `translateX(${on.offsetLeft}px)`;
}
export function select(seg: Element, btn: Element | null, attr: 'aria-pressed' | 'aria-selected') {
  seg.querySelectorAll(':scope > button').forEach((b) => b.setAttribute(attr, String(b === btn)));
  slide(seg);
}
const allSegs = () => document.querySelectorAll('.seg').forEach(slide);
addEventListener('load', allSegs);
addEventListener('resize', allSegs);
document.fonts?.ready.then(allSegs);

/* Preferencias guardadas: estilo, color y oscuro (el <head> ya las aplica antes de pintar) */
const save = (k: string, v: string) => localStorage.setItem('ui:' + k, v);

const styles = document.getElementById('styles');
if (styles) {
  select(styles, styles.querySelector(`[data-ui="${root.dataset.ui}"]`), 'aria-pressed');
  styles.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('button');
    if (!b) return;
    select(styles, b, 'aria-pressed');
    vt(() => { root.dataset.ui = b.dataset.ui!; });
    save('style', b.dataset.ui!);
    requestAnimationFrame(allSegs);
  });
}

const swatches = [...document.querySelectorAll<HTMLElement>('.swatch:not(.swatch-custom)')];
const markSwatch = () => {
  const h = root.style.getPropertyValue('--h').trim() || '255', c = root.style.getPropertyValue('--c').trim() || '1';
  swatches.forEach((s) => s.setAttribute('aria-pressed', String(s.style.getPropertyValue('--sh').trim() === h && s.style.getPropertyValue('--sc').trim() === c)));
};
export function setColor(h: string, c: string) {
  root.style.setProperty('--h', h); root.style.setProperty('--c', c);
  save('h', h); save('c', c); markSwatch(); renderSaved?.();
}
swatches.forEach((s) => s.addEventListener('click', () => setColor(s.style.getPropertyValue('--sh').trim(), s.style.getPropertyValue('--sc').trim())));
document.getElementById('custom-color')?.addEventListener('input', (e) => {
  const n = parseInt((e.target as HTMLInputElement).value.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  setColor(String((Math.round(h * 60 + 360) % 360 + 25) % 360), d < 0.1 ? '0.15' : '1');
});
markSwatch();

/* Colores guardados por la persona */
type Saved = { h: string; c: string };
const savedBox = document.getElementById('saved-colors');
const readSaved = (): Saved[] => { try { return JSON.parse(localStorage.getItem('ui:saved') || '[]'); } catch { return []; } };
function renderSaved() {
  if (!savedBox) return;
  const h = root.style.getPropertyValue('--h').trim() || '255', c = root.style.getPropertyValue('--c').trim() || '1';
  savedBox.innerHTML = '';
  readSaved().forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'swatch swatch-saved';
    b.style.setProperty('--sh', s.h); b.style.setProperty('--sc', s.c);
    b.setAttribute('aria-label', t('color.savedN', { n: i + 1 }));
    b.title = t('color.savedHint');
    b.setAttribute('aria-pressed', String(s.h === h && s.c === c));
    b.addEventListener('click', (e) => {
      if (e.shiftKey) { localStorage.setItem('ui:saved', JSON.stringify(readSaved().filter((_, j) => j !== i))); renderSaved(); return; }
      setColor(s.h, s.c); renderSaved();
    });
    savedBox.append(b);
  });
}
document.getElementById('save-color')?.addEventListener('click', () => {
  const h = root.style.getPropertyValue('--h').trim() || '255', c = root.style.getPropertyValue('--c').trim() || '1';
  const list = readSaved().filter((s) => !(s.h === h && s.c === c));
  list.push({ h, c });
  localStorage.setItem('ui:saved', JSON.stringify(list.slice(-6)));
  renderSaved();
  notify(t('toast.colorSaved'));
});
renderSaved();

document.getElementById('dark-toggle')?.addEventListener('click', () => {
  vt(() => root.classList.toggle('dark'));
  save('dark', root.classList.contains('dark') ? '1' : '0');
});

/* Aviso «Copied» */
const copied = document.getElementById('copied');
let copiedT: number | undefined;
export function copy(text: string, label: string) {
  navigator.clipboard?.writeText(text).catch(() => {});
  notify(t('toast.copied', { what: label }));
}
/** Aviso breve arriba, sin tocar el portapapeles */
export function notify(message: string) {
  const t = document.getElementById('copied-text');
  if (t) t.textContent = message;
  copied?.classList.add('show');
  clearTimeout(copiedT);
  copiedT = window.setTimeout(() => copied?.classList.remove('show'), 1800);
}

/* Buscador ⌘K: lista los componentes del menú */
const search = document.getElementById('search') as HTMLDialogElement | null;
const sInput = document.getElementById('search-input') as HTMLInputElement | null;
const sList = document.getElementById('search-list');
const links = [...document.querySelectorAll<HTMLAnchorElement>('.sidenav .toc-link')];
const docLinks = [...document.querySelectorAll<HTMLAnchorElement>('#sg-start .side-link')];
function renderSearch() {
  if (!sInput || !sList) return;
  const q = sInput.value.trim().toLowerCase();
  sList.innerHTML = '';
  const match = (a: HTMLAnchorElement) => (a.textContent ?? '').toLowerCase().includes(q);
  const groups: [string, HTMLAnchorElement[]][] = [[t('side.start'), docLinks.filter(match)], [t('nav.components'), links.filter(match)]];
  for (const [title, items] of groups) {
    if (!items.length) continue;
    const head = document.createElement('li');
    head.className = 'px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]';
    head.textContent = title;
    sList.append(head);
    items.forEach((a) => {
      const li = document.createElement('li');
      const name = a.querySelector('span')?.textContent ?? '';
      li.innerHTML = `<a href="${a.getAttribute('href')}" class="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--surface-2)] focus-visible:bg-[var(--surface-2)] focus-visible:outline-none">${name}</a>`;
      sList.append(li);
    });
  }
  if (!sList.children.length) {
    const li = document.createElement('li');
    li.className = 'px-3 py-6 text-center text-sm text-[var(--muted)]';
    li.textContent = t('search.none');
    sList.append(li);
  }
}
function openSearch() { if (!search || !sInput) return; sInput.value = ''; renderSearch(); search.showModal(); sInput.focus(); }
document.getElementById('open-search')?.addEventListener('click', openSearch);
addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); } });

/* Atajos de teclado (no actúan mientras se escribe o hay una ventana abierta) */
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
  const a = document.activeElement;
  if (a?.matches('input, textarea, select, [contenteditable="true"]') || document.querySelector('dialog[open]')) return;
  const inWidget = !!a?.closest('[role="tablist"], [role="radiogroup"], [role="menu"], [data-demo]');
  const click = (sel: string) => document.querySelector<HTMLElement>(sel)?.click();
  if (e.key === '/') { e.preventDefault(); openSearch(); }
  else if (e.key === '?') { e.preventDefault(); document.querySelector<HTMLDialogElement>('#keys')?.showModal(); }
  else if (e.key === 'd' || e.key === 'D') click('#dark-toggle');
  else if (e.key === 'ArrowLeft' && !inWidget) click('.doc-pn-link:not(.doc-pn-next)');
  else if (e.key === 'ArrowRight' && !inWidget) click('.doc-pn-next');
  else if ((e.key === 'c' || e.key === 'C') && a?.classList.contains('card')) a.querySelector<HTMLElement>('.card-copy:not(.card-share):not(.card-fav)')?.click();
});
document.querySelectorAll('[data-open-keys]').forEach((b) => b.addEventListener('click', () => document.querySelector<HTMLDialogElement>('#keys')?.showModal()));
document.getElementById('keys')?.addEventListener('click', (e) => { const d = e.currentTarget as HTMLDialogElement; if (e.target === d) d.close(); });
sInput?.addEventListener('input', renderSearch);
sInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') sList?.querySelector('a')?.click(); });
search?.addEventListener('click', (e) => { if (e.target === search) search.close(); });

/* Menú lateral: plegar grupos y filtrar */
document.querySelectorAll('.side-head').forEach((h) => h.addEventListener('click', () =>
  h.setAttribute('aria-expanded', String(h.getAttribute('aria-expanded') !== 'true'))));
const sideFilter = document.querySelector<HTMLInputElement>('[data-side-filter]');
sideFilter?.addEventListener('input', () => {
  const q = sideFilter.value.trim().toLowerCase();
  let any = false;
  document.querySelectorAll<HTMLElement>('.side-group').forEach((g) => {
    let n = 0;
    g.querySelectorAll<HTMLElement>('.side-link').forEach((a) => { const ok = a.textContent!.toLowerCase().includes(q); a.hidden = !ok; if (ok) n++; });
    g.hidden = n === 0; if (n) any = true;
    if (q) g.querySelector('.side-head')?.setAttribute('aria-expanded', 'true');
  });
  const empty = document.querySelector<HTMLElement>('.side-empty');
  if (empty) empty.hidden = any;
});
document.querySelector('.sidenav .toc-link[aria-current="true"]')?.scrollIntoView({ block: 'nearest' });

/* Foco de luz de las tarjetas: como mucho un cálculo por fotograma */
let spotRaf = 0;
addEventListener('pointermove', (e) => {
  if (spotRaf) return;
  spotRaf = requestAnimationFrame(() => {
    spotRaf = 0;
    const c = (e.target as Element)?.closest?.<HTMLElement>('.card');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  });
}, { passive: true });

/* Favoritos (se guardan en este navegador) */
const FAV_KEY = 'ui:favs';
export function getFavs(): string[] {
  try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch { return []; }
}
function renderFavCount() {
  const n = getFavs().length;
  document.querySelectorAll<HTMLElement>('[data-fav-count]').forEach((el) => { el.textContent = String(n); });
}
export function toggleFav(key: string): boolean {
  const list = getFavs();
  const i = list.indexOf(key);
  if (i >= 0) list.splice(i, 1); else list.push(key);
  try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch {}
  renderFavCount();
  return i < 0;
}
renderFavCount();

// Menú móvil (<1024 px): el botón de la cabecera abre el panel lateral.
{
  const btn = document.getElementById('open-menu');
  const set = (open: boolean) => {
    document.documentElement.classList.toggle('menu-open', open);
    btn?.setAttribute('aria-expanded', String(open));
  };
  btn?.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  document.querySelector('[data-side-search]')?.addEventListener('click', () => { set(false); document.getElementById('open-search')?.click(); });
  document.getElementById('side-nav')?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) set(false); });
}
