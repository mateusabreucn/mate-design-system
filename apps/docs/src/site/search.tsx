import { Button, CommandDialog, Kbd, type CommandGroup } from '@mate-ui/react';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { useNavigate } from 'react-router';
import { guides } from '../content/guides';
import { examples } from '../examples/data';
import { blocks } from './blocks';
import { CATEGORIES, components } from './registry';
import { useSite } from './site-locale';

/** Search over every page, on Ctrl+K or ⌘K. */
export function SiteSearch() {
  const { t, tx } = useSite();
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(false);
  const isMac = typeof navigator !== 'undefined' && /mac|iphone|ipad/i.test(navigator.userAgent);

  const groups = React.useMemo<CommandGroup[]>(
    () => [
      // One group per category, as in the sidebar.
      ...CATEGORIES.map((category) => ({
        label: t.docs.categories[category],
        items: components
          .filter((component) => component.category === category)
          .map((component) => ({
            value: `component-${component.slug}`,
            label: component.name,
            keywords: tx(component.description),
            onSelect: () => navigate(`/docs/components/${component.slug}`),
          })),
      })),
      {
        label: t.nav.blocks,
        items: blocks.map((block) => ({
          value: `block-${block.slug}`,
          label: tx(block.name),
          keywords: tx(block.description),
          onSelect: () => navigate(`/docs/blocks#${block.slug}`),
        })),
      },
      {
        label: t.nav.examples,
        items: examples.map((example) => ({
          value: `example-${example.slug}`,
          label: tx(example.subject),
          keywords: `${example.name} ${tx(example.description)}`,
          onSelect: () => navigate(`/examples/${example.slug}`),
        })),
      },
      {
        label: t.docs.guides,
        items: guides.map((guide) => ({
          value: `guide-${guide.slug}`,
          label: tx(guide.title),
          keywords: tx(guide.lead),
          onSelect: () => navigate(`/docs/${guide.slug}`),
        })),
      },
    ],
    [t, tx, navigate],
  );

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        aria-label={t.docs.searchAll}
        className="max-sm:border-transparent max-sm:px-2 sm:w-52 md:max-lg:w-28 sm:[&>[data-slot=button-content]]:w-full"
      >
        <MagnifyingGlassIcon />
        <span className="hidden flex-1 text-left font-normal text-muted-foreground sm:inline">
          {t.docs.search}
        </span>
        <Kbd className="max-sm:hidden md:max-lg:hidden">{isMac ? '⌘K' : 'Ctrl K'}</Kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        groups={groups}
        placeholder={t.docs.searchPlaceholder}
        label={t.docs.searchAll}
      />
    </>
  );
}
