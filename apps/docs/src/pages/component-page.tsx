import { Badge, Button, Kbd, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@mate-ui/react';
import { ArrowLeftIcon, ArrowRightIcon, ArrowSquareOutIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Link, useParams } from 'react-router';
import { blocks } from '../site/blocks';
import { Demo } from '../site/demo';
import { InstallCommand } from '../site/install-command';
import { PageHeader } from '../site/page-header';
import { components, findComponent, type ComponentDoc } from '../site/registry';
import { useSite } from '../site/site-locale';
import { Toc } from '../site/toc';
import { NotFound } from './not-found';

function Api({ api }: { api: NonNullable<ComponentDoc['api']> }) {
  const { t, tx } = useSite();
  const columns = t.docs.apiColumns;
  return (
    <div className="flex flex-col gap-8">
      {api.map((part) => (
        <div key={part.name}>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h3 className="font-mono text-sm font-medium tracking-normal">{part.name}</h3>
            {part.extends && (
              <Badge variant="outline">
                {t.docs.extends} {part.extends}
              </Badge>
            )}
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{columns.prop}</TableHead>
                <TableHead>{columns.type}</TableHead>
                <TableHead>{columns.default}</TableHead>
                <TableHead className="min-w-56">{columns.description}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {part.props.map((prop) => (
                <TableRow key={prop.name}>
                  <TableCell className="align-top font-mono text-[0.8125rem] whitespace-nowrap">{prop.name}</TableCell>
                  <TableCell className="max-w-64 align-top font-mono text-[0.8125rem] text-muted-foreground">
                    {prop.type}
                  </TableCell>
                  <TableCell className="align-top font-mono text-[0.8125rem] text-muted-foreground">
                    {prop.default ?? ''}
                  </TableCell>
                  <TableCell className="align-top text-muted-foreground">{tx(prop.description)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ))}
    </div>
  );
}

export function ComponentPage() {
  const { slug } = useParams();
  const { t, tx } = useSite();
  const articleRef = React.useRef<HTMLElement>(null);
  const doc = findComponent(slug);
  if (!doc) return <NotFound />;

  const usedIn = blocks.filter((block) => block.source.includes(`@/components/ui/${doc.slug}'`));
  const index = components.indexOf(doc);
  const previous = components[index - 1];
  const next = components[index + 1];

  return (
    <div className="flex gap-12">
    <article key={doc.slug} ref={articleRef} className="min-w-0 max-w-4xl flex-1">
      <PageHeader title={doc.name} lead={tx(doc.description)}>
        <div className="mt-3">
          <InstallCommand item={doc.slug} />
        </div>
      </PageHeader>

      <div className="flex flex-col gap-12">
        {doc.demos.map((demo, demoIndex) => (
          <section key={demo.name} className="flex flex-col gap-3">
            {demoIndex > 0 && demo.title && <h2 className="scroll-mt-6 text-xl">{tx(demo.title)}</h2>}
            {demo.description && <p className="max-w-[68ch] text-muted-foreground">{tx(demo.description)}</p>}
            <Demo name={demo.name} />
          </section>
        ))}

        {doc.notes && (
          <section>
            <h2 className="mb-3 scroll-mt-6 text-xl">{t.docs.goodToKnow}</h2>
            <ul className="flex max-w-[68ch] list-disc flex-col gap-2 pl-5 text-muted-foreground">
              {doc.notes.map((note) => (
                <li key={note.en}>{tx(note)}</li>
              ))}
            </ul>
          </section>
        )}

        {usedIn.length > 0 && (
          <section>
            <h2 className="mb-2 scroll-mt-6 text-xl">{t.docs.usedIn}</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {usedIn.map((block) => (
                <li key={block.slug}>
                  <Button variant="link" render={<Link to={`/docs/blocks#${block.slug}`} />}>
                    {tx(block.name)}
                  </Button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {doc.keyboard && (
          <section>
            <h2 className="mb-3 scroll-mt-6 text-xl">{t.docs.keyboard}</h2>
            <dl className="max-w-xl divide-y divide-border border-y border-border">
              {doc.keyboard.map((row) => (
                <div key={row.action.en} className="flex items-center justify-between gap-6 py-2.5 text-sm">
                  <dt className="text-muted-foreground">{tx(row.action)}</dt>
                  <dd className="flex shrink-0 gap-1">
                    {row.keys.map((key) => (
                      <Kbd key={key}>{key}</Kbd>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {(doc.api || doc.baseUi) && (
          <section>
            <h2 className="mb-4 scroll-mt-6 text-xl">{t.docs.api}</h2>
            {doc.api && <Api api={doc.api} />}
            <p className="mt-5 max-w-[68ch] text-sm text-muted-foreground">
              {t.docs.apiFootnote}
              {doc.baseUi && ` ${t.docs.apiFootnoteBaseUi}`}
            </p>
            {doc.baseUi && (
              <Button
                variant="link"
                className="mt-2"
                render={
                  <a
                    href={`https://base-ui.com/react/components/${doc.baseUi}`}
                    target="_blank"
                    rel="noreferrer noopener"
                  />
                }
              >
                {t.docs.baseUiReference}
                <ArrowSquareOutIcon />
              </Button>
            )}
          </section>
        )}
      </div>

      <nav aria-label={t.docs.moreComponents} className="mt-16 flex justify-between gap-4 border-t border-border pt-6">
        {previous ? (
          <Button variant="ghost" render={<Link to={`/docs/components/${previous.slug}`} />}>
            <ArrowLeftIcon />
            {previous.name}
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button variant="ghost" render={<Link to={`/docs/components/${next.slug}`} />}>
            {next.name}
            <ArrowRightIcon />
          </Button>
        )}
      </nav>
    </article>
    <Toc target={articleRef} watch={doc.slug} />
    </div>
  );
}
