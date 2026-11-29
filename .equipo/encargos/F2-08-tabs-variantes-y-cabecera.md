# F2-08 · Dos variantes nuevas de Tabs y cabecera alineada en pantallas grandes

Toca SOLO: `registry/tabs.json`, `registry/tabs.html`, `src/styles/site.css`
Lee como mucho esos tres archivos (de `site.css`, solo líneas 270-282).
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.
No tienes consola: no ejecutes nada.

## 1 · `src/styles/site.css`
Dentro del `@media (min-width:1024px)` de «Navegación lateral», justo debajo de la línea que empieza por `.nav-side main.relative {`, añade:
```css
  .nav-side header > div { max-width:none; }
```

## 2 · `registry/tabs.json`
Añade al final de `groups` (mantén el formato de una línea por grupo):
```json
{ "id": "icons", "title": "With icons", "description": "An icon before each label." },
{ "id": "fill", "title": "Full width", "description": "Tabs share the width of their container." }
```

## 3 · `registry/tabs.html`
Al final del archivo, después del `</variant>` existente, añade DOS copias completas del bloque `<variant id="basic" …> … </variant>` (con sus 4 partes: `<preview>`, `<react>`, `<vue>`, `<html>`), cambiando solo lo que se indica. Todo lo demás, idéntico (textos, teclado, aria, script).

### Copia A · `<variant id="icons" name="With icons" group="icons" full>`
Iconos (uno por pestaña, un solo `path` cada uno):
- Overview: `M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z`
- Activity: `M2 10h3l2-5 4 10 2-5h5`
- Settings: `M4 6h12M4 14h12M8 4v4M12 12v4`

En `<preview>` y `<html>`: cada `<button … role="tab" …>` pasa a tener `class="ui:tab inline-flex items-center gap-2"` y, antes del texto, este SVG con su `d`:
`<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="…"/></svg>`
En `<html>` cambia también los ids para que no choquen con la variante basic: `tab-1/2/3` → `itab-1/2/3` y `panel-1/2/3` → `ipanel-1/2/3` (también en `aria-controls` y `aria-labelledby`).

En `<react>`: en el array `tabs` añade a cada objeto `icon: "…"` con su `d`. El botón usa `className="ui:tab inline-flex items-center gap-2"` y antes de `{tab.label}`:
`<svg className="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={tab.icon} /></svg>`
Renombra la función a `export function TabsWithIcons()`.

En `<vue>`: igual, `icon: "…"` en el array; el botón usa `class="ui:tab inline-flex items-center gap-2"` y antes de `{{ tab.label }}`:
`<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="tab.icon" /></svg>`

### Copia B · `<variant id="fill" name="Full width" group="fill" full>`
Sin iconos. En las 4 partes:
- el contenedor exterior `w-full max-w-sm` pasa a `w-full max-w-md`;
- la lista: `class="ui:tabs-list flex w-full"` (en React, `className=`);
- cada pestaña: `class="ui:tab flex-1"` (en React, `className=`).
En `<html>`, ids `tab-…` → `ftab-…` y `panel-…` → `fpanel-…` (también en `aria-controls` y `aria-labelledby`).
En `<react>`, la función se llama `export function TabsFullWidth()`.

## No hagas
Commits, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes, tocar la variante basic.

## Se comprobará
`pnpm test && pnpm build` y las páginas `/components/tabs` en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
