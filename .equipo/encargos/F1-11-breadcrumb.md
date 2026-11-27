# F1-11 · Componente Breadcrumb en el registro

Toca SOLO: `registry/breadcrumb.json` (nuevo), `registry/breadcrumb.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/badge.json`, `registry/badge.html` (primeras 10 líneas) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Al final de cada objeto de estilo (después de su última ficha), tal cual:
- minimal: `    'crumb-bar': 'inline-flex',`
- glass: `    'crumb-bar': 'inline-flex rounded-full border border-white/60 bg-white/50 px-4 py-1.5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5',`
- soft: `    'crumb-bar': 'inline-flex rounded-full bg-stone-100 px-4 py-1.5 dark:bg-stone-800',`

Precede cada una de esas 3 líneas con el comentario `    // Breadcrumb`.

En el objeto `sizes`, al final:
```ts
  crumb: 'flex flex-wrap items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400',
  'crumb-link': 'transition hover:text-stone-900 dark:hover:text-stone-100',
  'crumb-current': 'font-medium text-stone-900 dark:text-stone-100',
```

## 2 · `registry/breadcrumb.json`
name `Breadcrumb`, category `navigation`, order `3`, icon `<path d=\"m5 6 3 4-3 4m5-8 3 4-3 4\"/>`, description `Shows where a page sits and links back up the hierarchy.`, groups:
- `separators` · `Separators` · `Slash or chevron.`
- `extras` · `Extras` · `Home icon and collapsed paths.`

## 3 · `registry/breadcrumb.html`
Todas con marca ` wide`. Estructura (una etiqueta por línea, 2 espacios por nivel):

```html
<nav class="ui:crumb-bar" aria-label="Breadcrumb">
  <ol class="ui:crumb">
    ELEMENTOS
  </ol>
</nav>
```
Elemento enlace: `<li><a href="#" class="ui:crumb-link">TEXTO</a></li>` · Separador: `<li aria-hidden="true">SEP</li>` · Actual: `<li class="ui:crumb-current" aria-current="page">TEXTO</li>`.
SEP barra = `/` · SEP flecha = `<svg class="size-3.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m8 5 5 5-5 5"/></svg>`

| id | name | group | elementos (en orden) |
|---|---|---|---|
| slash | Slash | separators | enlace Home · SEP barra · enlace Library · SEP barra · actual Button |
| chevron | Chevron | separators | enlace Home · SEP flecha · enlace Settings · SEP flecha · actual Profile |
| home-icon | Home icon | extras | `<li><a href="#" class="ui:crumb-link" aria-label="Home"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1h-3.5v-4.5h-5V17H4a1 1 0 0 1-1-1z"/></svg></a></li>` · SEP flecha · enlace Projects · SEP flecha · actual Website |
| collapsed | Collapsed | extras | enlace Home · SEP barra · `<li><a href="#" class="ui:crumb-link" aria-label="Show full path">…</a></li>` · SEP barra · enlace Reports · SEP barra · actual Q3 summary |

## No hagas
Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 4 `<variant ` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
