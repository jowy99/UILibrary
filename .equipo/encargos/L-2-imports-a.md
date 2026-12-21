# L-2 · Quitar `localize` sin usar en tres componentes

Toca SOLO: `src/components/DetailDialog.astro`, `src/components/Dock.astro`, `src/components/SearchDialog.astro`
No leas otros archivos. Todo texto, en español de España.

## Ya decidido (no lo cambies)
- En estos tres archivos, `localize` se importa pero no se usa (lo dice `astro check`).

## Haz
En cada uno de los tres archivos, la línea 3 es exactamente:
`import { getLang, localize, useT } from '../i18n/ui';`
Cámbiala por exactamente:
`import { getLang, useT } from '../i18n/ui';`

Un Edit por archivo. No toques ninguna otra línea ni ningún otro import.

## No hagas
Commits, dependencias nuevas, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm check` → 0 errores y sin el aviso de `localize` en esos tres archivos (lo ejecuta quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
