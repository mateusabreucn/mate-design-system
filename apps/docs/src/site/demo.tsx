import { Button, CopyButton, cn } from '@mate-ui/react';
import { CodeIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { CodeBlock } from './code-block';
import { indexExports, toProjectImports } from './project-imports';
import { useSite } from './site-locale';

const modules = import.meta.glob<{ default: React.ComponentType }>('../demos/*.tsx', { eager: true });
const sources = import.meta.glob<string>('../demos/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const libraryFiles = import.meta.glob<string>(
  ['../../../../packages/ui/src/{components,lib,hooks}/**/*.{ts,tsx}', '!**/*.test.ts'],
  { eager: true, query: '?raw', import: 'default' },
);

const exportIndex = indexExports(
  Object.fromEntries(
    Object.entries(libraryFiles).map(([path, source]) => [
      path.replace(/^.*packages\/ui\/src\//, '@/').replace(/\.tsx?$/, ''),
      source,
    ]),
  ),
);

/** Demos are plain files in src/demos. The file is both what runs and what is shown. */
export function Demo({ name, className }: { name: string; className?: string }) {
  const { t } = useSite();
  const [open, setOpen] = React.useState(false);
  const codeId = React.useId();
  const key = `../demos/${name}.tsx`;
  const Component = modules[key]?.default;
  const raw = sources[key];
  const source = React.useMemo(() => (raw ? toProjectImports(raw, exportIndex) : ''), [raw]);

  if (!Component || raw === undefined) {
    return <p className="text-sm text-destructive">Missing demo: {name}</p>;
  }

  return (
    <div className="not-prose overflow-hidden rounded-xl border border-border">
      <div
        className={cn(
          'flex min-h-44 flex-wrap items-center justify-center gap-4 p-6 sm:p-10',
          className,
        )}
      >
        <Component />
      </div>
      <div className="flex items-center justify-between border-t border-border px-1.5 py-1">
        <Button
          variant="ghost"
          size="sm"
          aria-expanded={open}
          aria-controls={codeId}
          onClick={() => setOpen(!open)}
        >
          <CodeIcon />
          {open ? t.docs.hideCode : t.docs.viewCode}
        </Button>
        <CopyButton value={source} size="icon-sm" />
      </div>
      <div id={codeId} hidden={!open}>
        {open && <CodeBlock code={source} bare />}
      </div>
    </div>
  );
}
