/**
 * Demos import everything from '@mate-ui/react'. A project imports each
 * component from its own file, so shown and exported code is rewritten.
 * No React and no Vite here: the AI docs generator uses it too.
 */
export function indexExports(sources: Record<string, string>): Map<string, string> {
  const index = new Map<string, string>();
  for (const [file, source] of Object.entries(sources)) {
    for (const [, name] of source.matchAll(/^export (?:const|function|interface|type) (\w+)/gm)) {
      if (!index.has(name!)) index.set(name!, file);
    }
  }
  return index;
}

export function toProjectImports(source: string, index: Map<string, string>): string {
  return source.replace(/import \{([^}]*)\} from '@mate-ui\/react';/, (_, names: string) => {
    const byFile = new Map<string, string[]>();
    for (const name of names.split(',').map((part) => part.trim()).filter(Boolean)) {
      const file = index.get(name.replace(/^type /, '')) ?? '@mate-ui/react';
      byFile.set(file, [...(byFile.get(file) ?? []), name]);
    }
    return [...byFile]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([file, list]) => {
        const line = `import { ${list.join(', ')} } from '${file}';`;
        return line.length <= 100 ? line : `import {\n  ${list.join(',\n  ')},\n} from '${file}';`;
      })
      .join('\n');
  });
}
