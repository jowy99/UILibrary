# F-8 · Atajos de teclado y su ventana de ayuda

Toca SOLO: `src/components/KeysDialog.astro` (nuevo), `src/scripts/site.ts`
Lee como mucho `src/scripts/site.ts` y `src/components/SearchDialog.astro` (este solo para copiar el estilo; no lo cambies). Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `src/components/KeysDialog.astro` (nuevo, exactamente)
```astro
---
import { getLang, useT } from '../i18n/ui';
const t = useT(getLang(Astro.url));
const rows = [
  [['/'], 'keys.search'], [['←', '→'], 'keys.prevnext'], [['C'], 'keys.copy'], [['D'], 'keys.dark'], [['?'], 'keys.help'],
] as const;
---
<dialog id="keys" class="m-auto w-[min(440px,calc(100vw-1.5rem))] bg-transparent p-0" aria-labelledby="keys-title">
  <div class="panel p-5">
    <div class="mb-4 flex items-center justify-between gap-3">
      <h2 id="keys-title" class="text-lg font-semibold tracking-tight">{t('keys.title')}</h2>
      <form method="dialog"><button class="icon-btn" aria-label={t('detail.close')}><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button></form>
    </div>
    <dl class="grid gap-3 text-sm">
      {rows.map(([keys, label]) => (
        <div class="flex items-center justify-between gap-4">
          <dt>{t(label)}</dt>
          <dd class="flex gap-1">{keys.map((k) => <kbd class="min-w-6 rounded-md border border-b-2 border-[var(--line-strong)] px-1.5 text-center font-mono text-xs">{k}</kbd>)}</dd>
        </div>
      ))}
    </dl>
  </div>
</dialog>
```

## 2 · `src/scripts/site.ts`
Justo DESPUÉS de la línea `addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { … } });` (la del ⌘K), añade exactamente:
```ts
/* Atajos de teclado (no actúan mientras se escribe o hay una ventana abierta) */
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
  const a = document.activeElement;
  if (a?.matches('input, textarea, select, [contenteditable="true"]') || document.querySelector('dialog[open]')) return;
  const inWidget = !!a?.closest('[role="tablist"], [role="radiogroup"], [role="menu"], [data-demo]');
  const click = (sel: string) => document.querySelector<HTMLElement>(sel)?.click();
  if (e.key === '/') { e.preventDefault(); openSearch(); }
  else if (e.key === '?') { e.preventDefault(); document.querySelector<HTMLDialogElement>('#keys')?.showModal(); }
  else if (e.key === 'd' || e.key === 'D') click('#dark-toggle');
  else if (e.key === 'ArrowLeft' && !inWidget) click('.doc-pn-link:not(.doc-pn-next)');
  else if (e.key === 'ArrowRight' && !inWidget) click('.doc-pn-next');
  else if ((e.key === 'c' || e.key === 'C') && a?.classList.contains('card')) a.querySelector<HTMLElement>('.card-copy:not(.card-share):not(.card-fav)')?.click();
});
document.querySelectorAll('[data-open-keys]').forEach((b) => b.addEventListener('click', () => document.querySelector<HTMLDialogElement>('#keys')?.showModal()));
document.getElementById('keys')?.addEventListener('click', (e) => { const d = e.currentTarget as HTMLDialogElement; if (e.target === d) d.close(); });
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
