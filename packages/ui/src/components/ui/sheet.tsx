'use client';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { XIcon } from '@phosphor-icons/react';
import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';
import { closeButtonClass, overlayClass } from '@/components/ui/dialog';

/** A panel that slides in from an edge. Good for filters, detail views and mobile navigation. */
export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

const sheetVariants = cva(
  'fixed z-50 flex flex-col gap-5 overflow-y-auto bg-popover p-6 text-popover-foreground shadow-dialog outline-none transition-[translate] duration-400 ease-drawer data-ending-style:duration-250',
  {
    variants: {
      side: {
        right:
          'inset-y-0 right-0 h-dvh w-[min(26rem,calc(100vw-3rem))] data-starting-style:translate-x-full data-ending-style:translate-x-full',
        left: 'inset-y-0 left-0 h-dvh w-[min(26rem,calc(100vw-3rem))] data-starting-style:-translate-x-full data-ending-style:-translate-x-full',
        top: 'inset-x-0 top-0 max-h-[85dvh] data-starting-style:-translate-y-full data-ending-style:-translate-y-full',
        bottom:
          'inset-x-0 bottom-0 max-h-[85dvh] rounded-t-xl pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] data-starting-style:translate-y-full data-ending-style:translate-y-full',
      },
    },
    defaultVariants: { side: 'right' },
  },
);

export interface SheetContentProps
  extends StyledProps<typeof DialogPrimitive.Popup>,
    VariantProps<typeof sheetVariants> {
  /** @default true */
  showClose?: boolean;
}

export function SheetContent({
  className,
  side,
  showClose = true,
  children,
  ...props
}: SheetContentProps) {
  const { messages } = useLocale();
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="sheet-overlay" className={overlayClass} />
      <DialogPrimitive.Popup
        data-slot="sheet-content"
        className={cn(sheetVariants({ side }), className)}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close aria-label={messages.close} className={closeButtonClass}>
            <XIcon />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  );
}

export function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="sheet-header" className={cn('flex flex-col gap-1.5 pr-8', className)} {...props} />
  );
}

export function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn('mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}

export function SheetTitle({ className, ...props }: StyledProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="sheet-title"
      className={cn('type-display text-lg leading-snug', className)}
      {...props}
    />
  );
}

export function SheetDescription({
  className,
  ...props
}: StyledProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="sheet-description"
      className={cn('text-sm leading-relaxed text-muted-foreground', className)}
      {...props}
    />
  );
}
