'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { ListIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { Button, type ButtonProps } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { useLocale } from '@/lib/locale/provider';
import { focusRing } from '@/lib/styles';
import { cn } from '@/lib/utils';

interface SidebarContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useSidebar() {
  const value = React.useContext(SidebarContext);
  if (!value) throw new Error('Sidebar parts must be used inside <SidebarLayout>.');
  return value;
}

/**
 * The frame of an app: a Sidebar next to the page. Below `md` the sidebar
 * becomes a sheet, opened with SidebarTrigger.
 */
export function SidebarLayout({ className, ...props }: React.ComponentProps<'div'>) {
  const [open, setOpen] = React.useState(false);
  const value = React.useMemo(() => ({ open, setOpen }), [open]);
  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-layout"
        className={cn('flex min-h-dvh w-full bg-background text-foreground', className)}
        {...props}
      />
    </SidebarContext.Provider>
  );
}

export interface SidebarProps extends React.ComponentProps<'aside'> {
  /** Names the navigation in the mobile sheet. Defaults to the localized "Menu". */
  label?: string;
}

export function Sidebar({ label, className, children, ...props }: SidebarProps) {
  const { open, setOpen } = useSidebar();
  const { messages } = useLocale();
  return (
    <>
      <aside
        data-slot="sidebar"
        className={cn(
          'sticky top-0 hidden h-dvh w-60 shrink-0 flex-col bg-surface text-surface-foreground md:flex',
          className,
        )}
        {...props}
      >
        {children}
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[min(18rem,calc(100vw-3rem))] gap-0 bg-surface p-0">
          <SheetTitle className="sr-only">{label ?? messages.menu}</SheetTitle>
          {children}
        </SheetContent>
      </Sheet>
    </>
  );
}

/** Opens the sidebar on small screens. Hidden from `md` up. */
export function SidebarTrigger({ className, onClick, ...props }: ButtonProps) {
  const { setOpen } = useSidebar();
  const { messages } = useLocale();
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={messages.menu}
      className={cn('md:hidden', className)}
      onClick={(event) => {
        onClick?.(event);
        setOpen(true);
      }}
      {...props}
    >
      <ListIcon />
    </Button>
  );
}

/** The product or workspace name. Stays in place while the content scrolls. */
export function SidebarHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn('flex shrink-0 items-center gap-2.5 px-4 pt-4 pb-3', className)}
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }: React.ComponentProps<'nav'>) {
  return (
    <nav
      data-slot="sidebar-content"
      className={cn('flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-2 py-2', className)}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn('flex shrink-0 items-center gap-2.5 px-4 py-3', className)}
      {...props}
    />
  );
}

export interface SidebarGroupProps extends React.ComponentProps<'div'> {
  label?: React.ReactNode;
}

export function SidebarGroup({ label, className, children, ...props }: SidebarGroupProps) {
  const id = React.useId();
  return (
    <div data-slot="sidebar-group" className={className} {...props}>
      {label && (
        <p id={id} className="px-2 pb-1.5 text-xs font-medium text-muted-foreground">
          {label}
        </p>
      )}
      <ul aria-labelledby={label ? id : undefined} className="flex flex-col gap-0.5">
        {children}
      </ul>
    </div>
  );
}

export interface SidebarItemProps extends useRender.ComponentProps<'a'> {
  /** The page being viewed. Sets `aria-current`. */
  active?: boolean;
  icon?: React.ReactNode;
  /** A count or short status on the right. */
  badge?: React.ReactNode;
}

/**
 * A navigation link. Pass your router's link with `render`:
 * `<SidebarItem render={<Link to="/links" />}>Links</SidebarItem>`
 */
export function SidebarItem({
  active = false,
  icon,
  badge,
  className,
  render,
  children,
  onClick,
  ...props
}: SidebarItemProps) {
  const { setOpen } = useSidebar();
  const defaultProps: useRender.ElementProps<'a'> = {
    'aria-current': active ? 'page' : undefined,
    onClick: () => setOpen(false),
    className: cn(
      'flex h-(--control-sm) items-center gap-2.5 rounded-sm border border-transparent px-2 text-sm text-muted-foreground transition-colors duration-100',
      'hover:bg-accent hover:text-foreground',
      'aria-[current=page]:border-ring aria-[current=page]:bg-background aria-[current=page]:font-medium aria-[current=page]:text-brand',
      '[&_svg]:size-4 [&_svg]:shrink-0',
      focusRing,
      '-outline-offset-1',
      className,
    ),
    children: (
      <>
        {icon}
        <span className="min-w-0 flex-1 truncate">{children}</span>
        {badge !== undefined && (
          <span className="shrink-0 text-xs text-muted-foreground">{badge}</span>
        )}
      </>
    ),
  };
  const element = useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(defaultProps, { ...props, onClick, 'data-slot': 'sidebar-item' } as never),
  });
  return <li>{element}</li>;
}
