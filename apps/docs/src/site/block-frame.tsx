import { MateProvider, cn, ptBR } from '@mate-ui/react';
import type { Block } from './blocks';

/**
 * Runs a full-screen block inside a box: `contain` makes its fixed parts stick
 * to the box, and the data-slot selectors undo viewport heights.
 */
export function BlockFrame({ block, className }: { block: Block; className?: string }) {
  const { Component } = block;
  return (
    <MateProvider locale={ptBR}>
      <div
        key={block.slug}
        lang="pt-BR"
        // Example links point to "#...": keep them from moving the docs page.
        onClickCapture={(event) => {
          if ((event.target as Element).closest('a[href^="#"]')) event.preventDefault();
        }}
        className={cn(
          'relative overflow-hidden rounded-xl border border-border bg-background [contain:layout]',
          className,
        )}
      >
        <div
          tabIndex={0}
          role="region"
          aria-label={block.name.pt}
          className={cn(
            'focus-ring h-full overflow-y-auto -outline-offset-2',
            '[&_main]:min-h-full [&_[data-slot=sidebar-layout]]:min-h-full [&_[data-slot=sidebar]]:h-[calc(var(--frame-height)-2*var(--line))]',
          )}
        >
          <Component />
        </div>
      </div>
    </MateProvider>
  );
}
