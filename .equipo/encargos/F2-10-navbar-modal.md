# F2-10 · Una variante más en Navbar y en Modal

Toca SOLO: `registry/navbar.html`, `registry/modal.html`
Lee como mucho esos dos archivos.
Respuesta final en español de España. Textos visibles en inglés, exactamente como aquí. No tienes consola: no ejecutes nada.

## 1 · `registry/navbar.html`
Inserta este bloque justo DESPUÉS del `</variant>` de `id="search"` (y antes de `id="mobile"`), con una línea en blanco antes y después:
```html
<variant id="avatar" name="With avatar" group="desktop" full>
<nav class="ui:navbar max-w-xl" aria-label="Main">
  <a href="#" class="ui:nav-brand"><span class="size-5 rounded-md bg-primary-600" aria-hidden="true"></span>Acme</a>
  <div class="hidden gap-4 sm:flex">
    <a href="#" class="ui:nav-link" aria-current="page">Dashboard</a>
    <a href="#" class="ui:nav-link">Projects</a>
  </div>
  <button class="ui:btn ui:btn-sm ui:btn-ghost ml-auto" aria-label="Notifications"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8a5 5 0 0 1 10 0c0 5 2 6 2 6H3s2-1 2-6M8.5 17a1.5 1.5 0 0 0 3 0"/></svg></button>
  <button class="grid size-8 shrink-0 place-items-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700 dark:bg-primary-900 dark:text-primary-200" aria-label="Account: Ana López">AL</button>
</nav>
</variant>
```

## 2 · `registry/modal.html`
Al final del archivo, tras el último `</variant>`, añade una línea en blanco y una copia completa del bloque `<variant id="info" …> … </variant>` (sus 4 partes) con SOLO estos cambios:
- Cabecera: `<variant id="success" name="Success" group="basic" wide>`
- Botón que abre: texto `Publish` (sigue `ui:btn-primary`).
- Título: `Project published`
- Texto: `Your changes are live. Share the link with your team.`
- Botón de cerrar: `Done`
- Dentro del `<dialog>`, justo ANTES del `<h2>`, este icono:
  - en `<preview>`, `<vue>` y `<html>`:
    `<span class="mb-3 grid size-10 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" aria-hidden="true"><svg class="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 10 3.5 3.5L15 7"/></svg></span>`
  - en `<react>`, lo mismo con `className=`, `strokeWidth="2"`, `strokeLinecap="round"`, `strokeLinejoin="round"` y `aria-hidden="true"`.
- En `<react>`, la función se llama `ModalSuccess`.
- En `<html>`, cambia todos los ids/referencias `modal-info` → `modal-success` (incluidos `-title` y el `getElementById`).

## No hagas
Otros archivos, tocar variantes existentes, commits, subagentes, ejecutar órdenes.

## Se comprobará
`pnpm -s test && pnpm -s build` y las páginas en el navegador (lo hace quien encarga).
