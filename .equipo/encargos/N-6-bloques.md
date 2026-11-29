# N-6 · HTML de los cuatro bloques

Toca SOLO: `registry/hero-section.html`, `registry/feature-grid.html`, `registry/pricing-section.html`, `registry/testimonials-section.html`. Sustituye el contenido ENTERO de cada uno por exactamente lo indicado. No leas nada más. Respuesta en español de España. No tienes consola: no ejecutes nada. Respeta las comillas tipográficas “ ”.

## 1 · `registry/hero-section.html`
```html
<variant id="centered" name="Centered" group="centered" full xtall>
<section class="mx-auto grid w-full max-w-2xl justify-items-center gap-5 px-4 py-12 text-center">
  <span class="ui:badge ui:badge-sm ui:badge-primary">New · Shifts on mobile</span>
  <h1 class="text-4xl font-semibold tracking-tight text-balance">Run your team without spreadsheets</h1>
  <p class="max-w-lg text-lg text-stone-600 text-pretty dark:text-stone-400">Shifts, holidays and payroll in one place. Set it up in an afternoon.</p>
  <div class="flex flex-wrap justify-center gap-3">
    <a href="#" class="ui:btn ui:btn-lg ui:btn-primary">Start free trial</a>
    <a href="#" class="ui:btn ui:btn-lg ui:btn-outline">See a demo</a>
  </div>
  <p class="text-sm text-stone-500 dark:text-stone-400">14 days free · No card needed</p>
</section>
</variant>

<variant id="split" name="Split" group="split" full xtall>
<section class="grid w-full max-w-4xl items-center gap-10 px-4 py-12 md:grid-cols-2">
  <div class="grid gap-5">
    <h1 class="text-4xl font-semibold tracking-tight text-balance">Your shop, open while you sleep</h1>
    <p class="text-lg text-stone-600 text-pretty dark:text-stone-400">Take orders, payments and bookings online. No code.</p>
    <div class="flex flex-wrap gap-3">
      <a href="#" class="ui:btn ui:btn-lg ui:btn-primary">Create your shop</a>
      <a href="#" class="ui:btn ui:btn-lg ui:btn-ghost">Pricing →</a>
    </div>
  </div>
  <div class="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary-300 via-primary-500 to-primary-800" role="img" aria-label="Screenshot of the shop dashboard"></div>
</section>
</variant>
```

## 2 · `registry/feature-grid.html`
```html
<variant id="cards" name="Three features" group="cards" full xtall>
<section class="w-full max-w-4xl px-4 py-10">
  <h2 class="text-center text-3xl font-semibold tracking-tight text-balance">Everything your team needs</h2>
  <p class="mx-auto mt-3 max-w-lg text-center text-stone-600 text-pretty dark:text-stone-400">Three tools that replace a drawer full of spreadsheets.</p>
  <div class="mt-8 grid gap-4 sm:grid-cols-3">
    <div class="ui:card ui:card-body"><span class="grid size-10 place-items-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300"><svg class="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="4" width="14" height="13" rx="2"/><path d="M3 8h14M7 2.5v3M13 2.5v3"/></svg></span><h3 class="ui:card-title mt-4">Shifts</h3><p class="ui:card-text">Drag people into shifts. Everyone gets a notice.</p></div>
    <div class="ui:card ui:card-body"><span class="grid size-10 place-items-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300"><svg class="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 3a5 5 0 0 0-5 5v3l-1.5 3h13L15 11V8a5 5 0 0 0-5-5ZM8 16a2 2 0 0 0 4 0"/></svg></span><h3 class="ui:card-title mt-4">Reminders</h3><p class="ui:card-text">By email and on the phone, before every shift.</p></div>
    <div class="ui:card ui:card-body"><span class="grid size-10 place-items-center rounded-xl bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300"><svg class="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 16V10M10 16V4M16 16v-7"/></svg></span><h3 class="ui:card-title mt-4">Reports</h3><p class="ui:card-text">Hours and costs per person in one click.</p></div>
  </div>
</section>
</variant>
```

## 3 · `registry/pricing-section.html`
```html
<variant id="three" name="Three plans" group="three" full xtall>
<section class="w-full max-w-4xl px-4 py-10" aria-labelledby="pricing-title">
  <h2 id="pricing-title" class="text-center text-3xl font-semibold tracking-tight">Simple pricing</h2>
  <p class="mx-auto mt-3 max-w-md text-center text-stone-600 dark:text-stone-400">Start free. Change or cancel any time.</p>
  <div class="mt-8 grid gap-4 sm:grid-cols-3">
    <section class="ui:card ui:card-body"><h3 class="ui:card-title">Free</h3><p class="mt-2 text-3xl font-semibold tabular-nums">€0</p><p class="ui:muted">Up to 5 people</p><a href="#" class="ui:btn ui:btn-md ui:btn-outline mt-6 w-full">Start</a></section>
    <section class="ui:card ui:card-body ring-2 ring-primary-600 dark:ring-primary-400"><div class="flex items-center justify-between gap-2"><h3 class="ui:card-title">Team</h3><span class="ui:badge ui:badge-sm ui:badge-primary">Popular</span></div><p class="mt-2 text-3xl font-semibold tabular-nums">€4 <span class="text-sm font-normal text-stone-500 dark:text-stone-400">/person/month</span></p><p class="ui:muted">Unlimited people</p><a href="#" class="ui:btn ui:btn-md ui:btn-primary mt-6 w-full">Start free trial</a></section>
    <section class="ui:card ui:card-body"><h3 class="ui:card-title">Company</h3><p class="mt-2 text-3xl font-semibold">Custom</p><p class="ui:muted">SSO and an account manager</p><a href="#" class="ui:btn ui:btn-md ui:btn-outline mt-6 w-full">Contact sales</a></section>
  </div>
  <p class="mt-6 text-center text-sm text-stone-500 dark:text-stone-400">Prices without VAT. Billed yearly saves 20%.</p>
</section>
</variant>
```

## 4 · `registry/testimonials-section.html`
```html
<variant id="grid" name="Three quotes" group="grid" full xtall>
<section class="w-full max-w-4xl px-4 py-10">
  <h2 class="text-center text-3xl font-semibold tracking-tight text-balance">Teams that stopped using spreadsheets</h2>
  <div class="mt-8 grid gap-4 sm:grid-cols-3">
    <figure class="ui:card ui:card-body"><blockquote class="text-sm text-stone-700 dark:text-stone-300"><p>“Setting up shifts went from a morning to ten minutes.”</p></blockquote><figcaption class="mt-4 text-sm"><span class="block font-semibold">Laura Gil</span><span class="text-stone-500 dark:text-stone-400">Café Norte</span></figcaption></figure>
    <figure class="ui:card ui:card-body"><blockquote class="text-sm text-stone-700 dark:text-stone-300"><p>“Nobody misses a shift now. The reminders just work.”</p></blockquote><figcaption class="mt-4 text-sm"><span class="block font-semibold">Pablo Ortiz</span><span class="text-stone-500 dark:text-stone-400">Clínica Sur</span></figcaption></figure>
    <figure class="ui:card ui:card-body"><blockquote class="text-sm text-stone-700 dark:text-stone-300"><p>“Payroll day used to hurt. Not any more.”</p></blockquote><figcaption class="mt-4 text-sm"><span class="block font-semibold">Elena Vidal</span><span class="text-stone-500 dark:text-stone-400">Taller Vidal</span></figcaption></figure>
  </div>
</section>
</variant>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
