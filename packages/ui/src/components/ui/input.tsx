'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import type * as React from 'react';
import { cn } from '@/lib/utils';
import {
  controlDisabled,
  controlFocus,
  controlFocusWithin,
  controlInvalid,
  controlSizes,
  controlSurface,
  type ControlSize,
} from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

export interface InputProps extends Omit<StyledProps<typeof InputPrimitive>, 'size'> {
  /** @default 'md' */
  size?: ControlSize;
  /** Content inside the field, before the text: an icon or a prefix like "https://". */
  start?: React.ReactNode;
  /** Content inside the field, after the text: an icon, a unit, or a button. */
  end?: React.ReactNode;
  /** Class for the outer wrapper when `start` or `end` is used. */
  wrapperClassName?: string;
}

export function Input({
  className,
  wrapperClassName,
  size = 'md',
  start,
  end,
  ...props
}: InputProps) {
  if (start === undefined && end === undefined) {
    return (
      <InputPrimitive
        data-slot="input"
        className={cn(
          'w-full min-w-0 placeholder:text-muted-foreground',
          controlSurface,
          controlFocus,
          controlInvalid,
          controlDisabled,
          controlSizes[size],
          className,
        )}
        {...props}
      />
    );
  }

  return (
    <div
      data-slot="input-group"
      className={cn(
        'flex w-full min-w-0 items-center gap-2 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
        'has-[[aria-invalid=true]]:border-destructive has-[[data-invalid]]:border-destructive',
        "text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
        controlSurface,
        controlFocusWithin,
        controlSizes[size],
        wrapperClassName,
      )}
    >
      {start !== undefined && (
        <span data-slot="input-start" className="flex shrink-0 items-center select-none">
          {start}
        </span>
      )}
      <InputPrimitive
        data-slot="input"
        className={cn(
          'h-full w-full min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed',
          className,
        )}
        {...props}
      />
      {end !== undefined && (
        <span data-slot="input-end" className="-mr-1 flex shrink-0 items-center gap-0.5">
          {end}
        </span>
      )}
    </div>
  );
}
