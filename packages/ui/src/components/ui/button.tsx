'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { focusRing } from '@/lib/styles';
import { Spinner } from '@/components/ui/spinner';

export const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none',
    'transition-[background-color,border-color,color,opacity,scale] duration-150 ease-out',
    'not-disabled:active:scale-[0.97]',
    'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50',
    "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
    focusRing,
  ],
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary/88',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-foreground/14',
        outline:
          'border border-input bg-background text-foreground hover:border-ring hover:bg-accent',
        ghost: 'text-foreground hover:bg-accent',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/88',
        link: 'h-auto rounded-xs px-0 text-brand underline decoration-brand/35 underline-offset-4 hover:decoration-brand',
      },
      size: {
        sm: 'h-(--control-sm) px-3 text-[0.8125rem]',
        md: 'h-(--control-md) px-3.5 text-sm',
        lg: 'h-(--control-lg) px-5 text-[0.9375rem]',
        'icon-sm': 'size-(--control-sm)',
        icon: 'size-(--control-md)',
        'icon-lg': 'size-(--control-lg)',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'h-auto px-0' }],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps
  extends useRender.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  /** Shows a spinner, keeps the width, and blocks clicks. */
  loading?: boolean;
}

/**
 * The base action. Use `render` to keep the look on another element:
 * `<Button render={<a href="/docs" />}>Read the docs</Button>`
 */
export function Button({
  className,
  variant,
  size,
  loading = false,
  disabled,
  render,
  children,
  ...props
}: ButtonProps) {
  const defaultProps: useRender.ElementProps<'button'> = {
    type: render ? undefined : 'button',
    className: cn(buttonVariants({ variant, size }), className),
    disabled: disabled || loading,
    'aria-busy': loading || undefined,
    children: (
      <>
        {loading && (
          <span className="absolute inset-0 grid place-items-center">
            <Spinner />
          </span>
        )}
        <span
          data-slot="button-content"
          className={cn('inline-flex items-center justify-center gap-[inherit]', loading && 'invisible')}
        >
          {children}
        </span>
      </>
    ),
  };

  return useRender({
    defaultTagName: 'button',
    render,
    props: mergeProps<'button'>(defaultProps, { ...props, 'data-slot': 'button' } as never),
  });
}
