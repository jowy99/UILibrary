# F2-07 · Dos detalles visuales en `src/pages/docs/[page].astro`

Toca SOLO `src/pages/docs/[page].astro`. No leas nada más. Respuesta final en español de España.

## 1 · Botón Copy pegado a su código
Ahora el `<div class="flex justify-end items-start">…Copy…</div>` y el `<pre …>` son hermanos dentro de `space-y-6`, así que quedan 24 px entre botón y caja. Hay 2 casos (installation con `c-install`, theming con `c-theme`). En cada uno, envuelve ESOS DOS elementos en `<div class="space-y-2">` … `</div>`. No cambies nada de dentro.

Queda así (installation):
```html
<div class="space-y-2">
<div class="flex justify-end items-start"><button class="ui-btn ui-btn-sm" data-copy-from="c-install">Copy</button></div>
<pre class="code …igual que ahora…"><code><span id="c-install">npm install tailwindcss @tailwindcss/vite</span></code></pre>
</div>
```

## 2 · Que «primary-950» no se parta
En el texto de theming, sustituye `Components use primary-50 … primary-950.` por
`Components use <code class="whitespace-nowrap">primary-50</code> … <code class="whitespace-nowrap">primary-950</code>.`

## Comprobación (obligatorio ejecutarla)
`zsh /private/tmp/claude-501/-Users-sagittarius-Development-UILibrary/c1cfd5e9-c464-43a4-809b-50f50c29a149/scratchpad/comprobar-f2.sh` → debe acabar en `TODO OK`. Si no, para y copia las 15 últimas líneas.

## No hagas
Otros cambios, otros archivos, commits, subagentes.

## Respuesta final
Los 2 cambios (sí/no) y la última línea del guion.
