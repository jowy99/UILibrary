# F1-10 · Componente Alert en el registro

Toca SOLO: `registry/alert.json` (nuevo), `registry/alert.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/badge.json`, `registry/badge.html` (primeras 10 líneas) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Añade al final de cada objeto de estilo (después de la última ficha de ese estilo), tal cual:

minimal:
```ts
    // Alert
    alert: 'flex w-full gap-3 rounded-lg border p-4 text-sm',
    'alert-info': 'border-primary-200 bg-primary-50 text-primary-900 dark:border-primary-900 dark:bg-primary-950/40 dark:text-primary-100',
    'alert-success': 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100',
    'alert-warning': 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100',
    'alert-danger': 'border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100',
```
glass:
```ts
    // Alert
    alert: 'flex w-full gap-3 rounded-2xl border border-white/60 p-4 text-sm shadow-lg shadow-black/5 backdrop-blur-xl dark:border-white/10',
    'alert-info': 'bg-primary-500/15 text-primary-950 dark:text-primary-50',
    'alert-success': 'bg-emerald-500/15 text-emerald-950 dark:text-emerald-50',
    'alert-warning': 'bg-amber-500/20 text-amber-950 dark:text-amber-50',
    'alert-danger': 'bg-red-500/15 text-red-950 dark:text-red-50',
```
soft:
```ts
    // Alert
    alert: 'flex w-full gap-3 rounded-2xl p-4 text-sm',
    'alert-info': 'bg-primary-100 text-primary-900 dark:bg-primary-900/40 dark:text-primary-100',
    'alert-success': 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100',
    'alert-warning': 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100',
    'alert-danger': 'bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-100',
```
Y en el objeto `sizes`, al final:
```ts
  'alert-icon': 'mt-px size-5 shrink-0',
  'alert-title': 'font-medium',
  'alert-text': 'mt-0.5 opacity-80',
```

## 2 · `registry/alert.json`
name `Alert`, category `feedback`, order `1`, icon `<path d=\"M10 3 2.5 16h15z\"/><path d=\"M10 8v3.5M10 13.5v.5\"/>`, description `Inline messages that explain what happened and what to do next.`, groups:
- `tones` · `Tones` · `One tone per kind of message.`
- `actions` · `With actions` · `Let people act on the message or dismiss it.`

## 3 · `registry/alert.html`
Todas con marca ` wide`. Estructura (una etiqueta por línea, 2 espacios por nivel):

```html
<div class="ui:alert ui:alert-TONO max-w-md" role="ROL">
  <svg class="ui:alert-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">ICONO</svg>
  <div class="flex-1">
    <p class="ui:alert-title">TÍTULO</p>
    <p class="ui:alert-text">TEXTO</p>
    EXTRA
  </div>
  CIERRE
</div>
```
ROL = `alert` en danger y warning; `status` en el resto. EXTRA y CIERRE solo donde se indique.

ICONOS: info `<circle cx="10" cy="10" r="7.5"/><path d="M10 9v4.5M10 6.5v.5"/>` · success `<circle cx="10" cy="10" r="7.5"/><path d="m7 10 2 2 4-4"/>` · warning `<path d="M10 3 2.5 16h15z"/><path d="M10 8v3.5M10 13.5v.5"/>` · danger `<circle cx="10" cy="10" r="7.5"/><path d="m7.5 7.5 5 5m0-5-5 5"/>`

| id | name | group | TONO | ICONO | TÍTULO | TEXTO | EXTRA / CIERRE |
|---|---|---|---|---|---|---|---|
| info | Info | tones | info | info | Heads up | Your trial ends in 3 days. | — |
| success | Success | tones | success | success | Payment received | We've emailed your receipt. | — |
| warning | Warning | tones | warning | warning | Storage almost full | You've used 92% of your space. | — |
| danger | Danger | tones | danger | danger | Upload failed | The file is larger than 25 MB. | — |
| with-action | With action | actions | info | info | New version available | Reload to get the latest features. | EXTRA: `<button class="ui:btn ui:btn-sm ui:btn-primary mt-3">Reload</button>` |
| dismissible | Dismissible | actions | success | success | Changes saved | Your profile is up to date. | CIERRE: `<button class="-m-1 grid size-7 place-items-center rounded-md opacity-70 transition hover:opacity-100" aria-label="Dismiss"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>` |

## No hagas
Tocar fichas existentes, otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 6 `<variant ` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
