'use client';

import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import { cn } from '@/lib/utils';
import { focusRing } from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

/** For settings that apply immediately. Use Checkbox when a form is submitted later. */
export function Switch({ className, ...props }: StyledProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'inline-flex h-5.5 w-9.5 shrink-0 items-center rounded-sm border border-input bg-background p-[3px] transition-[background-color,border-color] duration-200 hover:border-ring',
        'data-checked:border-primary data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50',
        focusRing,
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="size-3.5 rounded-[calc(var(--radius-xs)*0.75)] bg-input transition-[translate,background-color] duration-200 ease-out data-checked:translate-x-4 data-checked:bg-primary-foreground"
      />
    </SwitchPrimitive.Root>
  );
}
