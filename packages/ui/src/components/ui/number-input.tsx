'use client';

import { NumberField as NumberFieldPrimitive } from '@base-ui/react/number-field';
import { MinusIcon, PlusIcon } from '@phosphor-icons/react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import {
  controlFocusWithin,
  controlSizes,
  controlSurface,
  type ControlSize,
} from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

export interface NumberInputProps
  extends Omit<StyledProps<typeof NumberFieldPrimitive.Root>, 'size'> {
  /** @default 'md' */
  size?: ControlSize;
  placeholder?: string;
}

const stepButton =
  'flex h-full w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5';

/**
 * A number field with steppers. Formats and parses in the active locale, and
 * supports `min`, `max`, `step` and Intl `format` options (currency, percent, units).
 * Hold a stepper to repeat. Arrow keys step, Shift steps by 10.
 */
export function NumberInput({
  className,
  size = 'md',
  placeholder,
  locale,
  ...props
}: NumberInputProps) {
  const { code, messages } = useLocale();
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-input"
      locale={locale ?? code}
      className={cn('w-full', className)}
      {...props}
    >
      <NumberFieldPrimitive.Group
        className={cn(
          'flex w-full items-center overflow-hidden data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:border-destructive',
          controlSurface,
          controlFocusWithin,
          controlSizes[size],
          'px-0',
        )}
      >
        <NumberFieldPrimitive.Decrement aria-label={messages.decrease} className={stepButton}>
          <MinusIcon />
        </NumberFieldPrimitive.Decrement>
        <NumberFieldPrimitive.Input
          placeholder={placeholder}
          className="h-full w-full min-w-0 flex-1 border-x border-border bg-transparent px-2 text-center text-foreground outline-none placeholder:text-muted-foreground"
        />
        <NumberFieldPrimitive.Increment aria-label={messages.increase} className={stepButton}>
          <PlusIcon />
        </NumberFieldPrimitive.Increment>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  );
}
