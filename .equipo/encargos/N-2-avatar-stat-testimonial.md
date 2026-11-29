# N-2 · HTML de Avatar, Stat y Testimonial

Toca SOLO: `registry/avatar.html`, `registry/stat.html`, `registry/testimonial.html`. Sustituye el contenido ENTERO de cada uno por exactamente lo indicado. No leas nada más. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `registry/avatar.html`
```html
<variant id="sizes" name="Sizes" group="sizes">
<div class="flex items-center gap-3">
  <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-8 bg-violet-600 text-xs" role="img" aria-label="Ana López">AL</span>
  <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-10 bg-sky-600 text-sm" role="img" aria-label="Jorge Ríos">JR</span>
  <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-14 bg-orange-600 text-lg" role="img" aria-label="María Luna">ML</span>
</div>
</variant>

<variant id="status" name="With status" group="status">
<div class="flex items-center gap-4">
  <span class="relative inline-block">
    <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-10 bg-sky-600 text-sm" aria-hidden="true">JR</span>
    <span class="absolute right-0 bottom-0 size-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-stone-900"></span>
    <span class="sr-only">Jorge Ríos, online</span>
  </span>
  <span class="relative inline-block">
    <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-10 bg-violet-600 text-sm" aria-hidden="true">AL</span>
    <span class="absolute right-0 bottom-0 size-3 rounded-full bg-amber-400 ring-2 ring-white dark:ring-stone-900"></span>
    <span class="sr-only">Ana López, away</span>
  </span>
  <span class="relative inline-block">
    <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-10 bg-orange-600 text-sm" aria-hidden="true">ML</span>
    <span class="absolute right-0 bottom-0 size-3 rounded-full bg-red-500 ring-2 ring-white dark:ring-stone-900"></span>
    <span class="sr-only">María Luna, busy</span>
  </span>
</div>
</variant>

<variant id="group" name="Group" group="group">
<div class="flex -space-x-2" role="img" aria-label="Ana, Jorge, María and 4 more">
  <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-9 bg-violet-600 text-xs ring-2 ring-white dark:ring-stone-900">AL</span>
  <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-9 bg-sky-600 text-xs ring-2 ring-white dark:ring-stone-900">JR</span>
  <span class="grid shrink-0 place-items-center rounded-full font-semibold text-white size-9 bg-orange-600 text-xs ring-2 ring-white dark:ring-stone-900">ML</span>
  <span class="grid size-9 shrink-0 place-items-center rounded-full bg-stone-200 text-xs font-semibold text-stone-700 ring-2 ring-white dark:bg-stone-700 dark:text-stone-200 dark:ring-stone-900">+4</span>
</div>
</variant>
```

## 2 · `registry/stat.html`
```html
<variant id="trend" name="With trend" group="basic">
<div class="ui:card ui:card-body max-w-64">
  <p class="ui:muted">Revenue</p>
  <p class="mt-1 text-3xl font-semibold tracking-tight tabular-nums">€12,480</p>
  <p class="mt-2 inline-flex items-center gap-1 text-sm font-medium text-emerald-700 dark:text-emerald-400"><svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 4l5 6h-3v6H8v-6H5z"/></svg>12.5% <span class="font-normal text-stone-500 dark:text-stone-400">vs last month</span></p>
</div>
</variant>

<variant id="down" name="Negative trend" group="basic">
<div class="ui:card ui:card-body max-w-64">
  <p class="ui:muted">Churn rate</p>
  <p class="mt-1 text-3xl font-semibold tracking-tight tabular-nums">3.1%</p>
  <p class="mt-2 inline-flex items-center gap-1 text-sm font-medium text-red-700 dark:text-red-400"><svg class="size-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 16l-5-6h3V4h4v6h3z"/></svg>0.4 pts <span class="font-normal text-stone-500 dark:text-stone-400">vs last month</span></p>
</div>
</variant>

<variant id="sparkline" name="With sparkline" group="visual">
<div class="ui:card ui:card-body max-w-64">
  <div class="flex items-baseline justify-between"><p class="ui:muted">Active users</p><span class="text-sm font-medium text-emerald-700 dark:text-emerald-400">+8%</span></div>
  <p class="mt-1 text-3xl font-semibold tracking-tight tabular-nums">2,318</p>
  <svg class="mt-3 h-10 w-full text-primary-600 dark:text-primary-400" viewBox="0 0 100 36" preserveAspectRatio="none" role="img" aria-label="Rising over the last 8 weeks"><path d="M0 26 L14 22 L28 27 L42 17 L56 19 L70 11 L84 14 L100 6 L100 36 L0 36Z" fill="currentColor" opacity=".15"/><path d="M0 26 L14 22 L28 27 L42 17 L56 19 L70 11 L84 14 L100 6" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
</div>
</variant>

<variant id="progress" name="With progress" group="visual">
<div class="ui:card ui:card-body max-w-64">
  <div class="flex items-baseline justify-between"><p class="ui:muted">Storage</p><p class="text-sm font-medium tabular-nums">7.2 / 10 GB</p></div>
  <div class="mt-3 h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" aria-label="Storage used"><div class="h-full w-[72%] rounded-full bg-primary-600"></div></div>
  <p class="mt-2 ui:muted">2.8 GB left</p>
</div>
</variant>

<variant id="row" name="Row of four" group="row" full>
<dl class="ui:card grid w-full max-w-3xl grid-cols-2 divide-stone-200 sm:grid-cols-4 sm:divide-x dark:divide-stone-800">
  <div class="p-5"><dt class="ui:muted">Visitors</dt><dd class="mt-1 text-2xl font-semibold tabular-nums">48.2k</dd></div>
  <div class="p-5"><dt class="ui:muted">Sign-ups</dt><dd class="mt-1 text-2xl font-semibold tabular-nums">1,204</dd></div>
  <div class="p-5"><dt class="ui:muted">Conversion</dt><dd class="mt-1 text-2xl font-semibold tabular-nums">2.5%</dd></div>
  <div class="p-5"><dt class="ui:muted">Revenue</dt><dd class="mt-1 text-2xl font-semibold tabular-nums">€12.4k</dd></div>
</dl>
</variant>
```

## 3 · `registry/testimonial.html`
```html
<variant id="quote" name="Quote" group="basic" wide>
<figure class="ui:card ui:card-body max-w-80">
  <p class="text-amber-500" role="img" aria-label="5 out of 5 stars">★★★★★</p>
  <blockquote class="mt-3 text-sm text-stone-700 dark:text-stone-300"><p>“I copied the sign-in form and ten minutes later it had our colors.”</p></blockquote>
  <figcaption class="mt-4 flex items-center gap-3">
    <span class="grid size-9 shrink-0 place-items-center rounded-full bg-violet-600 text-xs font-semibold text-white" aria-hidden="true">MR</span>
    <span><span class="block text-sm font-semibold">Marta Ruiz</span><span class="block text-xs text-stone-500 dark:text-stone-400">CTO at Lumen</span></span>
  </figcaption>
</figure>
</variant>

<variant id="large" name="Large" group="large" full>
<figure class="ui:card max-w-2xl p-8 text-center">
  <blockquote class="text-xl font-medium text-balance"><p>“The best part: the code is ours. No fighting a dependency.”</p></blockquote>
  <figcaption class="mt-6 flex items-center justify-center gap-3">
    <span class="grid size-10 shrink-0 place-items-center rounded-full bg-sky-600 text-sm font-semibold text-white" aria-hidden="true">DS</span>
    <span class="text-left"><span class="block text-sm font-semibold">David Sanz</span><span class="block text-xs text-stone-500 dark:text-stone-400">Front-end lead at Kora</span></span>
  </figcaption>
</figure>
</variant>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes. Respeta las comillas tipográficas “ ” de los textos.
