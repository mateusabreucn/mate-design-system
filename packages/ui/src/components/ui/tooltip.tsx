'use client';

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';

/** Wrap a group of tooltips so moving between them skips the delay. */
export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
/** Pass your element with `render`: `<TooltipTrigger render={<Button />}>`. */
export const TooltipTrigger = TooltipPrimitive.Trigger;

export interface TooltipContentProps extends StyledProps<typeof TooltipPrimitive.Popup> {
  side?: TooltipPrimitive.Positioner.Props['side'];
  align?: TooltipPrimitive.Positioner.Props['align'];
  sideOffset?: TooltipPrimitive.Positioner.Props['sideOffset'];
}

/**
 * A short label for a control. Never put information here that is not
 * available some other way: tooltips do not open on touch screens.
 */
export function TooltipContent({
  className,
  side = 'top',
  align = 'center',
  sideOffset = 6,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            'flex max-w-64 items-center gap-2 rounded-sm bg-foreground px-2 py-1 text-xs font-medium text-background',
            'origin-(--transform-origin) transition-[scale,opacity] duration-100 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:transition-none',
            className,
          )}
          {...props}
        />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}
