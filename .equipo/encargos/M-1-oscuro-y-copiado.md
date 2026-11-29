# M-1 · Modo oscuro según el sistema y «Copiado ✓» en las docs

Toca SOLO: `src/layouts/Base.astro`, `src/pages/docs/[page].astro`
Lee como mucho esos dos archivos. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/layouts/Base.astro`
En el `<script is:inline>` del `<head>`, sustituye la línea
`        if (g('dark') === '1') r.classList.add('dark');`
por exactamente:
```js
        const d = g('dark');
        if (d === '1' || (d === null && matchMedia('(prefers-color-scheme: dark)').matches)) r.classList.add('dark');
```

## 2 · `src/pages/docs/[page].astro`
En el `<script>` del final:
1. Debajo de `import { copy } from '../../scripts/site';` añade `import { useT } from '../../i18n/ui';` y `const t = useT(document.documentElement.lang === 'es' ? 'es' : 'en');`
2. Dentro del `click`, justo después de la línea `if (el) copy(…);`, añade exactamente:
```ts
      if (!el) return;
      const label = btn.textContent;
      btn.textContent = t('docs.copied');
      setTimeout(() => { btn.textContent = label; }, 2000);
```
Nada más.

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
