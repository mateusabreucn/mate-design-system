import { MateProvider, ptBR } from '@mate-ui/react';
import type * as React from 'react';
import { examples, type ExampleSlug } from './data';

/**
 * Full-page wrapper for an example, which is always in Portuguese. Each page of
 * a site sets its own `<title>`: with two on the page, the browser may show either.
 */
export function ExampleFrame({ current, children }: { current: ExampleSlug; children: React.ReactNode }) {
  const { kind, name } = examples.find((example) => example.slug === current)!;
  return (
    <MateProvider locale={ptBR}>
      {kind === 'app' && <title>{name}</title>}
      <div lang="pt-BR" className="contents">
        {children}
      </div>
    </MateProvider>
  );
}
