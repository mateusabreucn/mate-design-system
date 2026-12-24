'use client';

import { CheckIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';

export interface StepperStep {
  title: React.ReactNode;
  description?: React.ReactNode;
}

export interface StepperProps extends React.ComponentProps<'ol'> {
  steps: readonly StepperStep[];
  /** Index of the current step, from 0. Pass `steps.length` when all are done. */
  current: number;
  /** @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical';
}

/**
 * Where someone is in a process with a fixed order. It shows progress only:
 * put the Back and Next buttons next to the form.
 */
export function Stepper({
  steps,
  current,
  orientation = 'horizontal',
  className,
  ...props
}: StepperProps) {
  const { messages } = useLocale();
  const t = messages.stepper;
  const vertical = orientation === 'vertical';

  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn('flex w-full', vertical ? 'flex-col' : 'items-start gap-2', className)}
      {...props}
    >
      {steps.map((step, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'upcoming';
        const last = index === steps.length - 1;
        return (
          <li
            key={index}
            data-slot="stepper-step"
            data-state={state}
            aria-current={state === 'current' ? 'step' : undefined}
            className={cn('flex min-w-0 text-sm', vertical ? 'gap-3' : 'flex-1 flex-col gap-2.5')}
          >
            <span
              aria-hidden="true"
              className={cn('flex shrink-0 items-center gap-2', vertical && 'flex-col gap-1')}
            >
              <span
                className={cn(
                  'flex size-6 shrink-0 items-center justify-center rounded-sm border text-xs font-medium transition-[background-color,border-color,color] duration-200',
                  state === 'done' && 'border-primary bg-primary text-primary-foreground',
                  state === 'current' && 'border-primary outline-1 outline-primary',
                  state === 'upcoming' && 'border-border text-muted-foreground',
                )}
              >
                {state === 'done' ? <CheckIcon weight="bold" className="size-3" /> : index + 1}
              </span>
              {!last && (
                <span
                  className={cn(
                    'transition-colors duration-200',
                    vertical ? 'min-h-4 w-px flex-1' : 'h-px flex-1',
                    state === 'done' ? 'bg-primary' : 'bg-border',
                  )}
                />
              )}
            </span>
            <span
              className={cn(
                'flex min-w-0 flex-col',
                vertical ? 'pt-0.5 pb-6' : 'pr-2 max-sm:not-in-[[aria-current=step]]:sr-only',
              )}
            >
              <span className="sr-only">
                {t.step(index + 1, steps.length)}
                {state === 'done' && `, ${t.completed}`}:{' '}
              </span>
              <span
                className={cn('font-medium', state === 'upcoming' && 'text-muted-foreground')}
              >
                {step.title}
              </span>
              {step.description && (
                <span className="text-pretty text-muted-foreground">{step.description}</span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
