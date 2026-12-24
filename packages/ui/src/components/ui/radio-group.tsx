'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { cn } from '@/lib/utils';
import { focusRing } from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

export function RadioGroup({ className, ...props }: StyledProps<typeof RadioGroupPrimitive>) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn('flex flex-col gap-2.5', className)}
      {...props}
    />
  );
}

export function Radio({ className, ...props }: StyledProps<typeof RadioPrimitive.Root>) {
  return (
    <RadioPrimitive.Root
      data-slot="radio"
      className={cn(
        'flex size-4.5 shrink-0 items-center justify-center rounded-full border border-input bg-background transition-[border-color,background-color] duration-150',
        'hover:border-ring data-checked:border-primary data-checked:bg-primary',
        'data-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50',
        focusRing,
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-indicator"
        className="size-1.5 rounded-full bg-primary-foreground transition-[scale,opacity] duration-150 data-starting-style:scale-50 data-starting-style:opacity-0 data-unchecked:hidden"
      />
    </RadioPrimitive.Root>
  );
}
