# F2-06b · Cuatro arreglos exactos en `src/pages/docs/[page].astro`

Toca SOLO `src/pages/docs/[page].astro`. No leas nada más. Respuesta final en español de España.

El build falla con `pages is not defined` en `getStaticPaths`: Astro saca `getStaticPaths` fuera del resto del frontmatter, así que no puede usar la constante `pages`. Haz exactamente esto:

1. Línea `return Object.keys(pages).map((page) => ({ params: { page } }));` → `return ['introduction', 'installation', 'theming'].map((page) => ({ params: { page } }));`
2. Línea `const { page } = Astro.props;` → `const { page } = Astro.params as { page: string };`
3. Borra la línea `import { copy } from '../../scripts/site';` del frontmatter (arriba). Dentro del `<script>` del final, justo debajo de `import '../../scripts/theming';`, añade `import { copy } from '../../scripts/site';` (en el navegador no existe lo importado en el frontmatter).
4. En el texto de installation, cambia `in "Copy as" and press` por `in “Copy as” and press` (comillas tipográficas).

Después ejecuta (es obligatorio, sí debes ejecutarlo):
`zsh /private/tmp/claude-501/-Users-sagittarius-Development-UILibrary/c1cfd5e9-c464-43a4-809b-50f50c29a149/scratchpad/comprobar-f2.sh`
Debe acabar en `TODO OK`. Si sale `FALLO: …`, para y copia en tu respuesta las 15 últimas líneas de la salida. No intentes otros arreglos.

## No hagas
Otros cambios, otros archivos, commits, subagentes.

## Respuesta final
Los 4 cambios hechos (sí/no) y la última línea del guion.
