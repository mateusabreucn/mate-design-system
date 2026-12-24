'use client';

import { OTPField } from '@base-ui/react/otp-field';
import { cn } from '@/lib/utils';
import { controlFocus, controlSurface } from '@/lib/styles';
import type { StyledProps } from '@/lib/styles';

export interface OtpInputProps extends Omit<StyledProps<typeof OTPField.Root>, 'children' | 'length'> {
  /** Number of characters. @default 6 */
  length?: number;
  /** Insert a gap after this many slots, for codes read in groups (3 gives 123 456). */
  groupSize?: number;
}

/**
 * One-time code entry. Paste fills every slot, Backspace walks back, and the
 * browser can autofill codes from SMS.
 */
export function OtpInput({ className, length = 6, groupSize, ...props }: OtpInputProps) {
  return (
    <OTPField.Root
      data-slot="otp-input"
      length={length}
      className={cn('flex items-center gap-2', className)}
      {...props}
    >
      {Array.from({ length }, (_, index) => (
        <OTPField.Input
          key={index}
          data-slot="otp-slot"
          className={cn(
            'h-11 w-11 min-w-0 shrink text-center font-mono text-lg',
            controlSurface,
            controlFocus,
            'data-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50',
            groupSize && index > 0 && index % groupSize === 0 && 'ml-3',
          )}
        />
      ))}
    </OTPField.Root>
  );
}
