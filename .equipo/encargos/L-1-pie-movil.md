# L-1 · El pie no queda tapado por el dock en móvil

Toca SOLO: `src/styles/site.css`, `src/lib/codegen.ts`
No leas otros archivos. Todo texto, en español de España.

## Ya decidido (no lo cambies)
- En móvil (<640 px) el dock fijo mide unos 146 px desde el borde inferior y tapa el último enlace del pie, que solo tiene 8rem de relleno inferior.
- Arreglo: 11rem de relleno inferior en el pie solo por debajo de 640 px.

## Haz
1. En `src/styles/site.css`, justo DESPUÉS de la línea que empieza por `@media (min-width:768px) { .site-footer-in { grid-template-columns:2fr 1fr 1fr 1fr; } }` (hacia la línea 357), inserta esta línea nueva, literal:
   `@media (max-width:639px) { .site-footer-in { padding-bottom:11rem; } }`
2. En `src/lib/codegen.ts`, línea 21, cambia `(m, sp: string, a: string)` por `(_m, sp: string, a: string)`. Nada más en esa línea.

Antes de cada Edit, búscalo con Grep para confirmar que está una sola vez. Un Edit por cambio.

## No hagas
Commits, dependencias nuevas, otros archivos, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm test` en verde y `grep -c "padding-bottom:11rem" src/styles/site.css` → 1 (lo ejecuta quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (archivo y línea). No improvises.
