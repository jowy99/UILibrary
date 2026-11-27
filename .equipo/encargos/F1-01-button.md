# F1-01 · Variantes de Button en el registro

Toca SOLO: `registry/button.html`
Lee como mucho: `registry/button.html`, `registry/button.json`, `src/lib/styles.ts` (solo para ver los nombres de fichas).
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)

Formato de cada variante (copia el de las dos que ya existen):

```html
<variant id="ID" name="NOMBRE" group="GRUPO">
MARCADO
</variant>
```

- Las líneas `<variant …>` y `</variant>` van solas; el marcado entre medias, sin sangría en su primera línea.
- Para que ocupe dos columnas en móvil, añade ` wide` al final de la etiqueta de apertura: `<variant id="group" name="Group" group="layout" wide>`.
- Clases: SOLO fichas `ui:` de esta lista y, si se indica, utilidades de Tailwind tal cual: `ui:btn`, `ui:btn-sm`, `ui:btn-md`, `ui:btn-lg`, `ui:btn-icon`, `ui:btn-primary`, `ui:btn-outline`, `ui:btn-ghost`, `ui:btn-danger`, `ui:btn-group`.
- Todo botón lleva `ui:btn` + UNA ficha de tamaño + UNA de color.

Iconos (cópialos tal cual donde ponga MÁS, FLECHA o GIRO):
- MÁS: `<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>`
- FLECHA: `<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5"/></svg>`
- GIRO: `<svg class="size-4 animate-spin" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 3a7 7 0 1 1-7 7" stroke-linecap="round"/></svg>`

## Haz

Sustituye la línea `<!-- VARIANTES -->` por estas 12 variantes, en este orden, separadas por una línea en blanco:

| id | name | group | wide | marcado |
|---|---|---|---|---|
| ghost | Ghost | variants | | `<button class="ui:btn ui:btn-md ui:btn-ghost">Ghost</button>` |
| danger | Danger | variants | | `<button class="ui:btn ui:btn-md ui:btn-danger">Delete</button>` |
| small | Small | sizes | | `<button class="ui:btn ui:btn-sm ui:btn-primary">Small</button>` |
| medium | Medium | sizes | | `<button class="ui:btn ui:btn-md ui:btn-primary">Medium</button>` |
| large | Large | sizes | | `<button class="ui:btn ui:btn-lg ui:btn-primary">Large</button>` |
| loading | Loading | states | | `<button class="ui:btn ui:btn-md ui:btn-primary" disabled aria-busy="true">GIRO Saving…</button>` |
| disabled | Disabled | states | | `<button class="ui:btn ui:btn-md ui:btn-primary" disabled>Disabled</button>` |
| leading-icon | Leading icon | layout | sí | `<button class="ui:btn ui:btn-md ui:btn-primary">MÁS New project</button>` |
| trailing-icon | Trailing icon | layout | sí | `<button class="ui:btn ui:btn-md ui:btn-outline">Continue FLECHA</button>` |
| icon-only | Icon only | layout | | `<button class="ui:btn ui:btn-icon ui:btn-primary" aria-label="Add">MÁS</button>` |
| group | Group | layout | sí | 4 líneas: `<div class="ui:btn-group" role="group" aria-label="Text alignment">`, luego 3 botones `<button class="ui:btn ui:btn-md ui:btn-outline">Left</button>` / `Center` / `Right` (cada uno en su línea con 2 espacios de sangría), y `</div>` |
| full-width | Full width | layout | sí | 3 líneas: `<div class="w-full max-w-56">`, `  <button class="ui:btn ui:btn-md ui:btn-primary w-full">Create account</button>`, `</div>` |

## No hagas

Tocar las dos variantes existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

`pnpm build` sin errores y 14 `<variant ` en el archivo (lo ejecuta quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
