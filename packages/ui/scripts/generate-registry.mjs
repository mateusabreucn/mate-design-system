/**
 * Writes registry.json from the source files, so an item can never be missing
 * or list the wrong dependencies. Everything is read from the imports:
 *
 *   '@/components/ui/button'  ->  registryDependencies: @mate/button
 *   '@base-ui/react/dialog'   ->  dependencies: @base-ui/react@^1
 *
 * Run `node scripts/generate-registry.mjs --check` to fail when it is stale.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(root + path, 'utf8');
const list = (dir, extension) =>
  readdirSync(root + dir)
    .filter((file) => file.endsWith(extension) && !file.includes('.test.'))
    .sort();

const pkg = JSON.parse(read('package.json'));
const [, siteUrl] = /SITE_URL = '([^']+)'/.exec(read('../../apps/docs/src/site/site-url.ts'));

/** "^1.9.0" becomes "@base-ui/react@^1", and "^0.7.1" becomes "...@^0.7". */
function versioned(name) {
  const range = pkg.dependencies[name];
  if (!range) throw new Error(`${name} is imported but is not in packages/ui dependencies`);
  const [major, minor] = range.replace(/^\D*/, '').split('.');
  return `${name}@^${major === '0' ? `${major}.${minor}` : major}`;
}

/** Which registry item provides a file imported as `@/...`. */
function itemFor(specifier) {
  const path = specifier.slice(2);
  if (path.startsWith('components/ui/')) return path.slice('components/ui/'.length);
  if (path.startsWith('hooks/')) return path.slice('hooks/'.length);
  if (path === 'lib/locale/pt-br') return 'locale-pt-br';
  if (path === 'lib/locale/es') return 'locale-es';
  if (path.startsWith('lib/locale/')) return 'locale';
  if (path.startsWith('lib/theme/')) return 'theme-provider';
  if (path.startsWith('lib/')) return path.slice('lib/'.length);
  throw new Error(`No registry item provides ${specifier}`);
}

function dependenciesOf(name, paths) {
  const packages = new Set();
  const items = new Set();
  for (const path of paths) {
    for (const [, specifier] of read(path).matchAll(/^(?:import|export)\b[^;]*?from '([^']+)'/gm)) {
      if (specifier.startsWith('.')) throw new Error(`${path}: import through "@/", not "${specifier}"`);
      if (specifier.startsWith('@/')) {
        const item = itemFor(specifier);
        if (item !== name) items.add(`@mate/${item}`);
      } else {
        const base = specifier.split('/').slice(0, specifier.startsWith('@') ? 2 : 1).join('/');
        if (base !== 'react' && base !== 'react-dom') packages.add(versioned(base));
      }
    }
  }
  return {
    ...(packages.size > 0 && { dependencies: [...packages].sort() }),
    ...(items.size > 0 && { registryDependencies: [...items].sort() }),
  };
}

function item(name, type, title, paths, { description, fileType = type } = {}) {
  return {
    name,
    type,
    title,
    ...(description && { description }),
    ...dependenciesOf(name, paths),
    files: paths.map((path) => ({ path, type: fileType })),
  };
}

const titleOf = (slug) =>
  slug
    .split('-')
    .map((word) => (word === 'otp' ? 'OTP' : word[0].toUpperCase() + word.slice(1)))
    .join(' ');

const styles = ['index.css', 'tokens.css', 'palettes.css', 'theme.css', 'base.css'];

const items = [
  {
    name: 'theme',
    type: 'registry:style',
    title: 'Theme',
    description: 'Tokens, palettes and base styles, plus the cn helper. Use it with shadcn init.',
    extends: 'none',
    ...dependenciesOf('theme', ['src/lib/utils.ts']),
    files: [
      { path: 'src/lib/utils.ts', type: 'registry:lib' },
      ...styles.map((file) => ({
        path: `src/styles/${file}`,
        type: 'registry:file',
        target: `styles/mate/${file}`,
      })),
    ],
  },
  item('utils', 'registry:lib', 'cn', ['src/lib/utils.ts'], {
    description: 'Merges class names and resolves Tailwind conflicts.',
  }),
  item('styles', 'registry:lib', 'Shared styles', ['src/lib/styles.ts'], {
    description: 'Class strings shared by controls and popups, and the StyledProps type.',
  }),
  item('date', 'registry:lib', 'Date input helpers', ['src/lib/date.ts']),
  item('file', 'registry:lib', 'File helpers', ['src/lib/file.ts']),
  item('use-controlled', 'registry:hook', 'useControlled', ['src/hooks/use-controlled.ts']),
  item(
    'theme-provider',
    'registry:lib',
    'ThemeProvider',
    ['src/lib/theme/provider.tsx', 'src/lib/theme/theme.ts'],
    { description: 'Mode, base and brand at runtime, saved between visits. Optional.' },
  ),
  item(
    'locale',
    'registry:lib',
    'Locale',
    ['src/lib/locale/provider.tsx', 'src/lib/locale/types.ts', 'src/lib/locale/en-us.ts'],
    { description: 'MateProvider and useLocale. Components render in English without a provider.' },
  ),
  item('locale-pt-br', 'registry:lib', 'Brazilian Portuguese', ['src/lib/locale/pt-br.ts']),
  item('locale-es', 'registry:lib', 'Spanish', ['src/lib/locale/es.ts']),
  ...list('src/components/ui', '.tsx').map((file) => {
    const slug = file.replace('.tsx', '');
    return item(slug, 'registry:ui', titleOf(slug), [`src/components/ui/${file}`]);
  }),
  ...list('src/blocks', '.tsx').map((file) => {
    const slug = file.replace('.tsx', '');
    return item(`block-${slug}`, 'registry:block', titleOf(slug), [`src/blocks/${file}`], {
      fileType: 'registry:component',
    });
  }),
];

const output = `${JSON.stringify(
  {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'mate',
    homepage: siteUrl,
    items,
  },
  null,
  2,
)}\n`;

if (process.argv.includes('--check')) {
  if (read('registry.json') !== output) {
    console.error('registry.json is out of date. Run: pnpm registry:build');
    process.exit(1);
  }
} else {
  writeFileSync(`${root}registry.json`, output);
}
console.log(`registry.json: ${items.length} items`);
