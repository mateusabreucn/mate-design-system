'use client';

import type * as React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Radio } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';

interface ChoiceCardBaseProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Content on the right of the title: a price, a badge, an icon. */
  aside?: React.ReactNode;
  className?: string;
}

function ChoiceCardFrame({
  title,
  description,
  aside,
  className,
  children,
}: ChoiceCardBaseProps & { children: React.ReactNode }) {
  return (
    <label
      data-slot="choice-card"
      className={cn(
        'flex w-full cursor-pointer items-start gap-3 rounded-lg border border-input bg-background p-4 text-sm select-none',
        'outline-2 -outline-offset-1 outline-transparent transition-[border-color,outline-color] duration-150',
        'hover:border-ring has-data-checked:border-primary has-data-checked:outline-primary',
        'has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50',
        className,
      )}
    >
      {children}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="leading-5 font-medium">{title}</span>
        {description && <span className="text-pretty text-muted-foreground">{description}</span>}
      </span>
      {aside && <span className="shrink-0 leading-5">{aside}</span>}
    </label>
  );
}

export interface RadioCardProps
  extends ChoiceCardBaseProps,
    Omit<React.ComponentProps<typeof Radio>, 'title' | 'className'> {}

/** One option of a RadioGroup as a card. The whole card is clickable. */
export function RadioCard({ title, description, aside, className, ...props }: RadioCardProps) {
  return (
    <ChoiceCardFrame title={title} description={description} aside={aside} className={className}>
      <Radio className="mt-px" {...props} />
    </ChoiceCardFrame>
  );
}

export interface CheckboxCardProps
  extends ChoiceCardBaseProps,
    Omit<React.ComponentProps<typeof Checkbox>, 'title' | 'className'> {}

/** An independent on or off option as a card. */
export function CheckboxCard({
  title,
  description,
  aside,
  className,
  ...props
}: CheckboxCardProps) {
  return (
    <ChoiceCardFrame title={title} description={description} aside={aside} className={className}>
      <Checkbox className="mt-px" {...props} />
    </ChoiceCardFrame>
  );
}
