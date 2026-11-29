# M-5 · Animación de entrada de la portada solo con CSS

Toca SOLO: `src/styles/global.css`, `src/pages/index.astro`
Lee como mucho: `src/styles/global.css` (líneas 45-60) y en `src/pages/index.astro` el `<script>` del final. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/styles/global.css`
Sustituye estas dos líneas:
`.reveal { opacity: 0; translate: 0 14px; transition: opacity .6s cubic-bezier(.2,.8,.2,1), translate .6s cubic-bezier(.2,.8,.2,1); transition-delay: calc(var(--i, 0) * 70ms); }`
`.reveal.in { opacity: 1; translate: 0 0; }`
por exactamente:
```css
@keyframes reveal { from { opacity: 0; translate: 0 14px; } }
.reveal { animation: reveal .6s cubic-bezier(.2,.8,.2,1) both; animation-delay: calc(var(--i, 0) * 70ms); }
```
Y sustituye `@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; translate: none; } }` por `@media (prefers-reduced-motion: reduce) { .reveal { animation: none; } }`.

## 2 · `src/pages/index.astro`
Borra la línea `  import '../scripts/reveal';` del `<script>` del final. Si el `<script>` se queda vacío, borra el `<script>` entero. No borres el archivo `src/scripts/reveal.ts` (lo borra quien encarga).

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
