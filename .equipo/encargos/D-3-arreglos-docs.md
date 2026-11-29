# D-3 · Dos arreglos de las docs nuevas

Toca SOLO: `src/styles/site.css`, `src/pages/docs/[page].astro`. Lee solo lo necesario. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · En móvil, Temas se sale por la derecha
Está mal: a 340 px la tarjeta de «Elige tu color» y el código se salen de la pantalla. Causa: los hijos de las rejillas de `.doc-body` tienen `min-width:auto`, y el bloque de código largo ensancha la columna. Arreglo: en `src/styles/site.css`, justo debajo de la línea que empieza por `.doc-body section {`, añade:
```css
.doc-body > *, .doc-body section > *, .step-body > * { min-width:0; }
```

## 2 · La muestra Glass de Introducción no se distingue
Está mal: en Introducción, la tarjeta «Glass» se ve igual que las otras porque no tiene fondo de color detrás. Arreglo:
a) En `src/pages/docs/[page].astro`, en el `<figure class="card" data-ui-preview={s}>`, cambia `class="card"` por `class:list={['card', { 'styles-glass': s === 'glass' }]}`.
b) Al FINAL de `src/styles/site.css` añade:
```css
.styles-glass .card-stage { background:radial-gradient(60% 80% at 25% 20%, color-mix(in oklch, var(--color-primary-500) 45%, transparent), transparent 70%), radial-gradient(55% 70% at 85% 85%, oklch(0.72 0.14 20 / .45), transparent 70%); }
```

## No hagas
Otros cambios, otros archivos, commits, subagentes, ejecutar órdenes.
