import { EmptyState, Input } from '@mate-ui/react';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Link } from 'react-router';
import { PageHeader } from '../site/page-header';
import { CATEGORIES, components } from '../site/registry';
import { useSite } from '../site/site-locale';

export function ComponentsIndex() {
  const { t, tx } = useSite();
  const [query, setQuery] = React.useState('');
  const needle = query.trim().toLowerCase();
  const matches = components.filter(
    (component) =>
      !needle ||
      component.name.toLowerCase().includes(needle) ||
      tx(component.description).toLowerCase().includes(needle),
  );

  return (
    <>
      <PageHeader title={t.docs.componentsTitle} lead={t.docs.componentsLead(components.length)}>
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          start={<MagnifyingGlassIcon />}
          placeholder={t.docs.search}
          aria-label={t.docs.search}
          wrapperClassName="mt-3 max-w-sm"
        />
      </PageHeader>

      {matches.length === 0 && (
        <EmptyState icon={<MagnifyingGlassIcon />} title={t.docs.noMatch(query)} description={t.docs.noMatchHint} />
      )}

      <div className="flex flex-col gap-12">
        {CATEGORIES.map((category) => {
          const items = matches.filter((component) => component.category === category);
          if (items.length === 0) return null;
          return (
            <section key={category}>
              <h2 className="mb-3 text-lg">{t.docs.categories[category]}</h2>
              <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((component) => (
                  <li key={component.slug} className="border-t border-border">
                    <Link
                      to={`/docs/components/${component.slug}`}
                      className="focus-ring group flex h-full flex-col gap-1 rounded-sm py-4"
                    >
                      <span className="font-medium underline-offset-4 group-hover:underline">{component.name}</span>
                      <span className="text-sm text-pretty text-muted-foreground">{tx(component.description)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
