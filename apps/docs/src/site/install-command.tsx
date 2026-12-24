import { CopyButton } from '@mate-ui/react';

/** One line of shell, ready to copy. */
export function InstallCommand({ item }: { item: string }) {
  const command = `npx shadcn@latest add @mate/${item}`;
  return (
    <div className="flex h-(--control-md) w-full max-w-lg items-center rounded-md bg-surface pr-0.5 pl-3">
      <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[0.8125rem] whitespace-nowrap [scrollbar-width:none]">
        {command}
      </code>
      <CopyButton value={command} size="icon-sm" />
    </div>
  );
}
