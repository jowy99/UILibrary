# S-1 · Conectar los cuatro estilos nuevos en la web

Toca SOLO: `src/pages/docs/[page].astro`, `src/styles/global.css`, `src/components/Dock.astro`, `src/styles/site.css`. Lee solo lo necesario. Respuesta en español de España. No tienes consola: no ejecutes nada.
(Las recetas ya están en `src/lib/styles.ts`: `elevated`, `clay`, `outline`, `aurora`.)

## 1 · `src/pages/docs/[page].astro`
Sustituye `const styleNames = { minimal: 'Minimal', glass: 'Glass', soft: 'Soft' } as const;` por:
`const styleNames = { minimal: 'Minimal', glass: 'Glass', soft: 'Soft', elevated: 'Elevated', clay: 'Clay', outline: 'Outline', aurora: 'Aurora' } as const;`

## 2 · `src/styles/global.css`
Sustituye las tres líneas
```css
html[data-ui="minimal"] [data-pane="minimal"],
html[data-ui="glass"] [data-pane="glass"],
html[data-ui="soft"] [data-pane="soft"] { display: contents; }
```
por
```css
html[data-ui="minimal"] [data-pane="minimal"],
html[data-ui="glass"] [data-pane="glass"],
html[data-ui="soft"] [data-pane="soft"],
html[data-ui="elevated"] [data-pane="elevated"],
html[data-ui="clay"] [data-pane="clay"],
html[data-ui="outline"] [data-pane="outline"],
html[data-ui="aurora"] [data-pane="aurora"] { display: contents; }
```

## 3 · `src/components/Dock.astro`
Debajo de `<button aria-pressed="false" data-ui="soft">Soft</button>` añade:
```astro
    <button aria-pressed="false" data-ui="elevated">Elevated</button>
    <button aria-pressed="false" data-ui="clay">Clay</button>
    <button aria-pressed="false" data-ui="outline">Outline</button>
    <button aria-pressed="false" data-ui="aurora">Aurora</button>
```

## 4 · `src/styles/site.css` (al FINAL)
```css
/* Con siete estilos, la fila de estilos de la barra se desplaza en pantallas estrechas */
.dock #styles { max-width:100%; overflow-x:auto; scrollbar-width:none; }
.dock #styles::-webkit-scrollbar { display:none; }
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
