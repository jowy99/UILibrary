# N-5 · HTML de Skeleton, Stepper y Empty state

Toca SOLO: `registry/skeleton.html`, `registry/stepper.html`, `registry/empty-state.html`. Sustituye el contenido ENTERO de cada uno por exactamente lo indicado. No leas nada más. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `registry/skeleton.html`
```html
<variant id="text" name="Text" group="basic" wide>
<div class="w-full max-w-sm space-y-2.5" role="status" aria-label="Loading">
  <div class="h-4 w-2/3 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div>
  <div class="h-3 w-full animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div>
  <div class="h-3 w-5/6 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div>
</div>
</variant>

<variant id="card" name="Card" group="basic" tall>
<div class="ui:card max-w-64" role="status" aria-label="Loading">
  <div class="aspect-[16/9] animate-pulse bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div>
  <div class="ui:card-body space-y-2.5">
    <div class="h-4 w-3/4 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div>
    <div class="h-3 w-1/2 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div>
  </div>
</div>
</variant>

<variant id="list" name="List" group="basic" wide>
<ul class="w-full max-w-sm space-y-4" role="status" aria-label="Loading">
  <li class="flex items-center gap-3"><div class="size-10 shrink-0 animate-pulse rounded-full bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div><div class="flex-1 space-y-2"><div class="h-3 w-1/2 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div><div class="h-3 w-3/4 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div></div></li>
  <li class="flex items-center gap-3"><div class="size-10 shrink-0 animate-pulse rounded-full bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div><div class="flex-1 space-y-2"><div class="h-3 w-2/5 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div><div class="h-3 w-2/3 animate-pulse rounded-md bg-stone-200 motion-reduce:animate-none dark:bg-stone-800"></div></div></li>
</ul>
</variant>
```

## 2 · `registry/stepper.html`
```html
<variant id="horizontal" name="Horizontal" group="horizontal" full>
<ol class="flex w-full max-w-lg items-center gap-2 text-sm">
  <li class="flex items-center gap-2"><span class="grid size-7 shrink-0 place-items-center rounded-full bg-primary-600 text-white"><svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"/></svg></span><span class="font-medium">Account<span class="sr-only">, completed</span></span></li>
  <li class="h-px min-w-6 flex-1 bg-primary-600" aria-hidden="true"></li>
  <li class="flex items-center gap-2" aria-current="step"><span class="grid size-7 shrink-0 place-items-center rounded-full border-2 border-primary-600 font-semibold text-primary-700 dark:text-primary-300">2</span><span class="font-medium">Plan</span></li>
  <li class="h-px min-w-6 flex-1 bg-stone-300 dark:bg-stone-700" aria-hidden="true"></li>
  <li class="flex items-center gap-2 text-stone-500 dark:text-stone-400"><span class="grid size-7 shrink-0 place-items-center rounded-full border border-stone-300 dark:border-stone-700">3</span><span>Payment</span></li>
</ol>
</variant>

<variant id="vertical" name="Vertical" group="vertical" tall>
<ol class="w-full max-w-xs space-y-0">
  <li class="relative flex gap-3 pb-6"><span class="absolute top-8 bottom-0 left-3.5 w-px bg-primary-600" aria-hidden="true"></span><span class="grid size-7 shrink-0 place-items-center rounded-full bg-primary-600 text-white"><svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"/></svg></span><div><p class="text-sm font-medium">Create account<span class="sr-only">, completed</span></p><p class="text-xs text-stone-500 dark:text-stone-400">Email and password.</p></div></li>
  <li class="relative flex gap-3 pb-6" aria-current="step"><span class="absolute top-8 bottom-0 left-3.5 w-px bg-stone-300 dark:bg-stone-700" aria-hidden="true"></span><span class="grid size-7 shrink-0 place-items-center rounded-full border-2 border-primary-600 text-sm font-semibold text-primary-700 dark:text-primary-300">2</span><div><p class="text-sm font-medium">Choose a plan</p><p class="text-xs text-stone-500 dark:text-stone-400">You can change it later.</p></div></li>
  <li class="flex gap-3 text-stone-500 dark:text-stone-400"><span class="grid size-7 shrink-0 place-items-center rounded-full border border-stone-300 text-sm dark:border-stone-700">3</span><div><p class="text-sm font-medium">Payment</p><p class="text-xs">Card or bank transfer.</p></div></li>
</ol>
</variant>
```

## 3 · `registry/empty-state.html`
```html
<variant id="first" name="First item" group="basic" wide tall>
<div class="grid w-full max-w-sm justify-items-center gap-3 rounded-2xl border border-dashed border-stone-300 px-6 py-10 text-center dark:border-stone-700">
  <span class="grid size-12 place-items-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300"><svg class="size-6" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H8l1.5 2h6A1.5 1.5 0 0 1 17 8.5v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 14.5zM10 9.5v4M8 11.5h4"/></svg></span>
  <h3 class="text-base font-semibold">No projects yet</h3>
  <p class="max-w-xs text-sm text-stone-500 dark:text-stone-400">Create your first project and it will show up here.</p>
  <button class="ui:btn ui:btn-md ui:btn-primary mt-2">New project</button>
</div>
</variant>

<variant id="search" name="No results" group="search" wide tall>
<div class="grid w-full max-w-sm justify-items-center gap-3 px-6 py-10 text-center" role="status">
  <span class="grid size-12 place-items-center rounded-full bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400"><svg class="size-6" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="5.5"/><path d="m13 13 4 4"/></svg></span>
  <h3 class="text-base font-semibold">No results for “lamp”</h3>
  <p class="max-w-xs text-sm text-stone-500 dark:text-stone-400">Check the spelling or try a shorter word.</p>
  <button class="ui:btn ui:btn-md ui:btn-outline mt-2">Clear search</button>
</div>
</variant>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes. Respeta las comillas tipográficas “ ”.
