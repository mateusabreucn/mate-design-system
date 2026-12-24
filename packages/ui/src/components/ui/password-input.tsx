'use client';

import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import { Input, type InputProps } from '@/components/ui/input';

export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

export interface PasswordInputProps extends Omit<InputProps, 'type' | 'end'> {
  /**
   * A strength score from 0 to 4, shown as a meter under the field.
   * Mate does not guess strength: compute it with a real estimator such as
   * zxcvbn and pass the result in.
   */
  strength?: PasswordStrength;
  /** Extra controls after the visibility toggle, such as a CopyButton. */
  actions?: React.ReactNode;
  /** Controlled visibility. */
  visible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
}

const strengthColor = [
  'bg-destructive',
  'bg-destructive',
  'bg-warning',
  'bg-success',
  'bg-success',
] as const;

/**
 * A password field with a show/hide toggle and a Caps Lock warning.
 * Spellcheck, autocorrect and autocapitalize are off so the value is never
 * sent to a browser or OS text service.
 */
export function PasswordInput({
  strength,
  actions,
  visible: visibleProp,
  onVisibleChange,
  onKeyDown,
  onKeyUp,
  onBlur,
  autoComplete = 'current-password',
  ...props
}: PasswordInputProps) {
  const { messages } = useLocale();
  const [visibleState, setVisibleState] = React.useState(false);
  const [capsLock, setCapsLock] = React.useState(false);
  const visible = visibleProp ?? visibleState;
  const hintId = React.useId();

  function toggle() {
    const next = !visible;
    if (visibleProp === undefined) setVisibleState(next);
    onVisibleChange?.(next);
  }

  function trackCapsLock(event: React.KeyboardEvent<HTMLInputElement>) {
    setCapsLock(event.getModifierState?.('CapsLock') ?? false);
  }

  return (
    <div data-slot="password-input" className="flex w-full flex-col gap-1.5">
      <Input
        {...props}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        aria-describedby={cn(props['aria-describedby'], capsLock && hintId) || undefined}
        onKeyDown={(event) => {
          trackCapsLock(event);
          onKeyDown?.(event);
        }}
        onKeyUp={(event) => {
          trackCapsLock(event);
          onKeyUp?.(event);
        }}
        onBlur={(event) => {
          setCapsLock(false);
          onBlur?.(event);
        }}
        end={
          <>
            <button
              type="button"
              aria-label={visible ? messages.hidePassword : messages.showPassword}
              aria-pressed={visible}
              onClick={toggle}
              className="flex size-7 items-center justify-center rounded-sm text-muted-foreground outline-2 outline-offset-0 outline-transparent transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-ring"
            >
              {visible ? <EyeSlashIcon aria-hidden="true" /> : <EyeIcon aria-hidden="true" />}
            </button>
            {actions}
          </>
        }
      />
      {capsLock && (
        <p id={hintId} role="status" className="text-[0.8125rem] leading-5 text-warning">
          {messages.capsLockOn}
        </p>
      )}
      {strength !== undefined && (
        <div data-slot="password-strength" className="flex items-center gap-3">
          <div
            role="meter"
            aria-valuemin={0}
            aria-valuemax={4}
            aria-valuenow={strength}
            aria-valuetext={messages.passwordStrength[strength]}
            className="grid h-1 flex-1 grid-cols-4 gap-1"
          >
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={cn(
                  'rounded-xs transition-colors duration-200',
                  strength >= step ? strengthColor[strength] : 'bg-secondary',
                )}
              />
            ))}
          </div>
          <span className="min-w-20 text-right text-xs text-muted-foreground" aria-hidden="true">
            {messages.passwordStrength[strength]}
          </span>
        </div>
      )}
    </div>
  );
}
