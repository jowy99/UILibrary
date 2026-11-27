# F1-13 · Componente Modal en el registro (con comportamiento)

Toca SOLO: `registry/modal.json` (nuevo), `registry/modal.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/tabs.html` (es el PATRÓN de componente con comportamiento: bloques `<preview>`, `<react>`, `<vue>`, `<html>`), `registry/tabs.json` y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Al final de cada objeto de estilo, con `    // Modal` delante:
- minimal: `    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-xl border border-stone-200 bg-white p-6 text-stone-900 shadow-2xl backdrop:bg-stone-950/40 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100',`
- glass: `    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-3xl border border-white/60 bg-white/75 p-6 text-stone-900 shadow-2xl backdrop-blur-xl backdrop:bg-stone-950/30 dark:border-white/10 dark:bg-stone-900/75 dark:text-stone-100',`
- soft: `    modal: 'm-auto w-[min(28rem,calc(100vw-2rem))] rounded-3xl bg-white p-7 text-stone-900 shadow-2xl shadow-stone-900/20 backdrop:bg-stone-950/40 dark:bg-stone-900 dark:text-stone-100',`

En `sizes`, al final:
```ts
  'modal-title': 'text-lg font-semibold',
  'modal-text': 'mt-2 text-sm text-stone-500 dark:text-stone-400',
  'modal-actions': 'mt-6 flex justify-end gap-2',
```

## 2 · `registry/modal.json`
name `Modal`, category `feedback`, order `2`, icon `<rect x=\"3\" y=\"3\" width=\"14\" height=\"14\" rx=\"2\"/><rect x=\"6\" y=\"7\" width=\"8\" height=\"6\" rx=\"1\"/>`, description `Native <dialog> windows: focus, Escape and the backdrop come for free.`, groups:
- `basic` · `Basic` · `Confirm, inform or ask for input.`

(En JSON escapa `<dialog>` tal cual, no hace falta nada especial.)

## 3 · `registry/modal.html`
3 variantes, todas con marca ` wide`, cada una con los 4 bloques como `tabs.html`. Contenido del diálogo de cada una:

| id | name | BOTÓN QUE ABRE | TÍTULO | TEXTO | CUERPO EXTRA | ACCIONES |
|---|---|---|---|---|---|---|
| confirm | Confirm | `ui:btn ui:btn-md ui:btn-danger` «Delete project» | Delete project? | This can't be undone. All files will be removed. | — | `ui:btn ui:btn-md ui:btn-outline` «Cancel» (cierra) + `ui:btn ui:btn-md ui:btn-danger` «Delete» (cierra) |
| form | With form | `ui:btn ui:btn-md ui:btn-outline` «Rename» | Rename project | Choose a name your team will recognise. | `<label class="mt-4 block"><span class="ui:label">Name</span><input class="ui:field ui:field-default" type="text" value="Website redesign"></label>` (en varias líneas) | «Cancel» outline (cierra) + `ui:btn-primary` «Save» (cierra) |
| info | Info | `ui:btn ui:btn-md ui:btn-primary` «What's new» | What's new in 2.0 | Faster search, dark mode and a cleaner editor. | — | solo `ui:btn ui:btn-md ui:btn-primary` «Got it» (cierra) |

**`<preview>`**:
```html
<div data-demo="dialog">
  <button class="BOTÓN" data-open>TEXTO BOTÓN</button>
  <dialog class="ui:modal">
    <h2 class="ui:modal-title">TÍTULO</h2>
    <p class="ui:modal-text">TEXTO</p>
    CUERPO EXTRA
    <div class="ui:modal-actions">
      ACCIONES (los que cierran llevan data-close)
    </div>
  </dialog>
</div>
```

**`<react>`**: `import { useId, useRef } from "react";` · `export function ModalNOMBRE()` (Confirm/Form/Info) · `const ref = useRef<HTMLDialogElement>(null); const id = useId();` · fragmento `<>` con el botón (`onClick={() => ref.current?.showModal()}`) y `<dialog ref={ref} className="ui:modal" aria-labelledby={id}>` con `<h2 id={id} …>`. Los botones que cierran: `onClick={() => ref.current?.close()}`. Atributos en camelCase (`className`, `defaultValue` en el input de «form`).

**`<vue>`**: `<script setup lang="ts">` con `import { ref, useId } from "vue"; const dialog = ref<HTMLDialogElement>(); const id = useId();` y `<template>` con `@click="dialog?.showModal()"`, `<dialog ref="dialog" class="ui:modal" :aria-labelledby="id">`, `<h2 :id="id" …>`, cerrar con `@click="dialog?.close()"`. En «form» el input con `value` normal.

**`<html>`**: botón con `onclick="document.getElementById('modal-ID').showModal()"`; `<dialog id="modal-ID" class="ui:modal" aria-labelledby="modal-ID-title">`; `<h2 id="modal-ID-title" …>`; los botones que cierran dentro de `<form method="dialog" class="ui:modal-actions">` (sin onclick). (ID = el id de la variante.)

## No hagas
Tocar fichas existentes u otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 3 `<variant `, que el React compile y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
