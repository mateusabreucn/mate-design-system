'use client';

import { CheckIcon, CopyIcon, WarningIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { Button, type ButtonProps } from '@/components/ui/button';

type CopyState = 'idle' | 'copied' | 'failed';

export interface CopyButtonProps extends Omit<ButtonProps, 'value' | 'onCopy' | 'onError'> {
  /** The text to copy, or a function that returns it at click time. */
  value: string | (() => string | Promise<string>);
  /**
   * Clear the clipboard this many milliseconds after copying. Use it for
   * secrets, as password managers do. Only clears if the page still has focus.
   */
  clearAfter?: number;
  /** How long the "Copied" confirmation stays, in milliseconds. @default 2000 */
  feedbackDuration?: number;
  onCopy?: () => void;
  onError?: (error: unknown) => void;
}

/**
 * Copies text and confirms it in place: the icon changes and the new state is
 * announced to screen readers. Without children it renders as an icon button.
 */
export function CopyButton({
  value,
  clearAfter,
  feedbackDuration = 2000,
  onCopy,
  onError,
  children,
  variant = 'ghost',
  size,
  onClick,
  ...props
}: CopyButtonProps) {
  const { messages } = useLocale();
  const [state, setState] = React.useState<CopyState>('idle');
  const feedbackTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const clearTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(
    () => () => {
      clearTimeout(feedbackTimer.current);
      clearTimeout(clearTimer.current);
    },
    [],
  );

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    clearTimeout(feedbackTimer.current);
    clearTimeout(clearTimer.current);

    try {
      const text = typeof value === 'function' ? await value() : value;
      // Requires a secure context (https or localhost).
      await navigator.clipboard.writeText(text);
      setState('copied');
      onCopy?.();

      if (clearAfter !== undefined && clearAfter > 0) {
        clearTimer.current = setTimeout(() => {
          // Fails silently if the document lost focus: there is nothing safe to do then.
          navigator.clipboard.writeText('').catch(() => {});
        }, clearAfter);
      }
    } catch (error) {
      setState('failed');
      onError?.(error);
    }

    feedbackTimer.current = setTimeout(() => setState('idle'), feedbackDuration);
  }

  const label =
    state === 'copied' ? messages.copied : state === 'failed' ? messages.copyFailed : messages.copy;
  const Icon = state === 'copied' ? CheckIcon : state === 'failed' ? WarningIcon : CopyIcon;
  const iconOnly = children === undefined;

  return (
    <Button
      data-slot="copy-button"
      data-state={state}
      variant={variant}
      size={size ?? (iconOnly ? 'icon-sm' : 'md')}
      aria-label={iconOnly ? label : undefined}
      onClick={copy}
      {...props}
    >
      <Icon aria-hidden="true" className={state === 'failed' ? 'text-destructive' : undefined} />
      {!iconOnly && (state === 'idle' ? children : label)}
      <span aria-live="polite" className="sr-only">
        {state === 'idle' ? '' : label}
      </span>
    </Button>
  );
}
