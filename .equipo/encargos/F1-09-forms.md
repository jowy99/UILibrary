# F1-09 · Formularios completos (Login form) en el registro

Toca SOLO: `registry/login-form.json` (nuevo), `registry/login-form.html` (nuevo)
Lee como mucho: `registry/card.html`, `registry/input.html` y `registry/checkbox.html`.
Tu respuesta final, en español de España. Textos visibles en inglés, exactamente como aquí.

## Ya decidido (no lo cambies)
Sin fichas nuevas. Se usan: `ui:card`, `ui:card-body`, `ui:card-title`, `ui:card-text`, `ui:label`, `ui:hint`, `ui:field`, `ui:field-default`, `ui:check`, `ui:check-label`, `ui:btn`, `ui:btn-md`, `ui:btn-primary`, `ui:btn-outline`, `ui:btn-ghost`.

### `registry/login-form.json`
name `Login form`, category `forms`, order `5`, icon `<rect x=\"4\" y=\"9\" width=\"12\" height=\"8\" rx=\"2\"/><path d=\"M7 9V7a3 3 0 0 1 6 0v2\"/>`, description `Complete forms built from the other components. Copy the whole block.`, groups:
- `auth` · `Authentication` · `Sign in and create an account.`
- `contact` · `Contact` · `Get in touch and subscribe.`

### `registry/login-form.html`
Todas con marcas ` wide xtall`. Cada formulario: `<form class="ui:card max-w-72" onsubmit="return false">` + `<div class="ui:card-body space-y-4">` … `</div>` + `</form>`. Una etiqueta por línea, 2 espacios por nivel. Un campo = `<label class="block">` + `<span class="ui:label">ETIQUETA</span>` + `<input class="ui:field ui:field-default" …>` + `</label>`.

**login · Sign in · auth**
1. `<div>` con `<h3 class="ui:card-title">Welcome back</h3>` y `<p class="ui:card-text">Sign in to your workspace.</p>`
2. campo Email: `type="email" placeholder="you@example.com" autocomplete="email"`
3. campo Password: `type="password" placeholder="••••••••" autocomplete="current-password"`
4. `<div class="flex items-center justify-between">` con `<label class="ui:check-label"><input type="checkbox" class="ui:check" checked> Remember me</label>` (en varias líneas) y `<a href="#" class="text-sm font-medium text-primary-600 hover:underline dark:text-primary-400">Forgot?</a>`
5. `<button class="ui:btn ui:btn-md ui:btn-primary w-full">Sign in</button>`

**signup · Sign up · auth**
1. `<div>` con `<h3 class="ui:card-title">Create your account</h3>` y `<p class="ui:card-text">Free for 14 days. No card needed.</p>`
2. campo Name: `type="text" placeholder="Ana García" autocomplete="name"`
3. campo Email: `type="email" placeholder="you@example.com" autocomplete="email"`
4. campo Password: `type="password" placeholder="At least 8 characters" autocomplete="new-password"`
5. `<button class="ui:btn ui:btn-md ui:btn-primary w-full">Create account</button>`

**contact · Contact · contact**
1. `<div>` con `<h3 class="ui:card-title">Get in touch</h3>` y `<p class="ui:card-text">We reply within one business day.</p>`
2. campo Email: `type="email" placeholder="you@example.com" autocomplete="email"`
3. `<label class="block">` + `<span class="ui:label">Message</span>` + `<textarea class="ui:field ui:field-default min-h-20 resize-y" rows="3" placeholder="How can we help?"></textarea>` + `</label>`
4. `<button class="ui:btn ui:btn-md ui:btn-primary w-full">Send message</button>`

**newsletter · Newsletter · contact**
1. `<div>` con `<h3 class="ui:card-title">Stay in the loop</h3>` y `<p class="ui:card-text">One email a month. Unsubscribe anytime.</p>`
2. campo Email: `type="email" placeholder="you@example.com" autocomplete="email"`
3. `<button class="ui:btn ui:btn-md ui:btn-primary w-full">Subscribe</button>`
4. `<p class="ui:hint text-center">We never share your email.</p>`

## No hagas
Tocar `styles.ts` u otros archivos, commits, subagentes, mejoras no pedidas, ejecutar órdenes o crear guiones.

## Se comprobará
`pnpm build` sin errores, 4 `<variant ` y la página en el navegador (lo hace quien encarga).

## Si algo no encaja
Para y escribe qué has encontrado (línea). No improvises.
