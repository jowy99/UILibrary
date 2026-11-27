# F1-03 · Componente Input en el registro

Toca SOLO: `registry/input.json` (nuevo), `registry/input.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/badge.json`, `registry/badge.html` (primeras 10 líneas) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Añade estas fichas al final de cada objeto de estilo (después de `'badge-danger'`), tal cual:

minimal:
```ts
    // Field (input, select, textarea)
    field: 'block w-full rounded-lg border bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-stone-50 dark:bg-stone-900 dark:text-stone-100 dark:read-only:bg-stone-800',
    'field-default': 'border-stone-300 focus:border-primary-500 focus:ring-primary-500/20 dark:border-stone-700',
    'field-invalid': 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
```
glass:
```ts
    // Field (input, select, textarea)
    field: 'block w-full rounded-2xl border bg-white/50 px-3.5 py-2 text-sm text-stone-900 shadow-sm backdrop-blur-md placeholder:text-stone-500 transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 read-only:bg-white/30 dark:bg-white/5 dark:text-stone-100 dark:placeholder:text-stone-400',
    'field-default': 'border-white/70 focus:border-primary-400 focus:ring-primary-500/20 dark:border-white/15',
    'field-invalid': 'border-red-400 focus:border-red-400 focus:ring-red-500/20',
```
soft:
```ts
    // Field (input, select, textarea)
    field: 'block w-full rounded-2xl border bg-stone-100 px-4 py-2.5 text-sm text-stone-900 shadow-inner placeholder:text-stone-400 transition focus:bg-white focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-800 dark:text-stone-100 dark:focus:bg-stone-900',
    'field-default': 'border-transparent focus:ring-primary-500/20',
    'field-invalid': 'border-red-400 focus:ring-red-500/20',
```
Y en el objeto `sizes` (comunes a los tres estilos), añade al final:
```ts
  label: 'mb-1.5 block text-sm font-medium text-stone-900 dark:text-stone-100',
  hint: 'mt-1.5 block text-xs text-stone-500 dark:text-stone-400',
  'hint-error': 'mt-1.5 block text-xs text-red-600 dark:text-red-400',
```

## 2 · `registry/input.json`
Mismo formato que `badge.json`: name `Input`, category `basics`, order `3`, icon `<rect x=\"3\" y=\"6\" width=\"14\" height=\"8\" rx=\"1.5\"/><path d=\"M6 9v2\"/>`, description `Single-line text fields with label, hint and validation.`, groups:
- `basic` · `Basic` · `Always pair a field with a visible label.`
- `states` · `States` · `Disabled, invalid and read-only.`
- `addons` · `With addons` · `Icons and actions next to the field.`

## 3 · `registry/input.html`
Todas las variantes llevan la marca ` wide` (después de `group="…"`). Todo campo lleva `ui:field` + UNA de `ui:field-default` o `ui:field-invalid`. Envoltorio de cada variante: `<label class="block w-full max-w-64">` … `</label>` (salvo donde se indique). 8 variantes en este orden:

| id | name | group | contenido dentro del `<label …>` |
|---|---|---|---|
| default | Default | basic | `<span class="ui:label">Email</span>` + `<input class="ui:field ui:field-default" type="email" placeholder="you@example.com">` |
| with-hint | With hint | basic | `<span class="ui:label">Username</span>` + `<input class="ui:field ui:field-default" type="text" placeholder="sagittarius">` + `<span class="ui:hint">Letters and numbers only.</span>` |
| disabled | Disabled | states | `<span class="ui:label">Company</span>` + `<input class="ui:field ui:field-default" type="text" value="Acme Inc." disabled>` |
| invalid | Invalid | states | `<span class="ui:label">Email</span>` + `<input class="ui:field ui:field-invalid" type="email" value="hello@" aria-invalid="true">` + `<span class="ui:hint-error">Enter a complete email address.</span>` |
| readonly | Read only | states | `<span class="ui:label">API key</span>` + `<input class="ui:field ui:field-default font-mono" type="text" value="sk_live_51H8…" readonly>` |
| leading-icon | Leading icon | addons | `<span class="ui:label">Search</span>` + `<span class="relative block">` + `<svg class="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-stone-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>` + `<input class="ui:field ui:field-default pl-9" type="search" placeholder="Search…">` + `</span>` |
| with-button | With button | addons | SIN `<label>` envolvente: `<form class="flex w-full max-w-72 gap-2" onsubmit="return false">` + `<label class="min-w-0 flex-1"><span class="sr-only">Email</span><input class="ui:field ui:field-default" type="email" placeholder="you@example.com"></label>` + `<button class="ui:btn ui:btn-md ui:btn-primary">Subscribe</button>` + `</form>` |
| password | Password | addons | `<span class="ui:label">Password</span>` + `<input class="ui:field ui:field-default" type="password" value="hunter22" autocomplete="current-password">` + `<span class="ui:hint">At least 8 characters.</span>` |

Pon cada etiqueta en su propia línea, con 2 espacios de sangría dentro de su contenedor (como `button.html` en la variante «group»).

## No hagas

Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

`pnpm build` sin errores, 8 `<variant ` en `input.html`, y `/components/input` en el navegador en los 3 estilos (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
