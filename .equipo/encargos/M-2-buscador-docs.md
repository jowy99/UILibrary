# M-2 · El buscador ⌘K también encuentra las docs

Toca SOLO: `src/scripts/site.ts`
Lee como mucho `src/scripts/site.ts` (líneas 1-20 y 115-140). Respuesta en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
- `site.ts` ya tiene `t` (de `useT`) arriba; úsalo. Claves: `side.start`, `nav.components`, `search.none`.
- Las docs son los enlaces `.side-link` dentro de `#sg-start` del menú lateral; los componentes, los `.sidenav .toc-link` de siempre.

## Haz
1. Debajo de `const links = [...document.querySelectorAll<HTMLAnchorElement>('.sidenav .toc-link')];` añade:
```ts
const docLinks = [...document.querySelectorAll<HTMLAnchorElement>('#sg-start .side-link')];
```
2. Sustituye la función `renderSearch` entera por exactamente:
```ts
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
```
Nada más.

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
