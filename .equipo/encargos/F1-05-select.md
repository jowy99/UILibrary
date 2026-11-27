# F1-05 · Componente Select en el registro

Toca SOLO: `registry/select.json` (nuevo), `registry/select.html` (nuevo)
Lee como mucho: `registry/input.json` y `registry/input.html`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)

No hay fichas nuevas: se usan las de Input (`ui:label`, `ui:hint`, `ui:hint-error`, `ui:field`, `ui:field-default`, `ui:field-invalid`).

### `registry/select.json`
name `Select`, category `forms`, order `1`, icon `<rect x=\"3\" y=\"6\" width=\"14\" height=\"8\" rx=\"1.5\"/><path d=\"m11.5 9 1.5 1.5L14.5 9\"/>`, description `Native dropdowns styled to match. Accessible and comfortable on mobile.`, groups:
- `basic` · `Basic` · `A label, the options and an optional hint.`
- `states` · `States` · `Disabled and invalid.`

### `registry/select.html`
Todas con la marca ` wide`. Estructura común (CAMPO = `ui:field-default` salvo en «invalid», que lleva `ui:field-invalid`):

```html
<label class="block w-full max-w-64">
  <span class="ui:label">ETIQUETA</span>
  <span class="relative block">
    <select class="ui:field CAMPO appearance-none pr-9">
      OPCIONES
    </select>
    <svg class="pointer-events-none absolute right-3 top-1/2 z-10 size-4 -translate-y-1/2 text-stone-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 8 4 4 4-4"/></svg>
  </span>
  EXTRA
</label>
```
Cada `<option>` en su línea con 6 espacios de sangría. EXTRA solo si se indica (en su línea, 2 espacios).

| id | name | group | ETIQUETA | OPCIONES | EXTRA |
|---|---|---|---|---|---|
| default | Default | basic | Framework | `<option>React</option>` `<option>Vue</option>` `<option>Svelte</option>` | — |
| with-hint | With hint | basic | Country | `<option>Spain</option>` `<option>Portugal</option>` `<option>France</option>` | `<span class="ui:hint">Used for taxes and shipping.</span>` |
| grouped | Grouped | basic | Timezone | `<optgroup label="Europe">` + `<option>Madrid (UTC+1)</option>` + `<option>London (UTC+0)</option>` + `</optgroup>` + `<optgroup label="America">` + `<option>New York (UTC−5)</option>` + `</optgroup>` (las `<option>` dentro de `optgroup` con 8 espacios) | — |
| disabled | Disabled | states | Plan | `<option>Free</option>` y el `<select …>` lleva además el atributo `disabled` después de `class="…"` | — |
| invalid | Invalid | states | Role | `<option value="">Choose a role…</option>` `<option>Admin</option>` `<option>Editor</option>`; el `<select …>` lleva además `aria-invalid="true"` | `<span class="ui:hint-error">Select a role to continue.</span>` |

## No hagas

Tocar `styles.ts` u otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará

`pnpm build` sin errores, 5 `<variant ` en `select.html` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja

Para y escribe qué has encontrado (línea). No improvises.
