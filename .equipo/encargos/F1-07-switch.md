# F1-07 · Componente Switch en el registro

Toca SOLO: `registry/switch.json` (nuevo), `registry/switch.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/checkbox.json`, `registry/checkbox.html` y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Añade al final de cada objeto de estilo (después de la línea `check: …`), tal cual:

minimal:
```ts
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-stone-300 transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-5 before:rounded-full before:bg-white before:shadow before:transition-transform checked:bg-primary-600 checked:before:translate-x-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
```
glass:
```ts
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-6 w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-white/40 ring-1 ring-inset ring-white/70 backdrop-blur transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-5 before:rounded-full before:bg-white before:shadow-md before:transition-transform checked:bg-primary-600/85 checked:before:translate-x-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white/10 dark:ring-white/15',
```
soft:
```ts
    // Switch: <input type="checkbox" role="switch">
    switch: 'relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-stone-200 shadow-inner transition-colors before:absolute before:left-0.5 before:top-0.5 before:size-6 before:rounded-full before:bg-white before:shadow-md before:transition-transform checked:bg-primary-600 checked:before:translate-x-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
```

## 2 · `registry/switch.json`
name `Switch`, category `forms`, order `3`, icon `<rect x=\"2.5\" y=\"6\" width=\"15\" height=\"8\" rx=\"4\"/><circle cx=\"13.5\" cy=\"10\" r=\"2\"/>`, description `On/off settings that apply immediately. A native checkbox with role="switch".`, groups:
- `basic` · `Basic` · `On, off and disabled.`
- `settings` · `Settings` · `Labels and descriptions for preference screens.`

(En el JSON, escapa las comillas de `role=\"switch\"`.)

## 3 · `registry/switch.html`
Todo interruptor es `<input type="checkbox" role="switch" class="ui:switch">` (+ `checked` / `disabled` cuando se diga). Una etiqueta por línea, 2 espacios por nivel. 5 variantes:

| id | name | group | marcas | marcado |
|---|---|---|---|---|
| on | On | basic | | `<label class="ui:check-label">` / interruptor `checked` / `Notifications` / `</label>` |
| off | Off | basic | | igual sin `checked`, texto `Auto-save` |
| disabled | Disabled | basic | | igual con `checked disabled`, texto `Sync (Pro)` |
| description | With description | settings | wide | `<label class="flex w-full max-w-64 cursor-pointer items-start justify-between gap-4">` / `<span>` / `<span class="block text-sm font-medium text-stone-900 dark:text-stone-100">Dark mode</span>` / `<span class="ui:muted">Easier on the eyes at night.</span>` / `</span>` / interruptor `checked` / `</label>` |
| list | Settings list | settings | wide tall | `<div class="w-full max-w-64 divide-y divide-stone-200 dark:divide-stone-800">` y dentro 3 bloques `<label class="flex cursor-pointer items-center justify-between gap-4 py-3 text-sm text-stone-900 dark:text-stone-100">` con: `Email alerts` + interruptor `checked`; `Weekly digest` + interruptor; `Product news` + interruptor `checked` |

## No hagas

Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

`pnpm build` sin errores, 5 `<variant ` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
