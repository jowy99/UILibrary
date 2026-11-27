# F1-12 · Componente Tooltip en el registro

Toca SOLO: `registry/tooltip.json` (nuevo), `registry/tooltip.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/alert.json`, `registry/alert.html` (primeras 12 líneas) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Al final de cada objeto de estilo (después de su última ficha), con el comentario `    // Tooltip` delante:
- minimal: `    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-md bg-stone-900 px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-stone-100 dark:text-stone-900',`
- glass: `    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-xl border border-white/60 bg-white/80 px-2.5 py-1 text-xs text-stone-900 opacity-0 shadow-lg backdrop-blur-md transition group-hover:opacity-100 group-focus-within:opacity-100 dark:border-white/10 dark:bg-stone-900/80 dark:text-stone-100',`
- soft: `    tip: 'pointer-events-none absolute z-10 whitespace-nowrap rounded-full bg-stone-900 px-3 py-1 text-xs text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100 dark:bg-white dark:text-stone-900',`

En el objeto `sizes`, al final:
```ts
  'tip-top': 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  'tip-bottom': 'top-full left-1/2 mt-2 -translate-x-1/2',
  'tip-right': 'left-full top-1/2 ml-2 -translate-y-1/2',
```

## 2 · `registry/tooltip.json`
name `Tooltip`, category `feedback`, order `4`, icon `<path d=\"M4 4h12v8h-4l-2 3-2-3H4z\"/>`, description `Short hints on hover and keyboard focus. Pure CSS, no JavaScript.`, groups:
- `position` · `Position` · `Top, bottom or right of the trigger.`
- `usage` · `Usage` · `Icon buttons and keyboard shortcuts.`

## 3 · `registry/tooltip.html`
Todas con marca ` wide`. Estructura (una etiqueta por línea, 2 espacios por nivel):
```html
<span class="group relative inline-flex">
  DISPARADOR
  <span class="ui:tip ui:tip-POS" role="tooltip">TEXTO</span>
</span>
```

| id | name | group | POS | DISPARADOR | TEXTO |
|---|---|---|---|---|---|
| top | Top | position | top | `<button class="ui:btn ui:btn-md ui:btn-outline">Hover me</button>` | Saved to drafts |
| bottom | Bottom | position | bottom | `<button class="ui:btn ui:btn-md ui:btn-outline">Hover me</button>` | Opens in a new tab |
| right | Right | position | right | `<button class="ui:btn ui:btn-md ui:btn-outline">Hover me</button>` | Last edited 2 min ago |
| icon | Icon button | usage | top | `<button class="ui:btn ui:btn-icon ui:btn-outline" aria-label="Share"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3v10M6 7l4-4 4 4M4 12v4h12v-4"/></svg></button>` | Share |
| shortcut | Shortcut | usage | top | `<button class="ui:btn ui:btn-md ui:btn-primary">Save</button>` | `Save <kbd class="ml-1 rounded border border-current/30 px-1 font-sans">⌘S</kbd>` |

## No hagas
Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 5 `<variant ` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
