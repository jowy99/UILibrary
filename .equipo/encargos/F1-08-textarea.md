# F1-08 · Componente Textarea en el registro

Toca SOLO: `registry/textarea.json` (nuevo), `registry/textarea.html` (nuevo)
Lee como mucho: `registry/input.json` y `registry/input.html`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)
Sin fichas nuevas: `ui:label`, `ui:hint`, `ui:hint-error`, `ui:field`, `ui:field-default`, `ui:field-invalid`.

### `registry/textarea.json`
name `Textarea`, category `forms`, order `4`, icon `<rect x=\"3\" y=\"4\" width=\"14\" height=\"12\" rx=\"1.5\"/><path d=\"M6 8h8M6 11h5\"/>`, description `Multi-line text for messages, comments and descriptions.`, groups:
- `basic` · `Basic` · `Label, placeholder and an optional counter.`
- `states` · `States` · `Disabled and invalid.`

### `registry/textarea.html`
Todas con marcas ` wide tall`. Estructura (CAMPO = `ui:field-default` salvo «invalid» → `ui:field-invalid`; una etiqueta por línea, 2 espacios por nivel):

```html
<label class="block w-full max-w-64">
  <span class="ui:label">ETIQUETA</span>
  <textarea class="ui:field CAMPO min-h-24 resize-y" rows="4" ATRIBUTOS>TEXTO</textarea>
  EXTRA
</label>
```
`ATRIBUTOS`, `TEXTO` y `EXTRA` solo si se indican (si no, quítalos sin dejar espacios dobles).

| id | name | group | ETIQUETA | ATRIBUTOS | TEXTO | EXTRA |
|---|---|---|---|---|---|---|
| default | Default | basic | Message | `placeholder="Tell us more…"` | — | — |
| counter | With counter | basic | Bio | `placeholder="A few words about you" maxlength="280"` | — | `<span class="ui:hint text-right">0 / 280</span>` |
| disabled | Disabled | states | Notes | `disabled` | `Locked while the report is processing.` | — |
| invalid | Invalid | states | Feedback | `aria-invalid="true"` | — | `<span class="ui:hint-error">Please write at least 20 characters.</span>` |

## No hagas
Tocar `styles.ts` u otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 4 `<variant ` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
