'use client';

import { Toast as ToastPrimitive } from '@base-ui/react/toast';
import {
  CheckCircleIcon,
  InfoIcon,
  WarningCircleIcon,
  WarningIcon,
  XIcon,
} from '@phosphor-icons/react';
import type * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';

export type ToastType = 'default' | 'success' | 'error' | 'warning' | 'info' | 'loading';

const manager = ToastPrimitive.createToastManager();

type AddOptions = Parameters<typeof manager.add>[0];

export interface ToastOptions extends Omit<AddOptions, 'type' | 'title'> {
  type?: ToastType;
}

function show(title: React.ReactNode, options: ToastOptions = {}) {
  return manager.add({ ...options, title });
}

function typed(type: ToastType) {
  return (title: React.ReactNode, options: Omit<ToastOptions, 'type'> = {}) =>
    show(title, { ...options, type });
}

/**
 * Show a toast from anywhere, including outside React:
 *
 *   toast('Link copied')
 *   toast.success('Saved', { description: 'Your changes are live.' })
 *   toast.promise(save(), { loading: 'Saving', success: 'Saved', error: 'Could not save' })
 *
 * Render one `<Toaster />` near the root of your app.
 */
export const toast = Object.assign(show, {
  success: typed('success'),
  error: typed('error'),
  warning: typed('warning'),
  info: typed('info'),
  loading: typed('loading'),
  /** Follows a promise through loading, success and error. */
  promise: manager.promise,
  update: manager.update,
  dismiss: manager.close,
});

const icons: Partial<Record<string, React.ReactNode>> = {
  success: <CheckCircleIcon weight="fill" className="text-success" />,
  error: <WarningCircleIcon weight="fill" className="text-destructive" />,
  warning: <WarningIcon weight="fill" className="text-warning" />,
  info: <InfoIcon weight="fill" className="text-info" />,
  loading: <Spinner className="text-muted-foreground" />,
};

export interface ToasterProps {
  /** Milliseconds before a toast closes on its own. @default 5000 */
  timeout?: number;
  /** Most toasts visible at once. Older ones wait in the stack. @default 3 */
  limit?: number;
  className?: string;
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager();
  const { messages } = useLocale();

  return toasts.map((item) => (
    <ToastPrimitive.Root
      key={item.id}
      toast={item}
      data-slot="toast"
      className="rounded-lg bg-popover text-popover-foreground shadow-popup"
    >
      <ToastPrimitive.Content
        data-slot="toast-content"
        className="flex items-start gap-3 overflow-hidden p-3.5 pr-10"
      >
        {item.type && icons[item.type] && (
          <span className="mt-0.5 flex shrink-0 [&_svg]:size-4">{icons[item.type]}</span>
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <ToastPrimitive.Title className="font-sans text-sm leading-5 font-medium tracking-normal" />
          <ToastPrimitive.Description className="text-[0.8125rem] leading-5 text-muted-foreground" />
          {item.actionProps && (
            <ToastPrimitive.Action
              className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'mt-2 w-fit')}
            />
          )}
        </div>
        <ToastPrimitive.Close
          aria-label={messages.close}
          className="absolute top-2.5 right-2.5 flex size-6 items-center justify-center rounded-sm text-muted-foreground outline-2 outline-offset-0 outline-transparent transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-ring"
        >
          <XIcon className="size-3.5" />
        </ToastPrimitive.Close>
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  ));
}

/**
 * The toast viewport. Toasts stack behind the newest one and fan out on
 * hover or focus. Swipe to dismiss. F6 moves keyboard focus into the stack.
 */
export function Toaster({ timeout = 5000, limit = 3, className }: ToasterProps) {
  return (
    <ToastPrimitive.Provider toastManager={manager} timeout={timeout} limit={limit}>
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport
          data-slot="toaster"
          className={cn(
            'fixed right-4 bottom-4 z-60 w-[calc(100vw-2rem)] sm:right-6 sm:bottom-6 sm:w-90',
            className,
          )}
        >
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}
