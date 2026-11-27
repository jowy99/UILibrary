# F0-F · Menú lateral mejorado en la galería

Toca SOLO: `docs/direcciones/d-galeria.html`
Lee como mucho: ese archivo, líneas 240-325 (CSS del menú y su marcado) y 805-813 (final del script).
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)

### 1 · CSS
Borra las 3 líneas que empiezan por `.sidenav h3 {`, `.sidenav h3:first-child {` y `.sidenav .toc-link {` (líneas 247-249) y pon en su lugar, tal cual:

```css
.side-filter { position:relative; display:flex; align-items:center; margin:0 .25rem 1rem; }
.side-filter svg { position:absolute; left:.65rem; width:.95rem; height:.95rem; color:var(--muted); pointer-events:none; }
.side-filter input { width:100%; height:2.1rem; padding:0 .7rem 0 2rem; font-size:.8125rem; border-radius:.65rem; border:1px solid var(--line-strong); background:var(--surface); color:var(--fg); }
.side-filter input:focus { outline:none; border-color:var(--color-primary-500); box-shadow:0 0 0 3px color-mix(in oklch, var(--color-primary-500) 22%, transparent); }
.side-group + .side-group { margin-top:.75rem; }
.side-head { display:flex; align-items:center; gap:.35rem; width:100%; padding:.35rem .5rem; font-size:.6875rem; font-weight:600; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); border-radius:.5rem; }
.side-head:hover { color:var(--fg); }
.side-head:focus-visible { outline:2px solid var(--color-primary-500); outline-offset:1px; }
.side-chev { width:.9rem; height:.9rem; transition: transform .2s; }
.side-head[aria-expanded="false"] .side-chev { transform: rotate(-90deg); }
.side-list { display:grid; grid-template-rows:1fr; transition: grid-template-rows .25s cubic-bezier(.2,.8,.2,1); }
.side-list > div { min-height:0; overflow:hidden; }
.side-head[aria-expanded="false"] + .side-list { grid-template-rows:0fr; }
.side-link { position:relative; display:flex; align-items:center; gap:.6rem; padding:.4rem .6rem .4rem .75rem; margin-top:1px; border-radius:.55rem; font-size:.8125rem; color:var(--muted); transition: color .15s, background-color .15s; }
.side-link:hover { color:var(--fg); background:var(--surface-2); }
.side-link[hidden], .side-group[hidden] { display:none; }
.side-ico { width:1rem; height:1rem; flex:none; opacity:.8; }
.side-count { margin-left:auto; font-size:.6875rem; font-variant-numeric: tabular-nums; color:var(--muted); }
.side-link[aria-current="true"] { color:var(--fg); font-weight:600; box-shadow:none; background: color-mix(in oklch, var(--color-primary-500) 10%, transparent); }
.side-link[aria-current="true"]::before { content:""; position:absolute; left:0; top:.45rem; bottom:.45rem; width:3px; border-radius:3px; background:var(--color-primary-500); }
.side-link[aria-current="true"] .side-ico { color:var(--color-primary-600); opacity:1; }
.side-empty { padding:.5rem .75rem; font-size:.8125rem; color:var(--muted); }
```

### 2 · Marcado
Sustituye TODO el bloque `<nav class="sidenav" …> … </nav>` (líneas 300-321) por uno nuevo con esta estructura:

```html
  <nav class="sidenav" aria-label="Components (sidebar)">
    <label class="side-filter"><SVG-BUSCAR><span class="sr-only">Filter components</span><input type="search" placeholder="Filter…" autocomplete="off" data-side-filter></label>
    (un bloque side-group por grupo, ver abajo)
    <p class="side-empty" hidden>No components found.</p>
  </nav>
```

Cada grupo (`N` = 0, 1, 2, 3, 4 en orden):

```html
    <div class="side-group">
      <button class="side-head" aria-expanded="true" aria-controls="sg-N"><SVG-FLECHA>TÍTULO</button>
      <div class="side-list" id="sg-N"><div>
        (enlaces)
      </div></div>
    </div>
```

Cada enlace de componente (clases `toc-link side-link`; el `href` es el que ya tenía ese componente en el menú actual):

```html
        <a href="HREF" class="toc-link side-link"><SVG-ICONO><span>NOMBRE</span><span class="side-count">CUENTA</span></a>
```

Los 3 enlaces de «Getting started» llevan SOLO `class="side-link"`, `href="#"` y NO llevan `side-count`.

| Grupo | Título | Enlaces (NOMBRE · CUENTA · ICONO) |
|---|---|---|
| 0 | Getting started | Introduction · — · `<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H16v12H5.5A1.5 1.5 0 0 0 4 16.5zM4 16.5A1.5 1.5 0 0 0 5.5 18H16"/>` ; Installation · — · `<path d="M10 3v9m-4-4 4 4 4-4M4 15v2h12v-2"/>` ; Theming · — · `<circle cx="10" cy="10" r="7"/><path d="M10 3v14"/>` |
| 1 | Basics | Button · 14 · `<rect x="3" y="6" width="14" height="8" rx="3"/>` ; Badge · 4 · `<rect x="4" y="7.5" width="12" height="5" rx="2.5"/>` ; Input · 3 · `<rect x="3" y="6" width="14" height="8" rx="1.5"/><path d="M6 9v2"/>` ; Card · 2 · `<rect x="4" y="3" width="12" height="14" rx="2"/><path d="M4 9h12"/>` |
| 2 | Forms | Select · 2 · `<rect x="3" y="6" width="14" height="8" rx="1.5"/><path d="m11.5 9 1.5 1.5L14.5 9"/>` ; Checkbox · 3 · `<rect x="4" y="4" width="12" height="12" rx="3"/><path d="m7 10 2 2 4-4"/>` ; Switch · 2 · `<rect x="2.5" y="6" width="15" height="8" rx="4"/><circle cx="13.5" cy="10" r="2"/>` ; Textarea · 2 · `<rect x="3" y="4" width="14" height="12" rx="1.5"/><path d="M6 8h8M6 11h5"/>` ; Login form · 1 · `<rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V7a3 3 0 0 1 6 0v2"/>` |
| 3 | Navigation | Navbar · 2 · `<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 8h14"/>` ; Tabs · 3 · `<path d="M3 8h14v8H3zM3 8V5h5v3"/>` ; Breadcrumb · 2 · `<path d="m5 6 3 4-3 4m5-8 3 4-3 4"/>` |
| 4 | Feedback | Alert · 4 · `<path d="M10 3 2.5 16h15z"/><path d="M10 8v3.5M10 13.5v.5"/>` ; Modal · 2 · `<rect x="3" y="3" width="14" height="14" rx="2"/><rect x="6" y="7" width="8" height="6" rx="1"/>` ; Toast · 3 · `<rect x="3" y="11" width="14" height="6" rx="2"/><path d="M6 14h6"/>` ; Tooltip · 2 · `<path d="M4 4h12v8h-4l-2 3-2-3H4z"/>` |

`<SVG-ICONO>` = `<svg class="side-ico" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">ICONO</svg>`
`<SVG-FLECHA>` = `<svg class="side-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m7 8 3 3 3-3"/></svg>`
`<SVG-BUSCAR>` = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>`

### 3 · Script
Justo antes de la última línea `</script>` del archivo, pega tal cual:

```js
/* Menú lateral: plegar grupos y filtrar */
document.querySelectorAll('.side-head').forEach(h => h.addEventListener('click', () =>
  h.setAttribute('aria-expanded', h.getAttribute('aria-expanded') !== 'true')));
const sideFilter = document.querySelector('[data-side-filter]');
sideFilter?.addEventListener('input', () => {
  const q = sideFilter.value.trim().toLowerCase();
  let any = false;
  document.querySelectorAll('.side-group').forEach(g => {
    let n = 0;
    g.querySelectorAll('.side-link').forEach(a => { const ok = a.textContent.toLowerCase().includes(q); a.hidden = !ok; if (ok) n++; });
    g.hidden = n === 0; if (n) any = true;
    if (q) g.querySelector('.side-head').setAttribute('aria-expanded', 'true');
  });
  document.querySelector('.side-empty').hidden = any;
});
```

## No hagas

Tocar nada más (ni otras reglas CSS, ni la fila de enlaces de arriba, ni otro JS). Commits, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

Que haya 5 `class="side-group"`, 16 `class="toc-link side-link"`, 3 enlaces solo `class="side-link"`, 0 `.sidenav h3`, y prueba en navegador de plegar, filtrar y marcar (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
