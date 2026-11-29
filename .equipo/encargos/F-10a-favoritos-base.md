# F-10a · Favoritos: guardado, enlace en el menú y estilos

Toca SOLO: `src/scripts/site.ts`, `src/components/Sidebar.astro`, `src/styles/site.css`
Lee como mucho esos tres. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/scripts/site.ts`
Al FINAL del archivo añade exactamente:
```ts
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
```

## 2 · `src/components/Sidebar.astro`
a) En el frontmatter, debajo de `const chev = …;`, añade:
`const star = '<path d="m10 2.8 2.2 4.5 5 .7-3.6 3.5.9 4.9L10 14.1l-4.5 2.3.9-4.9L2.8 8l5-.7z"/>';`
b) Justo DESPUÉS del `</label>` del filtro (línea 22), añade:
```astro
  <a href={localize(lang, '/favorites')} class="side-link side-fav" aria-current={active === '/favorites' ? 'true' : undefined}><Fragment set:html={svg(star)} /><span>{t('fav.title')}</span><span class="side-count" data-fav-count>0</span></a>
```

## 3 · `src/styles/site.css`
Al FINAL añade:
```css
.side-fav { margin:0 0 1rem; }
.card-copy.card-fav { right:5.5rem; }
.card-fav[aria-pressed="true"] { opacity:1; transform:none; color:var(--color-primary-500); }
.card-fav[aria-pressed="true"] svg { fill:currentColor; }
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
