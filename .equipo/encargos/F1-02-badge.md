# F1-02 · Componente Badge en el registro

Toca SOLO: `registry/badge.json` (nuevo), `registry/badge.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/button.json`, `registry/button.html` (primeras 10 líneas) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Añade estas fichas al final de cada objeto de estilo (después de `'btn-group'`), tal cual:

minimal:
```ts
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border font-medium',
    'badge-neutral': 'border-stone-300 text-stone-700 dark:border-stone-700 dark:text-stone-300',
    'badge-primary': 'border-transparent bg-primary-500/15 text-primary-700 dark:text-primary-300',
    'badge-success': 'border-transparent bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    'badge-warning': 'border-transparent bg-amber-500/20 text-amber-800 dark:text-amber-300',
    'badge-danger': 'border-transparent bg-red-500/15 text-red-700 dark:text-red-300',
```
glass:
```ts
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/60 font-medium backdrop-blur-md dark:border-white/15',
    'badge-neutral': 'bg-white/50 text-stone-800 dark:bg-white/10 dark:text-stone-200',
    'badge-primary': 'bg-primary-500/20 text-primary-800 dark:text-primary-200',
    'badge-success': 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200',
    'badge-warning': 'bg-amber-500/25 text-amber-900 dark:text-amber-200',
    'badge-danger': 'bg-red-500/20 text-red-800 dark:text-red-200',
```
soft:
```ts
    // Badge
    badge: 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent font-medium',
    'badge-neutral': 'bg-stone-100 text-stone-700 dark:bg-stone-800 dark:text-stone-300',
    'badge-primary': 'bg-primary-500/15 text-primary-700 dark:text-primary-300',
    'badge-success': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    'badge-warning': 'bg-amber-500/20 text-amber-800 dark:text-amber-300',
    'badge-danger': 'bg-red-500/15 text-red-700 dark:text-red-300',
```
Y en el objeto `sizes` (tamaños comunes), añade al final:
```ts
  'badge-sm': 'px-2 py-0.5 text-[11px]',
  'badge-md': 'px-2.5 py-0.5 text-xs',
```

## 2 · `registry/badge.json`
Igual formato que `button.json`, con: name `Badge`, category `basics`, order `2`, icon `<rect x=\"4\" y=\"7.5\" width=\"12\" height=\"5\" rx=\"2.5\"/>`, description `Small labels for status, counts and categories.`, y groups:
- `variants` · `Variants` · `One color per meaning.`
- `dot` · `With dot` · `A dot makes live status visible at a glance.`
- `sizes` · `Sizes` · `Small for dense tables, medium elsewhere.`

## 3 · `registry/badge.html`
Mismo formato que `button.html`. Todo badge lleva `ui:badge` + UNA ficha de tamaño + UNA de color. 9 variantes en este orden:

| id | name | group | marcado |
|---|---|---|---|
| neutral | Neutral | variants | `<span class="ui:badge ui:badge-md ui:badge-neutral">Beta</span>` |
| primary | Primary | variants | `<span class="ui:badge ui:badge-md ui:badge-primary">New</span>` |
| success | Success | variants | `<span class="ui:badge ui:badge-md ui:badge-success">Active</span>` |
| warning | Warning | variants | `<span class="ui:badge ui:badge-md ui:badge-warning">Pending</span>` |
| danger | Danger | variants | `<span class="ui:badge ui:badge-md ui:badge-danger">Failed</span>` |
| live | Live | dot | `<span class="ui:badge ui:badge-md ui:badge-success"><span class="size-1.5 animate-pulse rounded-full bg-emerald-500" aria-hidden="true"></span>Live</span>` |
| offline | Offline | dot | `<span class="ui:badge ui:badge-md ui:badge-neutral"><span class="size-1.5 rounded-full bg-stone-400" aria-hidden="true"></span>Offline</span>` |
| small | Small | sizes | `<span class="ui:badge ui:badge-sm ui:badge-primary">Small</span>` |
| medium | Medium | sizes | `<span class="ui:badge ui:badge-md ui:badge-primary">Medium</span>` |

## No hagas

Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

`pnpm build` sin errores, 9 `<variant ` en `badge.html`, y la página `/components/badge` en el navegador en los 3 estilos (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
