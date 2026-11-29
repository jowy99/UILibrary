import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const registryDir = join(__dirname, '..', 'registry');

const VALID_CATEGORIES = ['basics', 'forms', 'navigation', 'feedback', 'data', 'marketing', 'blocks'];

// ── Parse args ──────────────────────────────────────────────
const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Usage: pnpm new:component "Name" --category basics|forms|navigation|feedback|data|marketing|blocks');
  process.exit(1);
}

const name = args[0];
const categoryIndex = args.indexOf('--category');

if (categoryIndex === -1 || !args[categoryIndex + 1]) {
  console.error('Usage: pnpm new:component "Name" --category basics|forms|navigation|feedback|data|marketing|blocks');
  process.exit(1);
}

const category = args[categoryIndex + 1];

if (!VALID_CATEGORIES.includes(category)) {
  console.error('Usage: pnpm new:component "Name" --category basics|forms|navigation|feedback|data|marketing|blocks');
  process.exit(1);
}

// ── Slug ────────────────────────────────────────────────────
let slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
slug = slug.replace(/^-+|-+$/g, '');

if (!slug) {
  console.error('Usage: pnpm new:component "Name" --category basics|forms|navigation|feedback|data|marketing|blocks');
  process.exit(1);
}

// ── Check existing ──────────────────────────────────────────
const jsonPath = join(registryDir, slug + '.json');
const htmlPath = join(registryDir, slug + '.html');

if (existsSync(jsonPath) || existsSync(htmlPath)) {
  console.error(`registry/${slug} already exists`);
  process.exit(1);
}

// ── Order ───────────────────────────────────────────────────
const maxOrder = (() => {
  let max = 0;
  for (const file of readdirSync(registryDir)) {
    if (!file.endsWith('.json')) continue;
    try {
      const data = JSON.parse(readFileSync(join(registryDir, file), 'utf8'));
      if (data.category === category && typeof data.order === 'number' && data.order > max) {
        max = data.order;
      }
    } catch { /* skip malformed */ }
  }
  return max;
})();

const order = maxOrder + 1;

// ── Create JSON ─────────────────────────────────────────────
const json = JSON.stringify({
  name,
  category,
  order,
  icon: '<rect x="4" y="4" width="12" height="12" rx="2"/>',
  description: `One sentence about what ${name} is for.`,
  groups: [
    { id: 'basic', title: 'Basic', description: 'The default look.' }
  ]
}, null, 2) + '\n';

writeFileSync(jsonPath, json, 'utf8');

// ── Create HTML ─────────────────────────────────────────────
const html = `<variant id="default" name="Default" group="basic">
  <div class="ui:card ui:card-body max-w-64">
    <p class="ui:card-title">${name}</p>
    <p class="ui:card-text">Replace this with your component.</p>
  </div>
</variant>
`;

writeFileSync(htmlPath, html, 'utf8');

console.log(`Created registry/${slug}.json and registry/${slug}.html`);
console.log(`Run pnpm dev and open /components/${slug}`);
