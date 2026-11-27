# F0-D · Añadir 14 tarjetas a la galería

Toca SOLO: `docs/direcciones/d-galeria.html`
Lee como mucho: ese archivo, líneas 280-312 (las dos tarjetas de patrón). No leas el resto: el CSS y el JS ya están hechos y no se tocan.
Tu respuesta final, en español de España. Textos visibles, en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)

Inserta las 14 tarjetas, en este orden, justo debajo de la línea `<!-- TARJETAS -->`. Cada una copia la estructura de la tarjeta «Button» (PATRÓN 2):

```html
<article class="card [TAMAÑO]" tabindex="0" data-cat="[CAT]" data-name="[NOMBRE]" style="--i:[N]; view-transition-name: c[N]">
  <div class="card-stage">
    [CONTENIDO]
  </div>
  <footer class="card-meta"><span class="font-medium">[NOMBRE]</span><span class="card-cat">[Categoría con mayúscula]</span></footer>
  <button class="card-copy" aria-label="Copy [NOMBRE] code">[mismo <svg> que en el patrón]</button>
</article>
```

Clases disponibles (no inventes otras salvo utilidades de Tailwind de maquetación: flex, grid, gap-*, w-*, max-w-*, mt-*, p-*, text-sm/xs, font-medium/semibold, text-[var(--muted)], size-*, rounded-*):
`ui-btn`, `ui-btn-sm`, `ui-btn-outline`, `ui-btn-ghost`, `ui-panel`, `ui-field`, `ui-label`, `ui-hint`, `ui-badge`, `ui-badge-primary`, `dot-pulse`, `ui-switch`, `ui-check`, `seg ui-tabs` + `seg-ind`, `ui-tip`, `ui-tip-bubble`.
Ningún `id` dentro de las tarjetas. Los campos van dentro de su `<label>`.

| N | NOMBRE | CAT | TAMAÑO | CONTENIDO |
|---|---|---|---|---|
| 2 | Switch | forms | — | `<div class="w-full max-w-56 space-y-3">` con 2 filas `<label class="flex items-center justify-between text-sm">`: «Notifications» + `<input type="checkbox" role="switch" class="ui-switch" checked>`; «Auto-save» + el mismo sin `checked`. |
| 3 | Badge | basics | — | `<div class="flex flex-wrap justify-center gap-2">`: `<span class="ui-badge ui-badge-primary">New</span>`, `<span class="ui-badge">Beta</span>`, `<span class="ui-badge">v2.0</span>`, `<span class="ui-badge"><span class="dot-pulse"></span>Live</span>` |
| 4 | Card | basics | `span-2r` | `<div class="ui-panel w-full max-w-64 overflow-hidden">`: un `<div class="h-28 bg-gradient-to-br from-primary-400 to-primary-700"></div>`; luego `<div class="p-4">` con `<h3 class="font-semibold">Aurora Lamp</h3>`, `<p class="mt-1 text-sm text-[var(--muted)]">Soft light for late-night work.</p>` y `<div class="mt-4 flex items-center justify-between">` con `<span class="font-semibold">€49</span>` y `<button class="ui-btn ui-btn-sm">Add to cart</button>` |
| 5 | Tabs | navigation | `span-2c` | `<div class="w-full max-w-md">`: `<div class="seg ui-tabs" role="tablist" aria-label="Sections" data-tabs>` con `<span class="seg-ind" aria-hidden="true"></span>` y 3 botones `role="tab"`: «Overview» (`aria-selected="true"`), «Activity», «Settings» (`aria-selected="false"`); debajo `<p class="mt-4 text-sm text-[var(--muted)]">A quick look at everything happening in your workspace.</p>` |
| 6 | Input | basics | — | `<label class="block w-full max-w-64">` con `<span class="ui-label">Email</span>`, `<input class="ui-field" type="email" placeholder="you@example.com">`, `<span class="ui-hint block">We'll never share it.</span>` |
| 7 | Toast | feedback | — | `<div class="ui-panel flex w-full max-w-72 items-start gap-3 p-4" role="status">`: `<svg class="mt-0.5 size-5 flex-none text-primary-500" viewBox="0 0 20 20" fill="currentColor"><path d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-1.2-5.2 5-5-1.1-1.1-3.9 3.9-1.8-1.8L5.9 10l2.9 2.8Z"/></svg>`, `<div class="flex-1"><p class="text-sm font-medium">Changes saved</p><p class="mt-0.5 text-sm text-[var(--muted)]">Your project is live.</p></div>`, `<button class="ui-btn-ghost text-[var(--muted)]" aria-label="Dismiss">✕</button>` |
| 8 | Checkbox | forms | — | `<fieldset class="space-y-2.5">` con `<legend class="ui-label">Notify me by</legend>` y 3 `<label class="flex items-center gap-2 text-sm">`: `<input type="checkbox" class="ui-check" checked>` Email; `<input type="checkbox" class="ui-check">` SMS; `<input type="checkbox" class="ui-check">` Push |
| 9 | Select | forms | — | `<label class="block w-full max-w-64">` con `<span class="ui-label">Framework</span>` y `<select class="ui-field"><option>React</option><option>Vue</option><option>HTML</option></select>` |
| 10 | Alert | feedback | `span-2c` | `<div class="ui-panel flex w-full max-w-lg items-start gap-3 p-4" role="alert">`: `<svg class="mt-0.5 size-5 flex-none text-primary-500" viewBox="0 0 20 20" fill="currentColor"><path d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-.9-11.5h1.8v-1.8H9.1v1.8Zm0 7.2h1.8V8.3H9.1v5.4Z"/></svg>`, `<div class="flex-1"><p class="text-sm font-medium">Heads up</p><p class="mt-0.5 text-sm text-[var(--muted)]">Your trial ends in 3 days. Upgrade to keep your projects.</p></div>`, `<button class="ui-btn ui-btn-sm">Upgrade</button>` |
| 11 | Tooltip | feedback | — | `<span class="ui-tip"><button class="ui-btn ui-btn-outline" aria-describedby="">Hover me</button><span class="ui-tip-bubble" role="tooltip">Copied to clipboard</span></span>` (deja `aria-describedby` sin valor: no hay ids) |
| 12 | Navbar | navigation | `span-2c` | `<nav class="ui-panel flex w-full max-w-lg items-center gap-4 px-4 py-2.5" aria-label="Example">`: `<span class="flex items-center gap-2 text-sm font-semibold"><span class="size-5 rounded-md bg-primary-600"></span>Acme</span>`, `<div class="hidden gap-4 text-sm sm:flex"><a href="#" class="font-medium">Home</a><a href="#" class="text-[var(--muted)]">Pricing</a><a href="#" class="text-[var(--muted)]">Docs</a></div>`, `<button class="ui-btn ui-btn-sm ml-auto">Sign in</button>` |
| 13 | Breadcrumb | navigation | — | `<nav aria-label="Breadcrumb"><ol class="flex items-center gap-2 text-sm text-[var(--muted)]"><li><a href="#">Home</a></li><li aria-hidden="true">/</li><li><a href="#">Library</a></li><li aria-hidden="true">/</li><li class="font-medium text-[var(--fg)]" aria-current="page">Button</li></ol></nav>` |
| 14 | Modal | feedback | — | `<div class="ui-panel w-full max-w-64 p-5">`: `<p class="font-semibold">Delete project?</p>`, `<p class="mt-1 text-sm text-[var(--muted)]">This can't be undone.</p>`, `<div class="mt-4 flex justify-end gap-2"><button class="ui-btn ui-btn-sm ui-btn-outline">Cancel</button><button class="ui-btn ui-btn-sm">Delete</button></div>` |
| 15 | Textarea | forms | — | `<label class="block w-full max-w-64">` con `<span class="ui-label">Message</span>`, `<textarea class="ui-field resize-none" rows="3" placeholder="Tell us more…"></textarea>`, `<span class="ui-hint block text-right">0 / 280</span>` |

## No hagas

Tocar el CSS, el `<script>`, la cabecera, la barra flotante, los diálogos o las dos tarjetas de patrón. Commits, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

Que haya exactamente 16 `<article class="card`, que `view-transition-name: c0` … `c15` aparezcan una vez cada uno y capturas a 320, 390, 1280 y 1920 px en los tres estilos (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
