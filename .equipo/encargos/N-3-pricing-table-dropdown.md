# N-3 · HTML de Pricing, Table y Dropdown menu

Toca SOLO: `registry/pricing.html`, `registry/table.html`, `registry/dropdown-menu.html`. Sustituye el contenido ENTERO de cada uno por exactamente lo indicado. No leas nada más. Respuesta en español de España. No tienes consola: no ejecutes nada.

## 1 · `registry/pricing.html`
```html
<variant id="plan" name="Plan" group="plans" tall>
<section class="ui:card ui:card-body max-w-64" aria-labelledby="plan-basic">
  <h3 id="plan-basic" class="ui:card-title">Basic</h3>
  <p class="mt-3 flex items-baseline gap-1"><span class="text-4xl font-semibold tracking-tight tabular-nums">€9</span><span class="ui:muted">/month</span></p>
  <ul class="mt-5 space-y-2 text-sm">
    <li class="flex gap-2"><svg class="mt-0.5 size-4 shrink-0 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"/></svg>3 projects</li>
    <li class="flex gap-2"><svg class="mt-0.5 size-4 shrink-0 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"/></svg>Email support</li>
  </ul>
  <a href="#" class="ui:btn ui:btn-md ui:btn-outline mt-6 w-full">Choose Basic</a>
</section>
</variant>

<variant id="featured" name="Featured" group="plans" tall>
<section class="ui:card ui:card-body relative max-w-64 ring-2 ring-primary-600 dark:ring-primary-400" aria-labelledby="plan-pro">
  <div class="flex items-center justify-between gap-2"><h3 id="plan-pro" class="ui:card-title">Pro</h3><span class="ui:badge ui:badge-sm ui:badge-primary">Most popular</span></div>
  <p class="mt-3 flex items-baseline gap-1"><span class="text-4xl font-semibold tracking-tight tabular-nums">€19</span><span class="ui:muted">/month</span></p>
  <ul class="mt-5 space-y-2 text-sm">
    <li class="flex gap-2"><svg class="mt-0.5 size-4 shrink-0 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"/></svg>Unlimited projects</li>
    <li class="flex gap-2"><svg class="mt-0.5 size-4 shrink-0 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"/></svg>Team of 5</li>
    <li class="flex gap-2"><svg class="mt-0.5 size-4 shrink-0 text-primary-600 dark:text-primary-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"/></svg>Priority support</li>
  </ul>
  <a href="#" class="ui:btn ui:btn-md ui:btn-primary mt-6 w-full">Start free trial</a>
  <p class="mt-2 text-center text-xs text-stone-500 dark:text-stone-400">14 days free. No card needed.</p>
</section>
</variant>

<variant id="three" name="Three plans" group="table" full xtall>
<div class="w-full max-w-3xl">
  <fieldset class="mx-auto flex w-max gap-1 rounded-full bg-stone-100 p-1 text-sm dark:bg-stone-800">
    <legend class="sr-only">Billing period</legend>
    <label class="cursor-pointer rounded-full px-4 py-1.5 has-checked:bg-white has-checked:shadow-sm dark:has-checked:bg-stone-700"><input type="radio" name="billing" class="sr-only" checked> Monthly</label>
    <label class="cursor-pointer rounded-full px-4 py-1.5 has-checked:bg-white has-checked:shadow-sm dark:has-checked:bg-stone-700"><input type="radio" name="billing" class="sr-only"> Yearly <span class="text-emerald-700 dark:text-emerald-400">−20%</span></label>
  </fieldset>
  <div class="mt-6 grid gap-4 sm:grid-cols-3">
    <section class="ui:card ui:card-body"><h3 class="ui:card-title">Free</h3><p class="mt-2 text-3xl font-semibold tabular-nums">€0</p><p class="ui:muted">For trying it out</p><a href="#" class="ui:btn ui:btn-sm ui:btn-outline mt-5 w-full">Start</a></section>
    <section class="ui:card ui:card-body ring-2 ring-primary-600 dark:ring-primary-400"><div class="flex items-center justify-between gap-2"><h3 class="ui:card-title">Pro</h3><span class="ui:badge ui:badge-sm ui:badge-primary">Popular</span></div><p class="mt-2 text-3xl font-semibold tabular-nums">€19</p><p class="ui:muted">For small teams</p><a href="#" class="ui:btn ui:btn-sm ui:btn-primary mt-5 w-full">Start free trial</a></section>
    <section class="ui:card ui:card-body"><h3 class="ui:card-title">Business</h3><p class="mt-2 text-3xl font-semibold tabular-nums">€49</p><p class="ui:muted">For growing companies</p><a href="#" class="ui:btn ui:btn-sm ui:btn-outline mt-5 w-full">Contact sales</a></section>
  </div>
</div>
</variant>
```

## 2 · `registry/table.html`
```html
<variant id="basic" name="Basic" group="basic" full>
<div class="ui:card max-w-2xl overflow-x-auto">
  <table class="w-full text-sm">
    <caption class="sr-only">Invoices</caption>
    <thead class="border-b border-stone-200 dark:border-stone-800"><tr><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400">Invoice</th><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400">Date</th><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400 text-right">Amount</th></tr></thead>
    <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
      <tr><td class="px-4 py-3 font-medium">INV-1024</td><td class="px-4 py-3 text-stone-500 dark:text-stone-400">Nov 28</td><td class="px-4 py-3 text-right tabular-nums">€190.00</td></tr>
      <tr><td class="px-4 py-3 font-medium">INV-1023</td><td class="px-4 py-3 text-stone-500 dark:text-stone-400">Nov 14</td><td class="px-4 py-3 text-right tabular-nums">€49.00</td></tr>
      <tr><td class="px-4 py-3 font-medium">INV-1022</td><td class="px-4 py-3 text-stone-500 dark:text-stone-400">Oct 31</td><td class="px-4 py-3 text-right tabular-nums">€1,240.50</td></tr>
    </tbody>
  </table>
</div>
</variant>

<variant id="status" name="With status" group="status" full>
<div class="ui:card max-w-2xl overflow-x-auto">
  <table class="w-full text-sm">
    <caption class="sr-only">Customers</caption>
    <thead class="border-b border-stone-200 dark:border-stone-800"><tr><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400">Customer</th><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400">Status</th><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400 text-right">Amount</th><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400"><span class="sr-only">Actions</span></th></tr></thead>
    <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
      <tr><td class="px-4 py-3"><div class="flex items-center gap-3"><span class="grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white bg-violet-600" aria-hidden="true">AL</span><span class="font-medium">Ana López</span></div></td><td class="px-4 py-3"><span class="ui:badge ui:badge-sm ui:badge-success">Paid</span></td><td class="px-4 py-3 text-right tabular-nums">€19.00</td><td class="px-4 py-3 text-right"><a href="#" class="text-sm font-medium text-primary-600 hover:underline dark:text-primary-400">View<span class="sr-only"> Ana López</span></a></td></tr>
      <tr><td class="px-4 py-3"><div class="flex items-center gap-3"><span class="grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white bg-sky-600" aria-hidden="true">JR</span><span class="font-medium">Jorge Ríos</span></div></td><td class="px-4 py-3"><span class="ui:badge ui:badge-sm ui:badge-danger">Overdue</span></td><td class="px-4 py-3 text-right tabular-nums">€9.00</td><td class="px-4 py-3 text-right"><a href="#" class="text-sm font-medium text-primary-600 hover:underline dark:text-primary-400">View<span class="sr-only"> Jorge Ríos</span></a></td></tr>
      <tr><td class="px-4 py-3"><div class="flex items-center gap-3"><span class="grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white bg-orange-600" aria-hidden="true">ML</span><span class="font-medium">María Luna</span></div></td><td class="px-4 py-3"><span class="ui:badge ui:badge-sm ui:badge-neutral">Trial</span></td><td class="px-4 py-3 text-right tabular-nums">€0.00</td><td class="px-4 py-3 text-right"><a href="#" class="text-sm font-medium text-primary-600 hover:underline dark:text-primary-400">View<span class="sr-only"> María Luna</span></a></td></tr>
    </tbody>
  </table>
</div>
</variant>

<variant id="select" name="Selectable" group="select" full>
<div class="ui:card max-w-2xl overflow-x-auto">
  <table class="w-full text-sm">
    <caption class="sr-only">Files</caption>
    <thead class="border-b border-stone-200 dark:border-stone-800"><tr><th scope="col" class="w-10 py-3 pl-4"><input type="checkbox" class="ui:check" aria-label="Select all files"></th><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400">Name</th><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-stone-500 dark:text-stone-400 text-right">Size</th></tr></thead>
    <tbody class="divide-y divide-stone-200 dark:divide-stone-800">
      <tr class="has-checked:bg-primary-50 dark:has-checked:bg-primary-950/40"><td class="py-3 pl-4"><input type="checkbox" class="ui:check" aria-label="Select report.pdf" checked></td><td class="px-4 py-3 font-medium">report.pdf</td><td class="px-4 py-3 text-right tabular-nums">2.4 MB</td></tr>
      <tr class="has-checked:bg-primary-50 dark:has-checked:bg-primary-950/40"><td class="py-3 pl-4"><input type="checkbox" class="ui:check" aria-label="Select logo.svg"></td><td class="px-4 py-3 font-medium">logo.svg</td><td class="px-4 py-3 text-right tabular-nums">18 KB</td></tr>
      <tr class="has-checked:bg-primary-50 dark:has-checked:bg-primary-950/40"><td class="py-3 pl-4"><input type="checkbox" class="ui:check" aria-label="Select budget.xlsx"></td><td class="px-4 py-3 font-medium">budget.xlsx</td><td class="px-4 py-3 text-right tabular-nums">96 KB</td></tr>
    </tbody>
  </table>
</div>
</variant>
```

## 3 · `registry/dropdown-menu.html`
```html
<variant id="actions" name="Actions" group="actions" tall>
<details class="group relative inline-block">
  <summary class="ui:btn ui:btn-md ui:btn-outline cursor-pointer list-none [&::-webkit-details-marker]:hidden">Options <svg class="size-4 transition group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5.5 7.5 10 12l4.5-4.5z"/></svg></summary>
  <div class="ui:card absolute left-0 z-10 mt-2 w-52 p-1 shadow-lg">
    <a href="#" class="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none dark:hover:bg-stone-800 dark:focus-visible:bg-stone-800">Edit <kbd class="font-mono text-xs text-stone-500">E</kbd></a>
    <a href="#" class="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none dark:hover:bg-stone-800 dark:focus-visible:bg-stone-800">Duplicate <kbd class="font-mono text-xs text-stone-500">⌘D</kbd></a>
    <a href="#" class="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none dark:hover:bg-stone-800 dark:focus-visible:bg-stone-800">Share</a>
    <hr class="my-1 border-stone-200 dark:border-stone-800">
    <a href="#" class="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 focus-visible:bg-red-50 focus-visible:outline-none dark:text-red-400 dark:hover:bg-red-950/40 dark:focus-visible:bg-red-950/40">Delete</a>
  </div>
</details>
</variant>

<variant id="account" name="Account" group="account" tall>
<details class="group relative inline-block">
  <summary class="flex cursor-pointer list-none items-center gap-2 rounded-full p-1 pr-3 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-primary-500 dark:hover:bg-stone-800 [&::-webkit-details-marker]:hidden"><span class="grid size-8 place-items-center rounded-full bg-violet-600 text-xs font-semibold text-white" aria-hidden="true">AL</span><span class="text-sm font-medium">Ana López</span></summary>
  <div class="ui:card absolute left-0 z-10 mt-2 w-56 p-1 shadow-lg">
    <p class="px-3 py-2 text-xs text-stone-500 dark:text-stone-400">Signed in as<br><span class="text-sm font-medium text-stone-900 dark:text-stone-100">ana@lumen.dev</span></p>
    <hr class="my-1 border-stone-200 dark:border-stone-800">
    <a href="#" class="block rounded-lg px-3 py-2 text-sm hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none dark:hover:bg-stone-800 dark:focus-visible:bg-stone-800">Profile</a>
    <a href="#" class="block rounded-lg px-3 py-2 text-sm hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none dark:hover:bg-stone-800 dark:focus-visible:bg-stone-800">Settings</a>
    <hr class="my-1 border-stone-200 dark:border-stone-800">
    <a href="#" class="block rounded-lg px-3 py-2 text-sm hover:bg-stone-100 focus-visible:bg-stone-100 focus-visible:outline-none dark:hover:bg-stone-800 dark:focus-visible:bg-stone-800">Sign out</a>
  </div>
</details>
</variant>
```

## No hagas
Otros archivos, commits, subagentes, ejecutar órdenes.
