# ES-3b · Barra, buscador y detalle en dos idiomas

Toca SOLO: `src/components/Dock.astro`, `src/components/SearchDialog.astro`, `src/components/DetailDialog.astro`
Lee como mucho: esos tres y `src/i18n/ui.ts` (no lo cambies).
Respuesta final en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
En el frontmatter de cada `.astro` que toques:
```ts
import { getLang, localize, useT } from '../i18n/ui';   // ajusta '../' según la carpeta
const lang = getLang(Astro.url);
const t = useT(lang);
```
Sustituye SOLO los textos de esta lista por su clave. En atributos, `attr={t('clave')}`.

## 4 · `src/components/Dock.astro`
`aria-label="Appearance"` → `dock.label`; `"Style"` → `dock.style`; `"Color"` → `dock.color`; los 8 colores → `color.indigo`, `color.ocean`, `color.teal`, `color.emerald`, `color.amber`, `color.rose`, `color.grape`, `color.graphite`; `"Custom color"` → `color.custom`; `"Saved colors"` → `color.saved`; `"Save this color"` (aria-label y title) → `color.save`; `"Toggle dark mode"` → `dark.toggle`. Minimal/Glass/Soft se quedan.

## 5 · `src/components/SearchDialog.astro`
`Search components` (sr-only) → `search.label`; placeholder `Search components…` → `search.button`; `Copied` → `copied`.

## 6 · `src/components/DetailDialog.astro`
`aria-label="Close"` → `detail.close`; `aria-label="Framework"` → `detail.framework`; `Copy code` → `detail.copy`. Los textos de ejemplo `Button` y `Basics` del `<h2>`/`<p>` se quedan (los rellena el script).

## No hagas
Otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes.

## Se comprobará
`pnpm -s build`; `dist/es/index.html` contiene `Guardar este color` y `dist/es/components/button/index.html` contiene `Copiar código` (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
