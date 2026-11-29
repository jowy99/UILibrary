# M-4 · Fuentes sin bloquear el primer pintado

Toca SOLO `src/layouts/Base.astro`. Lee solo ese archivo. Respuesta en español de España. No tienes consola: no ejecutes nada.

Sustituye la línea
`    <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />`
por exactamente estas tres:
```astro
    <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400;500&display=swap" />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400;500&display=swap" media="print" onload="this.media='all'" />
    <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400;500&display=swap" /></noscript>
```
Nada más.

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
