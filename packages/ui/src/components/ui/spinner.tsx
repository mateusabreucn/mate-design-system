'use client';

import { CircleNotchIcon } from '@phosphor-icons/react';
import type * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';

export interface SpinnerProps extends Omit<React.ComponentProps<'svg'>, 'ref'> {
  /** Accessible name. Defaults to the localized "Loading". */
  label?: string;
}

export function Spinner({ className, label, ...props }: SpinnerProps) {
  const { messages } = useLocale();
  return (
    <CircleNotchIcon
      role="status"
      aria-label={label ?? messages.loading}
      data-slot="spinner"
      className={cn('size-4 shrink-0 animate-spin-fast', className)}
      {...props}
    />
  );
}
