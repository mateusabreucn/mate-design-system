'use client';

import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { PlusIcon } from '@phosphor-icons/react';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';

export function Accordion({ className, ...props }: StyledProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('flex w-full flex-col', className)}
      {...props}
    />
  );
}

export function AccordionItem({ className, ...props }: StyledProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn('border-b border-border', className)}
      {...props}
    />
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: StyledProps<typeof AccordionPrimitive.Trigger>) {
  return (
    // A question in a list, not a title: it reads in the text face.
    <AccordionPrimitive.Header className="flex font-sans tracking-normal [font-stretch:normal] [word-spacing:normal]">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex flex-1 items-center justify-between gap-4 rounded-xs py-3.5 text-left text-[0.9375rem] font-medium outline-2 outline-offset-2 outline-transparent transition-colors',
          'hover:text-foreground/70 focus-visible:outline-ring data-disabled:pointer-events-none data-disabled:opacity-50',
          className,
        )}
        {...props}
      >
        {children}
        <PlusIcon className="size-4 shrink-0 text-muted-foreground transition-[rotate] duration-200 ease-out group-data-panel-open:rotate-45" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: StyledProps<typeof AccordionPrimitive.Panel>) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden text-sm transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0"
      {...props}
    >
      <div className={cn('pb-4 leading-relaxed text-muted-foreground', className)}>{children}</div>
    </AccordionPrimitive.Panel>
  );
}
