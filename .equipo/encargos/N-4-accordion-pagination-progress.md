# N-4 · HTML de Accordion, Pagination y Progress

Toca SOLO: `registry/accordion.html`, `registry/pagination.html`, `registry/progress.html`. Sustituye el contenido ENTERO de cada uno por exactamente lo indicado. No leas nada más. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `registry/accordion.html`
```html
<variant id="faq" name="FAQ" group="basic" wide tall>
<div class="w-full max-w-md divide-y divide-stone-200 dark:divide-stone-800">
  <details class="group py-3" open>
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-medium focus-visible:outline-2 focus-visible:outline-primary-500 [&::-webkit-details-marker]:hidden">Can I change plans later?<svg class="size-4 shrink-0 text-stone-500 transition group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5.5 7.5 10 12l4.5-4.5z"/></svg></summary>
    <p class="mt-2 text-sm text-stone-600 dark:text-stone-400">Yes, at any time. We prorate the difference on your next invoice.</p>
  </details>
  <details class="group py-3">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-medium focus-visible:outline-2 focus-visible:outline-primary-500 [&::-webkit-details-marker]:hidden">Is there a free trial?<svg class="size-4 shrink-0 text-stone-500 transition group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5.5 7.5 10 12l4.5-4.5z"/></svg></summary>
    <p class="mt-2 text-sm text-stone-600 dark:text-stone-400">14 days on every paid plan. No card needed.</p>
  </details>
  <details class="group py-3">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md font-medium focus-visible:outline-2 focus-visible:outline-primary-500 [&::-webkit-details-marker]:hidden">Do you offer refunds?<svg class="size-4 shrink-0 text-stone-500 transition group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5.5 7.5 10 12l4.5-4.5z"/></svg></summary>
    <p class="mt-2 text-sm text-stone-600 dark:text-stone-400">Within 30 days of your first payment, no questions asked.</p>
  </details>
</div>
</variant>

<variant id="cards" name="Cards" group="cards" wide tall>
<div class="grid w-full max-w-md gap-3">
  <details class="ui:card group" open>
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500 [&::-webkit-details-marker]:hidden">Shipping<svg class="size-4 shrink-0 text-stone-500 transition group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5.5 7.5 10 12l4.5-4.5z"/></svg></summary>
    <p class="px-4 pb-4 text-sm text-stone-600 dark:text-stone-400">Orders ship in 1–2 working days. Free over €50.</p>
  </details>
  <details class="ui:card group">
    <summary class="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500 [&::-webkit-details-marker]:hidden">Returns<svg class="size-4 shrink-0 text-stone-500 transition group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5.5 7.5 10 12l4.5-4.5z"/></svg></summary>
    <p class="px-4 pb-4 text-sm text-stone-600 dark:text-stone-400">30 days to change your mind. We send the label.</p>
  </details>
</div>
</variant>
```

## 2 · `registry/pagination.html`
```html
<variant id="numbers" name="Numbers" group="basic" wide>
<nav aria-label="Pagination" class="flex items-center gap-1 text-sm">
  <a href="#" class="grid size-9 place-items-center rounded-lg text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800" aria-label="Previous page"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m12 5-5 5 5 5"/></svg></a>
  <a href="#" class="grid size-9 place-items-center rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800">1</a>
  <a href="#" class="grid size-9 place-items-center rounded-lg bg-primary-600 font-medium text-white" aria-current="page">2</a>
  <a href="#" class="grid size-9 place-items-center rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800">3</a>
  <span class="grid size-9 place-items-center text-stone-400" aria-hidden="true">…</span>
  <a href="#" class="grid size-9 place-items-center rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800">12</a>
  <a href="#" class="grid size-9 place-items-center rounded-lg text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800" aria-label="Next page"><svg class="size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m8 5 5 5-5 5"/></svg></a>
</nav>
</variant>

<variant id="simple" name="Previous and next" group="simple" wide>
<nav aria-label="Pagination" class="flex w-full max-w-md items-center justify-between gap-4 text-sm">
  <a href="#" class="ui:btn ui:btn-sm ui:btn-outline">← Previous</a>
  <p class="text-stone-500 dark:text-stone-400">Page <span class="font-medium text-stone-900 tabular-nums dark:text-stone-100">2</span> of <span class="tabular-nums">12</span></p>
  <a href="#" class="ui:btn ui:btn-sm ui:btn-outline">Next →</a>
</nav>
</variant>
```

## 3 · `registry/progress.html`
```html
<variant id="bar" name="Bar" group="bar" wide>
<div class="w-full max-w-sm">
  <div class="flex items-baseline justify-between text-sm"><span id="upload-label">Uploading report.pdf</span><span class="text-stone-500 tabular-nums dark:text-stone-400">64%</span></div>
  <div class="mt-2 h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" role="progressbar" aria-labelledby="upload-label" aria-valuenow="64" aria-valuemin="0" aria-valuemax="100"><div class="h-full w-[64%] rounded-full bg-primary-600 transition-[width]"></div></div>
</div>
</variant>

<variant id="steps" name="Thin with steps" group="bar" wide>
<div class="w-full max-w-sm">
  <p class="text-sm font-medium">Step 2 of 4 · Your plan</p>
  <div class="mt-2 grid grid-cols-4 gap-1.5" role="progressbar" aria-label="Sign-up progress" aria-valuenow="2" aria-valuemin="0" aria-valuemax="4">
    <span class="h-1.5 rounded-full bg-primary-600"></span><span class="h-1.5 rounded-full bg-primary-600"></span><span class="h-1.5 rounded-full bg-stone-200 dark:bg-stone-800"></span><span class="h-1.5 rounded-full bg-stone-200 dark:bg-stone-800"></span>
  </div>
</div>
</variant>

<variant id="circle" name="Circle" group="circle">
<div class="relative size-20" role="progressbar" aria-label="Profile completed" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <svg class="size-full -rotate-90" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" fill="none" stroke-width="3" class="stroke-stone-200 dark:stroke-stone-800"/><circle cx="18" cy="18" r="15.5" fill="none" stroke-width="3" stroke-linecap="round" stroke-dasharray="97.4" stroke-dashoffset="24.4" class="stroke-primary-600"/></svg>
  <span class="absolute inset-0 grid place-items-center text-sm font-semibold tabular-nums">75%</span>
</div>
</variant>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
