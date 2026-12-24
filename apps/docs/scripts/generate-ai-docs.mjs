/**
 * Writes what an AI agent reads about Mate, from the same catalog the site uses:
 *
 *   apps/docs/public/llms.txt                         index
 *   apps/docs/public/llms-full.txt                    every component, props and examples
 *   packages/ui/skills/mate-components/reference.md   the list shipped with the skills
 *   apps/docs/public/.well-known/agent-skills/        what `npx skills add <site>` installs
 *
 * Run with --check to fail when the committed reference is stale.
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { runnerImport } from 'vite';

const docs = fileURLToPath(new URL('../', import.meta.url));
const ui = fileURLToPath(new URL('../../../packages/ui/', import.meta.url));
const load = async (path) => (await runnerImport(docs + path, { configFile: false, root: docs })).module;

const { SITE_URL } = await load('src/site/site-url.ts');
const { components, CATEGORIES } = await load('src/site/registry.ts');
const { toProjectImports, indexExports } = await load('src/site/project-imports.ts');

const sources = {};
for (const dir of ['components/ui', 'lib', 'lib/theme', 'lib/locale', 'hooks']) {
  for (const file of readdirSync(`${ui}src/${dir}`).sort()) {
    if (!/\.tsx?$/.test(file) || file.includes('.test.')) continue;
    sources[`@/${dir}/${file.replace(/\.tsx?$/, '')}`] = readFileSync(`${ui}src/${dir}/${file}`, 'utf8');
  }
}
const exportIndex = indexExports(sources);
const exportsOf = (slug) =>
  [...exportIndex].filter(([, file]) => file === `@/components/ui/${slug}`).map(([name]) => name);
const blocks = readdirSync(`${ui}src/blocks`)
  .filter((file) => file.endsWith('.tsx'))
  .map((file) => file.slice(0, -4))
  .sort();

const en = (text) => text.en;
const byCategory = CATEGORIES.map((category) => [category, components.filter((c) => c.category === category)]);

const reference = `# Mate components

Generated from the documentation. Do not edit by hand.

Add one with \`npx shadcn@latest add @mate/<name>\` and import from \`@/components/ui/<name>\`.

${byCategory
  .map(
    ([category, list]) => `## ${category}

${list.map((c) => `- \`${c.slug}\`: ${en(c.description)} Exports: ${exportsOf(c.slug).join(', ')}.`).join('\n')}`,
  )
  .join('\n\n')}

## Blocks

Whole screens, added with \`npx shadcn@latest add @mate/block-<name>\`: ${blocks.join(', ')}.
`;

const cell = (value) => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');

function page(c) {
  const api = (c.api ?? []).map(
    (part) => `### ${part.name}${part.extends ? ` (extends ${part.extends})` : ''}

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
${part.props.map((p) => `| ${cell(p.name)} | ${cell(p.type)} | ${cell(p.default ?? '')} | ${cell(en(p.description))} |`).join('\n')}`,
  );
  const demos = c.demos.map((demo) => {
    const source = toProjectImports(readFileSync(`${docs}src/demos/${demo.name}.tsx`, 'utf8'), exportIndex);
    const title = demo.title ? `### Example: ${en(demo.title)}` : '### Example';
    return `${title}\n\n\`\`\`tsx\n${source.trim()}\n\`\`\``;
  });
  const keys = c.keyboard?.map((k) => `- ${k.keys.join(' ')}: ${en(k.action)}`).join('\n');
  return [
    `## ${c.name}`,
    en(c.description),
    `Add: \`npx shadcn@latest add @mate/${c.slug}\`\nFile: \`components/ui/${c.slug}.tsx\`\nExports: ${exportsOf(c.slug).join(', ')}`,
    ...(c.notes?.length ? [c.notes.map((note) => `- ${en(note)}`).join('\n')] : []),
    ...(keys ? [`Keyboard:\n${keys}`] : []),
    ...api,
    ...demos,
  ].join('\n\n');
}

const skill = (name) =>
  readFileSync(`${ui}skills/${name}/SKILL.md`, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '').trim();

const intro = `# Mate

> A design system for React 19 and Tailwind CSS 4, built on Base UI and distributed as a shadcn registry.
> ${components.length} components and ${blocks.length} screens. Files are copied into the project.`;

const index = `${intro}

- [Full reference](/llms-full.txt): setup, theming and every component with props and examples
- [Registry](/r/registry.json): every installable item
- Skills for agents: \`npx skills add ${SITE_URL}\`

## Components

${components.map((c) => `- [${c.name}](/docs/components/${c.slug}): ${en(c.description)}`).join('\n')}
`;

const full = `${intro}

${skill('mate-setup')}

${skill('mate-theming')}

${skill('mate-components').replace('`reference.md`, beside this file, lists all of them.', 'All of them are below.')}

${components.map(page).join('\n\n')}
`;

/** A plain ustar archive with fixed dates and owners, so the same files always give the same digest. */
function tarGz(files) {
  const blocks = files.flatMap(([name, data]) => {
    const header = Buffer.alloc(512);
    const field = (value, offset) => header.write(value, offset);
    const octal = (value, length) => `${value.toString(8).padStart(length - 1, '0')}\0`;
    field(name, 0);
    field(octal(0o644, 8), 100);
    field(octal(0, 8), 108);
    field(octal(0, 8), 116);
    field(octal(data.length, 12), 124);
    field(octal(0, 12), 136);
    field('        ', 148);
    field('0', 156);
    field('ustar\x0000', 257);
    field(`${header.reduce((sum, byte) => sum + byte, 0).toString(8).padStart(6, '0')}\0 `, 148);
    return [header, data, Buffer.alloc((512 - (data.length % 512)) % 512)];
  });
  return gzipSync(Buffer.concat([...blocks, Buffer.alloc(1024)]));
}

/** The index of the Agent Skills discovery format, read by the skills.sh CLI. */
function publishSkills() {
  const out = `${docs}public/.well-known/agent-skills/`;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const skills = readdirSync(`${ui}skills`)
    .sort()
    .map((name) => {
      const names = readdirSync(`${ui}skills/${name}`).sort();
      const files = names.map((file) => [file, readFileSync(`${ui}skills/${name}/${file}`)]);
      const single = names.length === 1;
      // Not .tar.gz: servers label that Content-Encoding: gzip, and the unpacked bytes miss the digest.
      const url = single ? `${name}.md` : `${name}.tgz`;
      const bytes = single ? files[0][1] : tarGz(files);
      writeFileSync(out + url, bytes);
      const description = /^description: (.+)$/m.exec(readFileSync(`${ui}skills/${name}/SKILL.md`, 'utf8'))[1];
      const digest = `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
      return { name, type: single ? 'skill-md' : 'archive', description, url, digest };
    });
  const index = { $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json', skills };
  writeFileSync(`${out}index.json`, `${JSON.stringify(index, null, 2)}\n`);
}

const referencePath = `${ui}skills/mate-components/reference.md`;
if (process.argv.includes('--check')) {
  if (readFileSync(referencePath, 'utf8') !== reference) {
    console.error('The skill reference is out of date. Run: pnpm registry:build');
    process.exit(1);
  }
} else {
  writeFileSync(referencePath, reference);
  writeFileSync(`${docs}public/llms.txt`, index);
  writeFileSync(`${docs}public/llms-full.txt`, full);
  publishSkills();
}
console.log(`AI docs: ${components.length} components`);
