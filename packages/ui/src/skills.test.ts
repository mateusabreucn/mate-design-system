import { describe, expect, it } from 'vitest';

/**
 * The skills are installed into other people's projects and read by agents, so
 * they stay plain prose: nothing that runs, grants itself tools or pulls in text
 * from elsewhere.
 */
// Vite rewrites this call. The library's types do not load the Vite client, which declares it.
// @ts-expect-error
const files: Record<string, string> = import.meta.glob('../skills/**/*', { eager: true, query: '?raw', import: 'default' });

describe('agent skills', () => {
  it('are Markdown only', () => {
    expect(Object.keys(files).length).toBeGreaterThan(0);
    for (const path of Object.keys(files)) expect(path).toMatch(/\.md$/);
  });

  it.each(Object.entries(files))('%s only informs', (path, source) => {
    // Claude Code runs !`command` when a skill loads.
    expect(source).not.toMatch(/!`|^```!/m);
    // Hidden text: HTML comments and invisible or direction-changing characters.
    expect(source).not.toContain('<!--');
    expect(source).not.toMatch(/[\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff\u{e0000}-\u{e007f}]/u);
    // No addresses to fetch from, apart from the ones used as examples of syntax.
    const links = source.match(/https?:\/\/[^\s"'`)]+/g) ?? [];
    expect(links).toEqual([]);
    if (path.endsWith('SKILL.md')) {
      const front = /^---\n([\s\S]*?)\n---\n/.exec(source)?.[1] ?? '';
      expect(front.split('\n').map((line) => line.split(':')[0])).toEqual(['name', 'description']);
      expect(front).toContain(`name: ${path.split('/').at(-2)}`);
    }
  });
});
