# F1-15 · Componente Navbar en el registro

Toca SOLO: `registry/navbar.json` (nuevo), `registry/navbar.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/modal.html` (patrón con comportamiento), `registry/input.html` y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Al final de cada objeto de estilo, con `    // Navbar` delante:
- minimal: `    navbar: 'flex w-full items-center gap-4 rounded-xl border border-stone-200 bg-white px-4 py-2.5 dark:border-stone-800 dark:bg-stone-900',`
- glass: `    navbar: 'flex w-full items-center gap-4 rounded-2xl border border-white/60 bg-white/50 px-4 py-2.5 shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5',`
- soft: `    navbar: 'flex w-full items-center gap-4 rounded-full bg-white px-5 py-2.5 shadow-xl shadow-stone-900/10 dark:bg-stone-900',`

En `sizes`, al final:
```ts
  'nav-link': 'text-sm text-stone-500 transition hover:text-stone-900 aria-[current=page]:font-medium aria-[current=page]:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 dark:aria-[current=page]:text-stone-100',
  'nav-brand': 'flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100',
```

## 2 · `registry/navbar.json`
name `Navbar`, category `navigation`, order `1`, icon `<rect x=\"3\" y=\"4\" width=\"14\" height=\"12\" rx=\"2\"/><path d=\"M3 8h14\"/>`, description `Top navigation with brand, links and actions. Collapses into a menu on small screens.`, groups:
- `desktop` · `Desktop` · `Links in a row.`
- `responsive` · `Responsive` · `A menu button for small screens.`

## 3 · `registry/navbar.html`
MARCA = `<a href="#" class="ui:nav-brand"><span class="size-5 rounded-md bg-primary-600" aria-hidden="true"></span>Acme</a>`
ENLACES = `<a href="#" class="ui:nav-link" aria-current="page">Home</a>`, `<a href="#" class="ui:nav-link">Pricing</a>`, `<a href="#" class="ui:nav-link">Docs</a>`

Variantes 1 y 2 SIN bloques, marca ` full`. Una etiqueta por línea, 2 espacios por nivel:

| id | name | group | marcado |
|---|---|---|---|
| simple | Simple | desktop | `<nav class="ui:navbar max-w-xl" aria-label="Main">` + MARCA + `<div class="flex gap-4">` ENLACES `</div>` + `<a href="#" class="ui:btn ui:btn-sm ui:btn-primary ml-auto">Sign in</a>` + `</nav>` |
| search | With search | desktop | `<nav class="ui:navbar max-w-xl" aria-label="Main">` + MARCA + `<label class="relative ml-auto block w-40">` + `<span class="sr-only">Search</span>` + `<input class="ui:field ui:field-default py-1.5" type="search" placeholder="Search…">` + `</label>` + `<a href="#" class="ui:btn ui:btn-sm ui:btn-outline">Log in</a>` + `</nav>` |

Variante 3 con los 4 bloques (como `modal.html`), marcas ` full tall`:
**id `mobile` · name `Mobile menu` · group `responsive`**
- `<preview>`: `<div class="relative w-full max-w-xs" data-demo="menu">` + `<nav class="ui:navbar" aria-label="Main">` + MARCA + `<button class="ui:btn ui:btn-icon ui:btn-outline ml-auto" aria-expanded="false" aria-label="Menu">` + `<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14"/></svg>` + `</button>` + `</nav>` + `<div class="ui:card mt-2 p-2" data-menu hidden>` con los 3 ENLACES pero cada uno con clase `ui:nav-link block rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800` + `</div>` + `</div>`.
- `<react>`: `import { useState } from "react";` · `export function NavbarMobile()` · `const [open, setOpen] = useState(false);` · el botón con `aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}` · el panel `{open && (<div id="mobile-menu" className="…">…</div>)}`.
- `<vue>`: `<script setup lang="ts">` con `import { ref } from "vue"; const open = ref(false);` · botón `:aria-expanded="open" aria-controls="mobile-menu" @click="open = !open"` · panel `v-if="open" id="mobile-menu"`.
- `<html>`: botón con `id="menu-button" aria-controls="mobile-menu"`; panel `id="mobile-menu" hidden`; `<script>` que al pulsar alterna `aria-expanded` y `hidden`.

## No hagas
Tocar fichas existentes u otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 3 `<variant `, que el React compile y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
