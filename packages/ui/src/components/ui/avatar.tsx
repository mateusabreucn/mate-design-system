'use client';

import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';

const avatarVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-[color-mix(in_oklab,var(--foreground)_11%,var(--background))] align-middle font-medium text-foreground/80 select-none',
  {
    variants: {
      size: {
        sm: 'size-7 text-[0.6875rem]',
        md: 'size-9 text-xs',
        lg: 'size-12 text-sm',
      },
      shape: {
        /** Follows --radius, like every other block. */
        square: 'rounded-md',
        circle: 'rounded-full',
      },
    },
    defaultVariants: { size: 'md', shape: 'square' },
  },
);

export function Avatar({
  className,
  size,
  shape,
  ...props
}: StyledProps<typeof AvatarPrimitive.Root> & VariantProps<typeof avatarVariants>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(avatarVariants({ size, shape }), className)}
      {...props}
    />
  );
}

export function AvatarImage({ className, ...props }: StyledProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn('size-full object-cover', className)}
      {...props}
    />
  );
}

/** Shown while the image loads or when it fails. Usually initials. */
export function AvatarFallback({
  className,
  ...props
}: StyledProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn('flex size-full items-center justify-center', className)}
      {...props}
    />
  );
}
