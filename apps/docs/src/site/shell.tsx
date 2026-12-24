import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  cn,
} from '@mate-ui/react';
import { ListIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { QuickModeButton } from './customizer';
import { Logo } from './logo';
import { SiteSearch } from './search';
import { SidebarNav } from './sidebar-nav';
import { useSite } from './site-locale';

function useNavItems() {
  const { t } = useSite();
  return [
    { to: '/docs/introduction', label: t.nav.guide },
    { to: '/docs/components', label: t.nav.components },
    { to: '/docs/looks', label: t.nav.looks },
    { to: '/docs/blocks', label: t.nav.blocks },
    { to: '/examples', label: t.nav.examples },
  ];
}

export function Shell() {
  const { t } = useSite();
  const items = useNavItems();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const { pathname } = useLocation();
  const page = React.useRef<HTMLDivElement>(null);

  // The page scrolls inside this box, so arrows and Space need the focus to be in it.
  React.useEffect(() => {
    page.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex h-dvh flex-col print:h-auto">
      <header className="shrink-0 border-b border-border bg-background">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-6 px-4 sm:px-6">
          <Link to="/" className="focus-ring rounded-sm" aria-label="Mate">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'focus-ring rounded-sm px-2.5 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground',
                    isActive && 'font-medium text-foreground',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <SiteSearch />
            <QuickModeButton />
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger
                render={
                  <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label={t.nav.menu}>
                    <ListIcon />
                  </Button>
                }
              />
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                </SheetHeader>
                <SidebarNav onNavigate={() => setMenuOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Only this box scrolls, so the scrollbar starts under the header. It is `relative` so that
          absolute content, such as screen-reader text, cannot stretch the document into a second one. */}
      <div ref={page} data-page-scroll tabIndex={-1} className="relative min-h-0 flex-1 overflow-y-auto outline-none [container-type:size] print:overflow-visible print:[container-type:normal]">
        <div className="flex min-h-[100cqh] flex-col">
          <div className="flex-1">
            <React.Suspense fallback={<div className="min-h-dvh" />}>
              <Outlet />
            </React.Suspense>
          </div>

          {/* The bottom space keeps the Appearance button off the text on a phone. */}
          <footer className="border-t border-border">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-3 px-4 pt-8 pb-20 text-sm text-muted-foreground sm:px-6 sm:pb-8">
              <Logo className="text-[1.75rem] text-foreground" />
              <p>{t.footer}</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
