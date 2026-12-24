'use client';

import { Field as FieldPrimitive } from '@base-ui/react/field';
import type * as React from 'react';
import { cn } from '@/lib/utils';
import { controlDisabled, controlFocus, controlInvalid, controlSurface } from '@/lib/styles';

export interface TextareaProps extends React.ComponentProps<'textarea'> {
  /**
   * Grow with the content instead of scrolling. Uses CSS `field-sizing`,
   * and falls back to a fixed height in browsers without it.
   * @default true
   */
  autoGrow?: boolean;
}

export function Textarea({ className, autoGrow = true, ...props }: TextareaProps) {
  return (
    <FieldPrimitive.Control
      data-slot="textarea"
      render={<textarea {...props} />}
      className={cn(
        'min-h-20 w-full min-w-0 px-3 py-2 text-sm leading-relaxed placeholder:text-muted-foreground pointer-coarse:text-base',
        autoGrow ? 'field-sizing-content max-h-80 resize-none' : 'resize-y',
        controlSurface,
        controlFocus,
        controlInvalid,
        controlDisabled,
        className,
      )}
    />
  );
}
