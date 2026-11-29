# N-1 · Cuatro variantes nuevas de Card

Toca SOLO `registry/card.html`. Lee solo ese archivo (para ver el formato). Respuesta en español de España. Textos visibles en inglés, exactamente como aquí. No tienes consola: no ejecutes nada.

Al FINAL de `registry/card.html`, tras el último `</variant>`, añade una línea en blanco y estos cuatro bloques, exactamente (separados por una línea en blanco):

```html
<variant id="article" name="Article" group="content" wide tall>
<article class="ui:card relative max-w-72">
  <div class="aspect-[16/9] bg-gradient-to-br from-primary-300 to-primary-700" role="img" aria-label="Cover: color swatches on a desk"></div>
  <div class="ui:card-body">
    <span class="ui:badge ui:badge-sm ui:badge-primary">Guide</span>
    <h3 class="ui:card-title mt-3"><a href="#" class="after:absolute after:inset-0 focus-visible:underline focus-visible:outline-none">How to pick an accessible palette</a></h3>
    <p class="ui:card-text"><time datetime="2026-11-12">Nov 12</time> · 6 min read</p>
  </div>
</article>
</variant>

<variant id="event" name="Event" group="content" wide>
<article class="ui:card max-w-80">
  <div class="ui:card-body flex gap-4">
    <div class="flex w-14 shrink-0 flex-col items-center rounded-xl border border-stone-200 py-2 dark:border-stone-700" aria-hidden="true">
      <span class="text-[11px] font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">Dec</span>
      <span class="text-2xl font-semibold leading-none">14</span>
    </div>
    <div class="min-w-0">
      <h3 class="ui:card-title">Accessibility workshop</h3>
      <p class="ui:card-text"><time datetime="2026-12-14T18:00">Dec 14, 6:00 PM</time> · Online</p>
      <div class="mt-3 flex items-center gap-3">
        <div class="flex -space-x-2" role="img" aria-label="12 people attending">
          <span class="grid size-7 place-items-center rounded-full bg-violet-500 text-[10px] font-semibold text-white ring-2 ring-white dark:ring-stone-900">MR</span>
          <span class="grid size-7 place-items-center rounded-full bg-sky-600 text-[10px] font-semibold text-white ring-2 ring-white dark:ring-stone-900">JL</span>
          <span class="grid size-7 place-items-center rounded-full bg-stone-200 text-[10px] font-semibold text-stone-700 ring-2 ring-white dark:bg-stone-700 dark:text-stone-200 dark:ring-stone-900">+10</span>
        </div>
        <button class="ui:btn ui:btn-sm ui:btn-primary ml-auto">RSVP</button>
      </div>
    </div>
  </div>
</article>
</variant>

<variant id="notification" name="Notification" group="content" wide>
<article class="ui:card max-w-80">
  <div class="ui:card-body flex items-start gap-3">
    <span class="grid size-9 shrink-0 place-items-center rounded-full bg-sky-600 text-xs font-semibold text-white" aria-hidden="true">JR</span>
    <div class="min-w-0 flex-1">
      <p class="text-sm"><strong class="font-semibold">Jorge Ríos</strong> commented on <strong class="font-semibold">Landing page</strong></p>
      <p class="ui:card-text">“Shall we try Soft on mobile?” · <time datetime="PT2M">2 min ago</time></p>
      <div class="mt-3 flex gap-2">
        <button class="ui:btn ui:btn-sm ui:btn-primary">Reply</button>
        <button class="ui:btn ui:btn-sm ui:btn-outline">View</button>
      </div>
    </div>
    <span class="mt-1.5 size-2 shrink-0 rounded-full bg-primary-500"><span class="sr-only">Unread</span></span>
  </div>
</article>
</variant>

<variant id="overlay" name="Image overlay" group="content" tall>
<article class="ui:card relative max-w-64">
  <div class="aspect-[4/5] bg-gradient-to-br from-primary-400 via-primary-600 to-stone-900" role="img" aria-label="Lamps glowing in a dark room"></div>
  <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-white">
    <p class="text-xs font-medium uppercase tracking-wide text-white/80">Collection</p>
    <h3 class="mt-1 text-lg font-semibold"><a href="#" class="after:absolute after:inset-0 focus-visible:underline focus-visible:outline-none">Night shift</a></h3>
    <p class="mt-1 text-sm text-white/80">12 lamps for late work.</p>
  </div>
</article>
</variant>
```

## No hagas
Otros archivos, cambiar variantes existentes, commits, subagentes, ejecutar órdenes.
