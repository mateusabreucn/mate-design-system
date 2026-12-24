import { Button, MateProvider, ptBR } from '@mate-ui/react';
import { ArrowSquareOutIcon, CodeIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Link, useLocation, useParams } from 'react-router';
import { BlockFrame } from '../site/block-frame';
import { blocks, type Block } from '../site/blocks';
import { CodeBlock } from '../site/code-block';
import { InstallCommand } from '../site/install-command';
import { PageHeader } from '../site/page-header';
import { useSite } from '../site/site-locale';
import { NotFound } from './not-found';

/** Renders its children only once they are near the viewport. */
function WhenNear({ height, children }: { height: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '600px' },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ height }}>
      {near && children}
    </div>
  );
}

function BlockSection({ block }: { block: Block }) {
  const { t, tx } = useSite();
  const [showCode, setShowCode] = React.useState(false);
  return (
    <section id={block.slug} className="scroll-mt-6">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="max-w-xl">
          <h2 className="text-xl">{tx(block.name)}</h2>
          <p className="text-muted-foreground">{tx(block.description)}</p>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="sm" aria-expanded={showCode} onClick={() => setShowCode(!showCode)}>
            <CodeIcon />
            {showCode ? t.docs.hideCode : t.docs.viewCode}
          </Button>
          <Button variant="ghost" size="sm" render={<Link to={`/blocks/${block.slug}`} />}>
            <ArrowSquareOutIcon />
            {t.docs.openBlock}
          </Button>
        </div>
      </div>
      <WhenNear height="40rem">
        <BlockFrame block={block} className="h-full [--frame-height:40rem]" />
      </WhenNear>
      {showCode && <CodeBlock code={block.source} className="mt-3" />}
      <div className="mt-3">
        <InstallCommand item={`block-${block.slug}`} />
      </div>
    </section>
  );
}

export function BlocksPage() {
  const { t } = useSite();
  const { hash } = useLocation();
  // The page is loaded on demand, so the browser's own jump to #block misses.
  React.useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <>
      <PageHeader title={t.docs.blocksTitle} lead={t.docs.blocksLead} />
      <div className="flex flex-col gap-16">
        {blocks.map((block) => (
          <BlockSection key={block.slug} block={block} />
        ))}
      </div>
    </>
  );
}

/** A block alone in the window, the way it will be in a project. */
export function BlockFullPage() {
  const { slug } = useParams();
  const { tx } = useSite();
  const block = blocks.find((item) => item.slug === slug);
  if (!block) return <NotFound />;
  return (
    <MateProvider locale={ptBR}>
      <title>{`${tx(block.name)} - Mate`}</title>
      {/* A bar the block fixes to the bottom rises above the Appearance button where they would meet. */}
      <div className="contents max-xl:[&_.fixed]:bottom-20">
        <block.Component />
      </div>
    </MateProvider>
  );
}
