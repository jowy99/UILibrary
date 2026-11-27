# F1-06 · Componente Checkbox en el registro

Toca SOLO: `registry/checkbox.json` (nuevo), `registry/checkbox.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/select.json`, `registry/select.html` (primeras 12 líneas) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Añade al final de cada objeto de estilo (después de la línea `card: …`), tal cual:

minimal:
```ts
    // Checkbox
    check: 'grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded border border-stone-300 bg-white transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:border-primary-600 checked:bg-primary-600 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-600 dark:bg-stone-900',
```
glass:
```ts
    // Checkbox
    check: 'grid size-4 shrink-0 cursor-pointer appearance-none place-content-center rounded-md border border-white/70 bg-white/50 backdrop-blur transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:border-white/30 checked:bg-primary-600/85 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/20 dark:bg-white/10',
```
soft:
```ts
    // Checkbox
    check: 'grid size-[18px] shrink-0 cursor-pointer appearance-none place-content-center rounded-md bg-stone-200 shadow-inner transition before:size-2.5 before:scale-0 before:bg-white before:transition before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0,43%_62%)] checked:bg-primary-600 checked:shadow-md checked:shadow-primary-600/30 checked:before:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-700',
```
Y en el objeto `sizes`, al final:
```ts
  'check-label': 'flex cursor-pointer items-center gap-2.5 text-sm text-stone-900 dark:text-stone-100',
  muted: 'text-sm text-stone-500 dark:text-stone-400',
```

## 2 · `registry/checkbox.json`
name `Checkbox`, category `forms`, order `2`, icon `<rect x=\"4\" y=\"4\" width=\"12\" height=\"12\" rx=\"3\"/><path d=\"m7 10 2 2 4-4\"/>`, description `Native checkboxes with a custom look. Keyboard and screen-reader friendly.`, groups:
- `basic` · `Basic` · `Checked, unchecked and disabled.`
- `rich` · `With details` · `Descriptions and groups of options.`

## 3 · `registry/checkbox.html`
Una etiqueta por línea, 2 espacios de sangría por nivel. 5 variantes en este orden:

| id | name | group | marcas | marcado |
|---|---|---|---|---|
| checked | Checked | basic | | `<label class="ui:check-label">` / `<input type="checkbox" class="ui:check" checked>` / `Remember me` / `</label>` |
| unchecked | Unchecked | basic | | igual sin `checked` y con texto `Send me updates` |
| disabled | Disabled | basic | | igual que «checked» con `checked disabled` y texto `Accept terms` |
| description | With description | rich | wide | `<label class="flex max-w-64 cursor-pointer gap-3">` / `<input type="checkbox" class="ui:check mt-0.5" checked>` / `<span>` / `<span class="block text-sm font-medium text-stone-900 dark:text-stone-100">Marketing emails</span>` / `<span class="ui:muted">News, offers and product updates. Twice a month.</span>` / `</span>` / `</label>` |
| group | Group | rich | wide | `<fieldset class="space-y-2.5">` / `<legend class="ui:label">Notify me by</legend>` / tres `<label class="ui:check-label">` con `<input type="checkbox" class="ui:check" checked>` Email, `<input type="checkbox" class="ui:check">` SMS, `<input type="checkbox" class="ui:check">` Push / `</fieldset>` |

## No hagas

Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

`pnpm build` sin errores, 5 `<variant ` en `checkbox.html` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
