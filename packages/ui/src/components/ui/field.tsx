'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import type * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';

export interface FieldProps extends Omit<StyledProps<typeof FieldPrimitive.Root>, 'children'> {
  /** Shorthand for `<FieldLabel>`. */
  label?: React.ReactNode;
  /** Shorthand for `<FieldDescription>`. Helper text under the control. */
  description?: React.ReactNode;
  /**
   * An error message from your own validation or the server. When set, the
   * field is marked invalid and the message replaces the description.
   */
  error?: React.ReactNode;
  /** Adds a localized "Optional" hint next to the label. */
  optional?: boolean;
  children?: React.ReactNode;
}

/**
 * Wires a label, help text and error message to any Mate control.
 * Ids, `aria-describedby` and `aria-invalid` are handled for you.
 *
 * Use the shorthand props, or compose `FieldLabel`, `FieldDescription` and
 * `FieldError` yourself for custom layouts.
 */
export function Field({
  className,
  label,
  description,
  error,
  optional,
  invalid,
  children,
  ...props
}: FieldProps) {
  const { messages } = useLocale();
  const hasError = error !== undefined && error !== null && error !== false && error !== '';
  return (
    <FieldPrimitive.Root
      data-slot="field"
      invalid={invalid ?? (hasError || undefined)}
      className={cn('flex w-full flex-col items-start gap-1.5', className)}
      {...props}
    >
      {label && (
        <FieldLabel>
          {label}
          {optional && (
            <span className="font-normal text-muted-foreground">({messages.optional})</span>
          )}
        </FieldLabel>
      )}
      {children}
      {hasError ? (
        <FieldError match>{error}</FieldError>
      ) : (
        description && <FieldDescription>{description}</FieldDescription>
      )}
    </FieldPrimitive.Root>
  );
}

export function FieldLabel({ className, ...props }: StyledProps<typeof FieldPrimitive.Label>) {
  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      className={cn(
        'flex items-center gap-1.5 text-sm leading-5 font-medium text-foreground data-disabled:opacity-60',
        className,
      )}
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: StyledProps<typeof FieldPrimitive.Description>) {
  return (
    <FieldPrimitive.Description
      data-slot="field-description"
      className={cn('text-[0.8125rem] leading-5 text-muted-foreground', className)}
      {...props}
    />
  );
}

/**
 * Without `match`, shows the browser's validation message when the control
 * fails native validation. With `match`, always shows its children.
 */
export function FieldError({ className, ...props }: StyledProps<typeof FieldPrimitive.Error>) {
  return (
    <FieldPrimitive.Error
      data-slot="field-error"
      className={cn('text-[0.8125rem] leading-5 text-destructive', className)}
      {...props}
    />
  );
}

/** A standalone label, for controls used outside of `Field`. */
export function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return (
    <label
      data-slot="label"
      className={cn(
        'flex items-center gap-2 text-sm leading-5 font-medium text-foreground select-none has-[:disabled]:opacity-60',
        className,
      )}
      {...props}
    />
  );
}
