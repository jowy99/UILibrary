# F0-E · Añadir 7 variantes a la página de Button

Toca SOLO: `docs/direcciones/d-button.html`
Lee como mucho: ese archivo, líneas 319-363 (los dos bloques de patrón y la marca). No leas el resto: CSS y JS ya están hechos.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)

Inserta 7 bloques, en este orden, justo debajo de `<!-- VARIANTES -->`, separados por una línea en blanco. Cada bloque copia EXACTAMENTE la estructura del bloque «Variants» (comentario, `<section class="variant" id="v-…">`, `<h2>`, `<p>`, `variant-box`, `variant-bar` con sus pestañas y botón de copiar, `variant-stage`, `<pre class="variant-code code"><code></code></pre>`). Cambia solo: el comentario, el `id`, el `<h2>`, el `<p>`, el `aria-label` del `tablist` (`"<Título> view"`), el `aria-label` del botón de copiar (`"Copy <Título> code"`) y el contenido de `variant-stage`.

Clases que puedes usar: `ui-btn`, `ui-btn-sm`, `ui-btn-lg`, `ui-btn-outline`, `ui-btn-ghost`, `ui-btn-danger`, `ui-btn-icon`, `spin`, y utilidades de maquetación de Tailwind (flex, flex-wrap, items-center, justify-center, gap-*, w-full, max-w-*, size-*, -ml-px, rounded-none, rounded-l-*, rounded-r-*). Ningún `id` dentro de `variant-stage`.

Icono flecha (úsalo donde ponga FLECHA):
`<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5"/></svg>`
Icono más (MÁS):
`<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>`
Icono giro (GIRO):
`<svg class="spin size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 3a7 7 0 1 1-7 7" stroke-linecap="round"/></svg>`

| id | Título | Descripción | Contenido de `variant-stage` (dentro de `<div class="flex flex-wrap items-center justify-center gap-3">`) |
|---|---|---|---|
| `v-sizes` | Sizes | Small, medium and large. Pick by context, not by importance. | `<button class="ui-btn ui-btn-sm">Small</button>` `<button class="ui-btn">Medium</button>` `<button class="ui-btn ui-btn-lg">Large</button>` |
| `v-icon` | With icon | An icon before or after the label adds meaning at a glance. | `<button class="ui-btn">MÁS New project</button>` `<button class="ui-btn ui-btn-outline">Continue FLECHA</button>` |
| `v-icon-only` | Icon only | Square buttons for toolbars. Always give them an accessible label. | `<button class="ui-btn ui-btn-icon" aria-label="Add">MÁS</button>` `<button class="ui-btn ui-btn-outline ui-btn-icon" aria-label="Next">FLECHA</button>` |
| `v-loading` | Loading | Show progress and block repeated clicks while the action runs. | `<button class="ui-btn" disabled aria-busy="true">GIRO Saving…</button>` |
| `v-disabled` | Disabled | For actions that are not available yet. | `<button class="ui-btn" disabled>Primary</button>` `<button class="ui-btn ui-btn-outline" disabled>Secondary</button>` |
| `v-group` | Group | Related actions joined together. | en vez del `div` flex: `<div class="inline-flex" role="group" aria-label="Text alignment">` con `<button class="ui-btn ui-btn-outline rounded-r-none">Left</button>` `<button class="ui-btn ui-btn-outline -ml-px rounded-none">Center</button>` `<button class="ui-btn ui-btn-outline -ml-px rounded-l-none">Right</button>` |
| `v-full` | Full width | Fills its container. Common in forms and on mobile. | en vez del `div` flex: `<div class="w-full max-w-sm">` con `<button class="ui-btn w-full">Create account</button>` |

## No hagas

Tocar CSS, `<script>`, cabecera, barra flotante ni los dos bloques de patrón. Commits, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

Que haya 9 `<section class="variant"`, los 7 `id` de la tabla una vez cada uno, y capturas en los 3 estilos (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
