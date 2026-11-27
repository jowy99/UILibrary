# F1-14 · Componente Toast en el registro

Toca SOLO: `registry/toast.json` (nuevo), `registry/toast.html` (nuevo), `src/lib/styles.ts`
Lee como mucho: `registry/modal.html` (patrón con comportamiento), `registry/alert.html` (iconos) y `src/lib/styles.ts`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## 1 · `src/lib/styles.ts`
Al final de cada objeto de estilo, con `    // Toast` delante:
- minimal: `    toast: 'flex w-80 max-w-full items-start gap-3 rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-900 shadow-lg dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100',`
- glass: `    toast: 'flex w-80 max-w-full items-start gap-3 rounded-2xl border border-white/60 bg-white/75 p-4 text-sm text-stone-900 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-stone-900/75 dark:text-stone-100',`
- soft: `    toast: 'flex w-80 max-w-full items-start gap-3 rounded-2xl bg-white p-4 text-sm text-stone-900 shadow-xl shadow-stone-900/10 dark:bg-stone-800 dark:text-stone-100',`

## 2 · `registry/toast.json`
name `Toast`, category `feedback`, order `3`, icon `<rect x=\"3\" y=\"11\" width=\"14\" height=\"6\" rx=\"2\"/><path d=\"M6 14h6\"/>`, description `Brief, non-blocking messages that disappear on their own.`, groups:
- `static` · `Messages` · `Success, error and with an action.`
- `live` · `Live` · `Shown from a button and announced to screen readers.`

## 3 · `registry/toast.html`
Estructura de un toast (una etiqueta por línea, 2 espacios por nivel):
```html
<div class="ui:toast" role="status">
  <svg class="ui:alert-icon COLOR" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">ICONO</svg>
  <div class="flex-1">
    <p class="font-medium">TÍTULO</p>
    <p class="mt-0.5 text-stone-500 dark:text-stone-400">TEXTO</p>
  </div>
  FINAL
</div>
```
ICONOS iguales a `alert.html` (success, danger). COLOR: success `text-emerald-600 dark:text-emerald-400`; danger `text-red-600 dark:text-red-400`.
FINAL «cerrar» = `<button class="-m-1 grid size-7 place-items-center rounded-md text-stone-400 transition hover:text-stone-700 dark:hover:text-stone-200" aria-label="Dismiss"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>`

Variantes 1-3 SIN bloques (solo marcado, como `alert.html`), con marca ` wide`:

| id | name | group | icono | TÍTULO | TEXTO | FINAL |
|---|---|---|---|---|---|---|
| success | Success | static | success | Changes saved | Your project is live. | cerrar |
| error | Error | static | danger | Couldn't send | Check your connection and try again. | cerrar |
| action | With action | static | success | Message archived | You can find it in Archive. | `<button class="ui:btn ui:btn-sm ui:btn-ghost -my-1">Undo</button>` |

Variante 4 con los 4 bloques (como `modal.html`), marcas ` full tall`:
**id `trigger` · name `Trigger` · group `live`**
- `<preview>`: `<div class="relative grid h-full w-full place-items-center" data-demo="toast">` con `<button class="ui:btn ui:btn-md ui:btn-primary" data-open>Save changes</button>` y el toast «success» (título Changes saved, texto Your project is live., SIN botón cerrar) dentro de `<div class="absolute inset-x-0 bottom-0 flex justify-center" data-toast hidden>` … `</div>`; cierra con `</div>`.
- `<react>`: `import { useEffect, useState } from "react";` · `export function ToastTrigger()` · `const [open, setOpen] = useState(false);` · `useEffect(() => { if (!open) return; const t = setTimeout(() => setOpen(false), 3000); return () => clearTimeout(t); }, [open]);` · devuelve `<>` con el botón `onClick={() => setOpen(true)}` y `<div className="fixed bottom-4 right-4 z-50" aria-live="polite">{open && ( …toast… )}</div>`.
- `<vue>`: `<script setup lang="ts">` con `import { ref, watch } from "vue"; const open = ref(false); watch(open, (v) => { if (v) setTimeout(() => (open.value = false), 3000); });` y en `<template>` el botón `@click="open = true"` y `<div class="fixed bottom-4 right-4 z-50" aria-live="polite">` con el toast con `v-if="open"`.
- `<html>`: el botón con `id="toast-button"`; `<div class="fixed bottom-4 right-4 z-50" aria-live="polite">` con el toast con `id="toast" hidden`; y un `<script>` que al pulsar el botón quita `hidden` y lo vuelve a poner a los 3000 ms (con `clearTimeout` del anterior).

## No hagas
Tocar fichas existentes u otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 4 `<variant `, que el React compile y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
