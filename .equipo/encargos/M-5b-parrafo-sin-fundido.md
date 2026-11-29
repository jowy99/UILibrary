# M-5b · El párrafo principal de la portada entra sin fundido

Toca SOLO: `src/styles/global.css`, `src/pages/index.astro`. Lee solo las líneas indicadas. Respuesta en español de España. No tienes consola: no ejecutes nada.

Causa medida: el párrafo bajo el título es el elemento más grande en móvil y, al empezar con opacidad 0, retrasa la métrica de carga (2,4 s). Sin fundido baja a 1,1 s y la portada da 100.

1. `src/styles/global.css`: justo debajo de la línea que empieza por `.reveal { animation: reveal`, añade:
```css
@keyframes rise { from { translate: 0 14px; } }
.reveal-rise { animation-name: rise; }
```
2. `src/pages/index.astro`: en el `<p class="reveal mt-5 max-w-lg …"` (el párrafo bajo el `<h1>`), cambia `class="reveal mt-5` por `class="reveal reveal-rise mt-5`. Nada más.

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
