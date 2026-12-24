'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { CaretRightIcon } from '@phosphor-icons/react';
import type * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';

export function Breadcrumb({ ...props }: React.ComponentProps<'nav'>) {
  const { messages } = useLocale();
  return <nav data-slot="breadcrumb" aria-label={messages.breadcrumb} {...props} />;
}

export function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}

export function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    />
  );
}

/** A link to a parent page. For a router link: `<BreadcrumbLink render={<Link to="/docs" />}>`. */
export function BreadcrumbLink({ className, render, ...props }: useRender.ComponentProps<'a'>) {
  const defaultProps = {
    'data-slot': 'breadcrumb-link',
    className: cn(
      'rounded-xs outline-2 outline-offset-2 outline-transparent transition-colors hover:text-foreground focus-visible:outline-ring',
      className,
    ),
  };
  return useRender({
    defaultTagName: 'a',
    render,
    props: mergeProps<'a'>(defaultProps, props),
  });
}

/** The current page. Not a link. */
export function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn('font-medium text-foreground', className)}
      {...props}
    />
  );
}

export function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn('[&>svg]:size-3', className)}
      {...props}
    >
      {children ?? <CaretRightIcon />}
    </li>
  );
}
