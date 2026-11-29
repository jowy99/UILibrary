# ES-2 · Portada y catálogo en dos idiomas

Toca SOLO: `src/pages/index.astro`, `src/pages/components/index.astro`, `src/pages/es/index.astro` (nuevo), `src/pages/es/components/index.astro` (nuevo)
Lee como mucho: esos dos archivos existentes y `src/i18n/ui.ts` (no lo cambies).
Respuesta final en español de España. No tienes consola: no ejecutes nada.

## Ya decidido
- En el frontmatter de cada página existente añade:
  ```ts
  import { getLang, localize, useT } from '../i18n/ui';   // en components/index.astro: '../../i18n/ui'
  const lang = getLang(Astro.url);
  const t = useT(lang);
  ```
- Cada texto de la lista de abajo se sustituye por su clave. Si el texto está en un atributo (`title=`, `placeholder=`, `aria-label=`), usa `attr={t('clave')}`. No traduzcas nada que no esté en la lista (nombres de componentes, Minimal/Glass/Soft, React/Vue/HTML se quedan).
- Todo `href="/…"` interno pasa por `localize(lang, '…')`; las anclas `#…` no.

## `src/pages/index.astro`
- `title="UILibrary · Copy. Paste. Ship."` → `title={t('home.title')}`
- `Copy. Paste. Ship.` (h1) → `home.h1`
- `Accessible components for React, Vue and plain HTML. Pick a style…` → `home.lead`
- `Browse components` → `home.browse`
- `Quick access` (botón y h2) → `home.quick`
- `Jump straight to a group or a component.` → `home.quickLead`
- `Browse {g.title} →` → `{t('home.browseGroup', { group: t(('cat.' + g.id) as 'cat.basics') })}`
- Cualquier otro `{g.title}` → `{t(('cat.' + g.id) as 'cat.basics')}`
- El objeto `blurbs` se elimina; donde se usa `blurbs[g.id]` pon `t(('home.blurb.' + g.id) as 'home.blurb.basics')`
- `All components` → `home.all`
- `Any framework` / `Copy as React, Vue or HTML. Same markup, same classes.` → `home.f1.title` / `home.f1.text`
- `Three styles` / `Minimal, Glass and Soft. Switch…` → `home.f2.title` / `home.f2.text`
- `Your colors` / `Pick any color, save your favourites…` → `home.f3.title` / `home.f3.text`

## `src/pages/components/index.astro`
- `title="Components · UILibrary"` → `cat.title`; h1 `Components` → `nav.components`; `Every component, live…` → `cat.lead`
- `Search components` (sr-only) → `search.label`; placeholder `Search by name or use…` → `cat.search`
- `aria-label="Category"` → `cat.category`; botón `All` → `cat.all`; botones de cada categoría (si muestran el título) → `t(('cat.' + id) as 'cat.basics')`
- `aria-label="Type"` → `cat.type`; `Any` → `cat.any`; `Static` → `cat.static`; `Interactive` → `cat.interactive`
- `Sort` → `cat.sort`; opciones `Category` → `cat.sortCategory`, `A–Z` → `cat.sortAz`, `Most variants` → `cat.sortVariants`
- `{… === 1 ? 'variant' : 'variants'}` (2 sitios) → `{… === 1 ? t('cat.variant') : t('cat.variants')}`
- Si alguna tarjeta muestra el título de categoría, igual que arriba con `cat.<id>`.
- `No components match.` → `cat.none`; `Clear filters` → `cat.clear`
- El enlace de cada tarjeta: `href={localize(lang, `/components/${c.slug}`)}`

## Páginas nuevas en español (exactamente esto)
`src/pages/es/index.astro`:
```astro
---
import Page from '../index.astro';
---
<Page />
```
`src/pages/es/components/index.astro`:
```astro
---
import Page from '../../components/index.astro';
---
<Page />
```

## No hagas
Otros archivos, cambiar `ui.ts`, commits, subagentes, mejoras no pedidas, ejecutar órdenes.

## Se comprobará
`pnpm -s build`; en `dist/es/index.html` aparece `Copia. Pega. Publica.` y en `dist/es/components/index.html` `Quitar filtros` (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
