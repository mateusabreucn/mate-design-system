import { cn } from '@mate-ui/react';
import * as React from 'react';
import { useSite } from './site-locale';

interface Entry {
  id: string;
  text: string;
}

const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Lists the h2 titles of an article and marks the one being read. */
export function Toc({ target, watch }: { target: React.RefObject<HTMLElement | null>; watch: string }) {
  const { t, locale } = useSite();
  const [entries, setEntries] = React.useState<Entry[]>([]);
  const [active, setActive] = React.useState('');

  React.useEffect(() => {
    // Titles inside live demos are not sections of the page.
    const headings = [...(target.current?.querySelectorAll('h2') ?? [])].filter(
      (heading) => !heading.closest('.not-prose'),
    );
    setEntries(
      headings.map((heading) => {
        heading.id ||= slugify(heading.textContent ?? '');
        return { id: heading.id, text: heading.textContent ?? '' };
      }),
    );
    const observer = new IntersectionObserver(
      (changes) => {
        const visible = changes.find((change) => change.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-72px 0px -65% 0px' },
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [target, watch, locale]);

  if (entries.length < 2) return null;
  return (
    <nav aria-label={t.docs.onThisPage} className="sticky top-8 hidden h-fit w-48 shrink-0 text-[0.8125rem] xl:block">
      <p className="mb-2 font-medium">{t.docs.onThisPage}</p>
      <ul className="flex flex-col gap-1.5">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              aria-current={active === entry.id ? 'location' : undefined}
              className={cn(
                'focus-ring block rounded-xs text-muted-foreground transition-colors hover:text-foreground',
                active === entry.id && 'text-foreground',
              )}
            >
              {entry.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
