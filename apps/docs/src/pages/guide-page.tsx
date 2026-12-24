import { Button } from '@mate-ui/react';
import * as React from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { Link, useParams } from 'react-router';
import { guides } from '../content/guides';
import { PageHeader } from '../site/page-header';
import { useSite } from '../site/site-locale';
import { Toc } from '../site/toc';
import { NotFound } from './not-found';

export function GuidePage() {
  const { slug } = useParams();
  const { t, tx } = useSite();
  const articleRef = React.useRef<HTMLElement>(null);
  const index = guides.findIndex((guide) => guide.slug === slug);
  const guide = guides[index];
  if (!guide) return <NotFound />;

  const previous = guides[index - 1];
  const next = guides[index + 1];
  const Body = guide.Body;

  return (
    <div className="flex gap-12">
    <article ref={articleRef} className="min-w-0 max-w-3xl flex-1">
      <PageHeader title={tx(guide.title)} lead={tx(guide.lead)} />
      <div className="prose-docs">
        <Body />
      </div>
      <nav aria-label={t.docs.moreGuides} className="mt-16 flex justify-between gap-4 border-t border-border pt-6">
        {previous ? (
          <Button variant="ghost" render={<Link to={`/docs/${previous.slug}`} />}>
            <ArrowLeftIcon />
            {tx(previous.title)}
          </Button>
        ) : (
          <span />
        )}
        {next ? (
          <Button variant="ghost" render={<Link to={`/docs/${next.slug}`} />}>
            {tx(next.title)}
            <ArrowRightIcon />
          </Button>
        ) : (
          <Button variant="ghost" render={<Link to="/docs/components" />}>
            {t.docs.componentsTitle}
            <ArrowRightIcon />
          </Button>
        )}
      </nav>
    </article>
    <Toc target={articleRef} watch={guide.slug} />
    </div>
  );
}
