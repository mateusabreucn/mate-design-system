'use client';

import { Slider as SliderPrimitive } from '@base-ui/react/slider';
import * as React from 'react';
import { cn } from '@/lib/utils';
import type { StyledProps } from '@/lib/styles';

/** Pass an array as `value` or `defaultValue` to get a range with two thumbs. */
export function Slider({
  className,
  children,
  value,
  defaultValue,
  ...props
}: StyledProps<typeof SliderPrimitive.Root>) {
  const thumbs = React.useMemo(() => {
    const current = value ?? defaultValue;
    return Array.isArray(current) ? current.length : 1;
  }, [value, defaultValue]);

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      value={value}
      defaultValue={defaultValue}
      className={cn('grid w-full grid-cols-2 gap-y-1', className)}
      {...props}
    >
      {children}
      <SliderPrimitive.Control className="col-span-full flex h-6 touch-none items-center select-none data-disabled:opacity-50">
        <SliderPrimitive.Track className="h-1.5 w-full rounded-xs bg-secondary">
          <SliderPrimitive.Indicator className="rounded-xs bg-primary" />
          {Array.from({ length: thumbs }, (_, index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={index}
              data-slot="slider-thumb"
              className="h-5 w-3 rounded-xs border-2 border-primary bg-background outline-2 outline-offset-2 outline-transparent transition-[scale] duration-150 has-[:focus-visible]:outline-ring data-dragging:scale-y-110"
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}

export function SliderLabel({ className, ...props }: StyledProps<typeof SliderPrimitive.Label>) {
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      className={cn('text-sm font-medium', className)}
      {...props}
    />
  );
}

export function SliderValue({ className, ...props }: StyledProps<typeof SliderPrimitive.Value>) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-value"
      className={cn('text-right text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}
