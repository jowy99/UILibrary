import { useT } from '../i18n/ui';
const tr = useT(document.documentElement.lang === 'es' ? 'es' : 'en');
import { select, vt } from './site';

const grid = document.getElementById('cat-grid')!;
const cards = [...grid.querySelectorAll<HTMLElement>('.card')];
const q = document.getElementById('cat-q') as HTMLInputElement;
const catNav = document.getElementById('cat-filter')!;
const typeNav = document.getElementById('type-filter')!;
const sort = document.getElementById('cat-sort') as HTMLSelectElement;
const count = document.getElementById('cat-count')!;
const empty = document.getElementById('cat-empty')!;
const state = { q: '', cat: 'all', type: 'all', sort: 'category' };

function fromUrl() {
  const p = new URLSearchParams(location.search);
  state.q = p.get('q') ?? ''; state.cat = p.get('cat') ?? 'all'; state.type = p.get('type') ?? 'all'; state.sort = p.get('sort') ?? 'category';
  q.value = state.q; sort.value = state.sort;
  select(catNav, catNav.querySelector(`[data-v="${state.cat}"]`), 'aria-pressed');
  select(typeNav, typeNav.querySelector(`[data-v="${state.type}"]`), 'aria-pressed');
}
function toUrl() {
  const p = new URLSearchParams();
  if (state.q) p.set('q', state.q);
  if (state.cat !== 'all') p.set('cat', state.cat);
  if (state.type !== 'all') p.set('type', state.type);
  if (state.sort !== 'category') p.set('sort', state.sort);
  history.replaceState(null, '', p.size ? `?${p}` : location.pathname);
}
function apply(animate = true) {
  const words = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const run = () => {
    let shown = 0;
    cards.forEach((c) => {
      const ok = (state.cat === 'all' || c.dataset.cat === state.cat)
        && (state.type === 'all' || c.dataset.type === state.type)
        && words.every((w) => c.dataset.text!.includes(w));
      c.hidden = !ok; if (ok) shown++;
    });
    const key = (c: HTMLElement) => state.sort === 'az' ? c.dataset.name! : state.sort === 'variants' ? String(999 - Number(c.dataset.variants)).padStart(3, '0') : c.dataset.order!.padStart(3, '0');
    [...cards].sort((a, b) => key(a).localeCompare(key(b))).forEach((c) => grid.append(c));
    count.textContent = tr('cat.count', { shown, total: cards.length });
    empty.hidden = shown > 0;
  };
  if (!animate) return run();
  cards.forEach((c, i) => { c.style.viewTransitionName = `cat-${i}`; });
  const t = vt(run);
  const clear = () => cards.forEach((c) => { c.style.viewTransitionName = ''; });
  t ? t.finished.finally(clear) : clear();
}

let typing: number | undefined;
q.addEventListener('input', () => { clearTimeout(typing); typing = window.setTimeout(() => { state.q = q.value; toUrl(); apply(); }, 150); });
catNav.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return; select(catNav, b, 'aria-pressed'); state.cat = b.dataset.v!; toUrl(); apply(); });
typeNav.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('button'); if (!b) return; select(typeNav, b, 'aria-pressed'); state.type = b.dataset.v!; toUrl(); apply(); });
sort.addEventListener('change', () => { state.sort = sort.value; toUrl(); apply(); });
document.getElementById('cat-clear')!.addEventListener('click', () => { history.replaceState(null, '', location.pathname); fromUrl(); apply(); });
addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); q.focus(); } });

fromUrl();
apply(false);
