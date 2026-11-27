# F1-04 · Componente Card en el registro

Toca SOLO: `registry/card.json` (nuevo), `registry/card.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/input.json`, `registry/input.html` (primeras 12 líneas) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Añade al final de cada objeto de estilo (después de `'field-invalid'`; en glass esa línea es más larga, no la toques), tal cual:

minimal:
```ts
    // Card
    card: 'w-full overflow-hidden rounded-xl border border-stone-200 bg-white text-stone-900 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100',
```
glass:
```ts
    // Card
    card: 'w-full overflow-hidden rounded-3xl border border-white/70 bg-white/50 text-stone-900 shadow-xl shadow-black/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-stone-100',
```
soft:
```ts
    // Card
    card: 'w-full overflow-hidden rounded-3xl bg-white text-stone-900 shadow-xl shadow-stone-900/10 dark:bg-stone-900 dark:text-stone-100 dark:shadow-black/40',
```
Y en el objeto `sizes`, al final:
```ts
  'card-body': 'p-5',
  'card-title': 'text-base font-semibold',
  'card-text': 'mt-1 text-sm text-stone-500 dark:text-stone-400',
```

## 2 · `registry/card.json`
name `Card`, category `basics`, order `4`, icon `<rect x=\"4\" y=\"3\" width=\"12\" height=\"14\" rx=\"2\"/><path d=\"M4 9h12\"/>`, description `Containers that group related content and actions.`, groups:
- `content` · `Content` · `Products, people and messages.`
- `data` · `Data` · `Numbers and plans at a glance.`

## 3 · `registry/card.html`
TODAS las variantes llevan las marcas ` wide tall`. Cada card es `<article class="ui:card max-w-64">` … `</article>`. Una etiqueta por línea, 2 espacios de sangría por nivel. 5 variantes en este orden:

**product · Product · content**
```html
<article class="ui:card max-w-64">
  <div class="h-28 bg-gradient-to-br from-primary-400 to-primary-700"></div>
  <div class="ui:card-body">
    <h3 class="ui:card-title">Aurora Lamp</h3>
    <p class="ui:card-text">Soft light for late-night work.</p>
    <div class="mt-4 flex items-center justify-between">
      <span class="text-lg font-semibold">€49</span>
      <button class="ui:btn ui:btn-sm ui:btn-primary">Add to cart</button>
    </div>
  </div>
</article>
```

**profile · Profile · content** — dentro de `ui:card-body`:
- `<div class="flex items-center gap-3">` con `<div class="size-12 shrink-0 rounded-full bg-gradient-to-br from-primary-300 to-primary-600" aria-hidden="true"></div>` y `<div>` que contiene `<h3 class="ui:card-title">Ana García</h3>` y `<p class="text-sm text-stone-500 dark:text-stone-400">Product designer</p>`.
- `<div class="mt-5 flex gap-2">` con `<button class="ui:btn ui:btn-sm ui:btn-primary flex-1">Follow</button>` y `<button class="ui:btn ui:btn-sm ui:btn-outline flex-1">Message</button>`.

**simple · Simple · content** — dentro de `ui:card-body`: `<h3 class="ui:card-title">Weekly report ready</h3>`, `<p class="ui:card-text">Your analytics for Nov 20–27 are available.</p>`, y `<button class="ui:btn ui:btn-sm ui:btn-ghost mt-3 -ml-3">View report FLECHA</button>`.

**stat · Stat · data** — dentro de `ui:card-body`: `<p class="text-sm text-stone-500 dark:text-stone-400">Monthly revenue</p>`, `<p class="mt-1 text-3xl font-semibold tracking-tight">€12,480</p>`, `<span class="ui:badge ui:badge-sm ui:badge-success mt-3">+12.4% vs last month</span>`.

**pricing · Pricing · data** — dentro de `ui:card-body`:
- `<h3 class="ui:card-title">Pro</h3>`
- `<p class="mt-2"><span class="text-3xl font-semibold tracking-tight">€19</span><span class="text-sm text-stone-500 dark:text-stone-400">/month</span></p>`
- `<ul class="mt-4 space-y-2 text-sm">` con 3 `<li class="flex items-center gap-2">CHECK Unlimited projects</li>`, `… CHECK Priority support</li>`, `… CHECK Custom domains</li>`
- `<button class="ui:btn ui:btn-md ui:btn-primary mt-5 w-full">Start free trial</button>`

Iconos:
- FLECHA: `<svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5"/></svg>`
- CHECK: `<svg class="size-4 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 10 3 3 7-7"/></svg>`

## No hagas

Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

`pnpm build` sin errores, 5 `<variant ` en `card.html`, y `/components/card` en el navegador en los 3 estilos (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
