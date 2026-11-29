# M-6 · Menú lateral en árbol

Toca SOLO: `src/components/Sidebar.astro`, `src/styles/site.css`. Lee solo lo necesario. Respuesta en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
Títulos de sección en negrita normal (no mayúsculas), con un icono de la categoría en un cuadradito de color y el número de componentes a la derecha; la flecha de plegar pasa al final. Los componentes, sin icono, en gris, colgando de una línea guía vertical. El activo se marca en el color principal con un trazo sobre la línea.

## 1 · `src/components/Sidebar.astro`
a) Debajo de `const star = …;` añade:
```ts
const catIcons: Record<string, string> = {
  start: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H16v12H5.5A1.5 1.5 0 0 0 4 16.5zM4 16.5A1.5 1.5 0 0 0 5.5 18H16"/>',
  basics: '<rect x="4" y="4" width="12" height="12" rx="3"/>',
  forms: '<rect x="3" y="5" width="14" height="10" rx="2"/><path d="M6 10h5"/>',
  navigation: '<path d="M3 10h14M12 5l5 5-5 5"/>',
  feedback: '<path d="M4 5h12v8H9l-4 3v-3H4z"/>',
  data: '<path d="M4 16V9M10 16V4M16 16v-5"/>',
  marketing: '<path d="M3 10V4h6l8 8-6 6z"/>',
  blocks: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="14" height="6" rx="1"/>',
};
```
b) Botón de «Primeros pasos»: sustituye
`<button class="side-head" aria-expanded="true" aria-controls="sg-start"><Fragment set:html={chev} />{t('side.start')}</button>`
por
`<button class="side-head" aria-expanded="true" aria-controls="sg-start"><span class="side-hi" aria-hidden="true"><Fragment set:html={svg(catIcons.start)} /></span>{t('side.start')}<span class="side-hcount">{start.length}</span><Fragment set:html={chev} /></button>`
c) Enlaces de «Primeros pasos»: quita `<Fragment set:html={svg(l.icon)} />` (deja el `<span>` del nombre).
d) Botón de cada categoría: sustituye
`<button class="side-head" aria-expanded="true" aria-controls={`sg-${g.id}`}><Fragment set:html={chev} />{t(('cat.' + g.id) as 'cat.basics')}</button>`
por
`<button class="side-head" aria-expanded="true" aria-controls={`sg-${g.id}`}><span class="side-hi" aria-hidden="true"><Fragment set:html={svg(catIcons[g.id] ?? '')} /></span>{t(('cat.' + g.id) as 'cat.basics')}<span class="side-hcount">{g.items.length}</span><Fragment set:html={chev} /></button>`
e) Enlaces de componentes: quita `<Fragment set:html={svg(c.icon)} />` (deja nombre, marca de nuevo y contador).
(El enlace de Favoritos NO se toca: conserva su icono.)

## 2 · `src/styles/site.css` (al FINAL, exactamente)
```css
/* ---------- Menú en árbol ---------- */
.side-group + .side-group { margin-top:.5rem; }
.side-head { gap:.55rem; padding:.45rem .5rem; font-size:.8125rem; font-weight:600; letter-spacing:0; text-transform:none; color:var(--fg); border-radius:.55rem; }
.side-head:hover { color:var(--fg); background:var(--surface-2); }
.side-hi { display:grid; place-items:center; width:1.375rem; height:1.375rem; flex:none; border-radius:.45rem; background:color-mix(in oklch, var(--color-primary-500) 14%, transparent); color:var(--color-primary-600); }
.dark .side-hi { color:var(--color-primary-400); }
.side-hi .side-ico { width:.85rem; height:.85rem; opacity:1; }
.side-hcount { margin-left:auto; font-size:.6875rem; font-weight:500; color:var(--muted); font-variant-numeric:tabular-nums; }
.side-head .side-chev { color:var(--muted); }
.side-list > div { margin:.15rem 0 .25rem 1.18rem; padding-left:.5rem; border-left:1px solid var(--line-strong); }
.side-list .side-link { margin-left:-.5rem; padding:.32rem .6rem .32rem .95rem; border-radius:0 .55rem .55rem 0; }
.side-list .side-link[aria-current="true"] { background:transparent; color:var(--color-primary-600); }
.dark .side-list .side-link[aria-current="true"] { color:var(--color-primary-400); }
.side-list .side-link[aria-current="true"]::before { left:-1px; top:.3rem; bottom:.3rem; width:2px; }
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
