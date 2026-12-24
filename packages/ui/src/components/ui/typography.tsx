import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { cn } from '@/lib/utils';

export const headingVariants = cva('type-display text-balance text-foreground', {
  variants: {
    size: {
      display: 'text-[clamp(2.5rem,1.6rem+3.6vw,4.5rem)] leading-[1.02]',
      h1: 'text-3xl leading-[1.1] md:text-4xl',
      h2: 'text-2xl leading-[1.2]',
      h3: 'text-xl leading-[1.25]',
      h4: 'text-base leading-[1.35]',
    },
  },
});

type HeadingLevel = 1 | 2 | 3 | 4;

export interface HeadingProps
  extends React.ComponentProps<'h1'>,
    VariantProps<typeof headingVariants> {
  /** The element: h1 to h4. Pick it for document structure. @default 2 */
  level?: HeadingLevel;
}

/**
 * Title in the display face. `level` sets the element, `size` sets the look, so
 * the outline of the page and its visual hierarchy can differ.
 */
export function Heading({ level = 2, size, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      data-slot="heading"
      className={cn(headingVariants({ size: size ?? Tag }), className)}
      {...props}
    />
  );
}

export const textVariants = cva('text-pretty', {
  variants: {
    size: {
      lg: 'text-lg leading-relaxed',
      base: 'text-base leading-relaxed',
      sm: 'text-sm leading-normal',
      xs: 'text-xs leading-normal',
    },
    tone: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      destructive: 'text-destructive',
      success: 'text-success',
    },
  },
  defaultVariants: { size: 'base', tone: 'default' },
});

export interface TextProps
  extends Omit<React.ComponentProps<'p'>, 'ref'>,
    VariantProps<typeof textVariants> {
  /** @default 'p' */
  as?: 'p' | 'span' | 'div';
}

/** Body copy in the sans face. */
export function Text({ as: Tag = 'p', size, tone, className, ...props }: TextProps) {
  return <Tag data-slot="text" className={cn(textVariants({ size, tone }), className)} {...props} />;
}

/** The opening paragraph of a page, one step above body text. */
export function Lead({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="lead"
      className={cn(
        'text-lg leading-[1.55] text-pretty text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}

export function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-xs border border-border px-1 font-mono text-[0.6875rem] font-medium text-muted-foreground',
        className,
      )}
      {...props}
    />
  );
}

export function Code({ className, ...props }: React.ComponentProps<'code'>) {
  return (
    <code
      data-slot="code"
      className={cn('rounded-xs bg-muted px-1 py-0.5 font-mono text-[0.875em]', className)}
      {...props}
    />
  );
}
