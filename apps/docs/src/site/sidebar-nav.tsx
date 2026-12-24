import { cn } from '@mate-ui/react';
import { NavLink } from 'react-router';
import { guides } from '../content/guides';
import { CATEGORIES, components } from './registry';
import { useSite } from './site-locale';

interface SidebarNavProps {
  /** Called when a link is followed. The mobile menu uses it to close itself. */
  onNavigate?: () => void;
  className?: string;
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'focus-ring -mx-2 block rounded-sm border border-transparent px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground',
    isActive && 'border-input font-medium text-foreground',
  );

export function SidebarNav({ onNavigate, className }: SidebarNavProps) {
  const { t, tx } = useSite();

  const link = (to: string, label: string) => (
    <li key={to}>
      <NavLink to={to} className={linkClass} end onClick={onNavigate}>
        {label}
      </NavLink>
    </li>
  );

  const groups = [
    {
      title: t.docs.gettingStarted,
      links: [
        ...guides.filter((guide) => guide.group === 'start').map((g) => link(`/docs/${g.slug}`, tx(g.title))),
        link('/docs/blocks', t.docs.blocksTitle),
        link('/docs/components', t.docs.componentsTitle),
      ],
    },
    {
      title: t.docs.foundations,
      links: guides
        .filter((guide) => guide.group === 'foundations')
        .map((g) => link(`/docs/${g.slug}`, tx(g.title))),
    },
    ...CATEGORIES.map((category) => ({
      title: t.docs.categories[category],
      links: components
        .filter((component) => component.category === category)
        .map((component) => link(`/docs/components/${component.slug}`, component.name)),
    })),
  ];

  return (
    <nav className={cn('flex flex-col gap-6 px-2', className)}>
      {groups.map((group) => (
        <div key={group.title}>
          <p className="mb-1 text-[0.8125rem] font-medium text-foreground">{group.title}</p>
          <ul>{group.links}</ul>
        </div>
      ))}
    </nav>
  );
}
