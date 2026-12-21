# L-3 · Quitar imports sin usar en tres archivos

Toca SOLO: `src/components/Sidebar.astro`, `src/layouts/Base.astro`, `src/pages/components/[slug].astro`
No leas otros archivos. Todo texto, en español de España.

## Haz (un Edit por archivo; no toques nada más)
1. `src/components/Sidebar.astro`, línea 3:
   `import { getLang, localize, switchTo, useT } from '../i18n/ui';`
   → `import { getLang, localize, useT } from '../i18n/ui';`
2. `src/layouts/Base.astro`, línea 9:
   `import { getLang, localize, switchTo, useT } from '../i18n/ui';`
   → `import { getLang, switchTo, useT } from '../i18n/ui';`
3. `src/pages/components/[slug].astro`, línea 4:
   `import { components, CATEGORIES, isNew } from '../../lib/registry';`
   → `import { components, isNew } from '../../lib/registry';`

Fíjate: en Sidebar se queda `localize` y se va `switchTo`; en Base es al revés.

## No hagas
Commits, dependencias nuevas, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm check` → 0 errores y sin esos tres avisos (lo ejecuta quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
