'use client';

import { Input as InputPrimitive } from '@base-ui/react/input';
import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import { CalendarBlankIcon, XIcon } from '@phosphor-icons/react';
import {
  addDays,
  endOfMonth,
  format,
  isAfter,
  isBefore,
  startOfDay,
  startOfMonth,
  subDays,
  subMonths,
} from 'date-fns';
import * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import { maskDate, parseTypedDate } from '@/lib/date';
import {
  controlDisabled,
  controlFocus,
  controlFocusWithin,
  controlSizes,
  controlSurface,
  popupMotion,
  popupSurface,
  type ControlSize,
} from '@/lib/styles';
import { useControlled } from '@/hooks/use-controlled';
import { Calendar, type CalendarRange } from '@/components/ui/calendar';

const inlineButton =
  'flex size-7 shrink-0 items-center justify-center rounded-sm text-muted-foreground outline-2 outline-offset-0 outline-transparent transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-ring disabled:pointer-events-none [&_svg]:size-4';

const presetButton =
  'flex h-8 items-center rounded-sm px-2.5 text-left text-[0.8125rem] whitespace-nowrap text-muted-foreground outline-2 outline-offset-0 outline-transparent transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-ring';

function focusActiveDay(popup: HTMLElement | null) {
  return popup?.querySelector<HTMLElement>('[data-calendar-day][tabindex="0"]') ?? true;
}

/* -------------------------------------------------------------------------- */
/* DatePicker                                                                 */
/* -------------------------------------------------------------------------- */

export interface DatePreset {
  label: string;
  date: Date;
}

export interface DatePickerProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date | null) => void;
  /** Earliest selectable day. */
  min?: Date;
  /** Latest selectable day. */
  max?: Date;
  /** Return true to block a day. */
  isDateDisabled?: (date: Date) => boolean;
  /**
   * Shortcuts shown beside the calendar. `true` gives Today, Tomorrow and
   * In a week in the active locale, or pass your own list.
   */
  presets?: boolean | DatePreset[];
  /** Show a clear button when a date is set. @default true */
  clearable?: boolean;
  /** @default 'md' */
  size?: ControlSize;
  /** Defaults to the locale's date pattern, such as dd/mm/aaaa. */
  placeholder?: string;
  /** Submits the date as yyyy-MM-dd in a form. */
  name?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

/**
 * Type a date or pick one. Typing formats itself as you go in the locale's
 * order, the calendar stays in sync, and Arrow Down opens it from the field.
 * Works inside `Field` like any other input.
 */
export function DatePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  min,
  max,
  isDateDisabled,
  presets = false,
  clearable = true,
  size = 'md',
  placeholder,
  name,
  disabled,
  className,
  ...inputProps
}: DatePickerProps) {
  const { dateFormat, datePlaceholder, messages } = useLocale();
  const t = messages.calendar;
  const [value, setValue] = useControlled<Date | null>(
    valueProp,
    defaultValue ?? null,
    onValueChange,
  );
  const [open, setOpen] = React.useState(false);
  const [text, setText] = React.useState(() => (value ? format(value, dateFormat) : ''));
  const [typedInvalid, setTypedInvalid] = React.useState(false);

  const anchorRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const caretDigits = React.useRef<number | null>(null);

  // Follow outside changes to the value and to the locale's date order.
  const valueTime = value?.getTime() ?? null;
  React.useEffect(() => {
    setText(valueTime === null ? '' : format(new Date(valueTime), dateFormat));
    setTypedInvalid(false);
  }, [valueTime, dateFormat]);

  // After masking, put the caret back after the same number of digits.
  React.useLayoutEffect(() => {
    const input = inputRef.current;
    if (caretDigits.current === null || !input) return;
    let position = 0;
    let seen = 0;
    while (position < text.length && seen < caretDigits.current) {
      if (/\d/.test(text[position] ?? '')) seen += 1;
      position += 1;
    }
    // Skip over a separator that was just inserted.
    if (text[position] === '/' && position === text.length - 1) position += 1;
    input.setSelectionRange(position, position);
    caretDigits.current = null;
  }, [text]);

  const isAllowed = React.useCallback(
    (date: Date) =>
      !(min && isBefore(date, startOfDay(min))) &&
      !(max && isAfter(date, startOfDay(max))) &&
      !isDateDisabled?.(date),
    [min, max, isDateDisabled],
  );

  function onInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    const caret = event.target.selectionStart ?? raw.length;
    const typingForward = raw.length > text.length && caret === raw.length;
    const masked = maskDate(raw, dateFormat, typingForward);
    caretDigits.current = raw.slice(0, caret).replace(/\D/g, '').length;
    setText(masked);

    if (masked === '') {
      setTypedInvalid(false);
      if (value !== null) setValue(null);
      return;
    }
    if (masked.length < dateFormat.length) {
      setTypedInvalid(false);
      return;
    }
    const parsed = parseTypedDate(masked, dateFormat);
    if (parsed && isAllowed(parsed)) {
      setTypedInvalid(false);
      setValue(parsed);
    } else {
      setTypedInvalid(true);
    }
  }

  function onInputBlur() {
    // Never leave a half-typed or impossible date behind.
    setText(value ? format(value, dateFormat) : '');
    setTypedInvalid(false);
  }

  function commit(date: Date | null) {
    setValue(date);
    setOpen(false);
    inputRef.current?.focus();
  }

  const presetList: DatePreset[] = React.useMemo(() => {
    if (Array.isArray(presets)) return presets;
    if (!presets) return [];
    const today = startOfDay(new Date());
    return [
      { label: t.today, date: today },
      { label: t.tomorrow, date: addDays(today, 1) },
      { label: t.inAWeek, date: addDays(today, 7) },
    ];
  }, [presets, t]);

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <div
        ref={anchorRef}
        data-slot="date-picker"
        className={cn(
          'flex w-full min-w-0 items-center gap-1 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
          'has-[[aria-invalid=true]]:border-destructive has-[[data-invalid]]:border-destructive',
          controlSurface,
          controlFocusWithin,
          controlSizes[size],
          'pr-1',
          className,
        )}
      >
        <InputPrimitive
          {...inputProps}
          ref={inputRef}
          data-slot="date-picker-input"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder ?? datePlaceholder}
          value={text}
          aria-invalid={typedInvalid || undefined}
          onChange={onInputChange}
          onBlur={onInputBlur}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              setOpen(true);
            }
          }}
          className="h-full w-full min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
        />
        {clearable && value && !disabled && (
          <button
            type="button"
            aria-label={messages.clear}
            onClick={() => commit(null)}
            className={inlineButton}
          >
            <XIcon className="size-3.5" />
          </button>
        )}
        <PopoverPrimitive.Trigger
          aria-label={t.openCalendar}
          disabled={disabled}
          className={inlineButton}
        >
          <CalendarBlankIcon />
        </PopoverPrimitive.Trigger>
      </div>
      {name && <input type="hidden" name={name} value={value ? format(value, 'yyyy-MM-dd') : ''} />}

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          anchor={anchorRef}
          side="bottom"
          align="start"
          sideOffset={6}
          className="z-50 outline-none"
        >
          <PopoverPrimitive.Popup
            ref={popupRef}
            data-slot="date-picker-content"
            aria-label={t.pickDate}
            initialFocus={() => focusActiveDay(popupRef.current)}
            className={cn('flex max-w-(--available-width) flex-col p-3 sm:flex-row', popupSurface, popupMotion)}
          >
            {presetList.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-0.5 border-b border-border pb-3 sm:mr-3 sm:mb-0 sm:flex-col sm:flex-nowrap sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0">
                {presetList.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={!isAllowed(preset.date)}
                    onClick={() => commit(startOfDay(preset.date))}
                    className={cn(presetButton, 'disabled:pointer-events-none disabled:opacity-40')}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
            <Calendar
              value={value}
              onValueChange={commit}
              min={min}
              max={max}
              isDateDisabled={isDateDisabled}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

/* -------------------------------------------------------------------------- */
/* DateRangePicker                                                            */
/* -------------------------------------------------------------------------- */

export interface DateRange {
  from: Date;
  to: Date;
}

export interface DateRangePreset {
  label: string;
  range: DateRange;
}

export interface DateRangePickerProps {
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onValueChange?: (range: DateRange | null) => void;
  min?: Date;
  max?: Date;
  isDateDisabled?: (date: Date) => boolean;
  /**
   * Shortcuts beside the calendar. `true` gives Last 7 days, Last 30 days,
   * This month and Last month, or pass your own list.
   */
  presets?: boolean | DateRangePreset[];
  /** @default true */
  clearable?: boolean;
  /** @default 'md' */
  size?: ControlSize;
  placeholder?: string;
  id?: string;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

function useIsWide(): boolean {
  const [wide, setWide] = React.useState(false);
  React.useEffect(() => {
    const media = window.matchMedia('(min-width: 640px)');
    const update = () => setWide(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return wide;
}

/**
 * Pick a start and an end. The first click sets the start, moving the pointer
 * previews the span, the second click confirms and closes. Shows two months
 * on wide screens and one on phones.
 */
export function DateRangePicker({
  value: valueProp,
  defaultValue,
  onValueChange,
  min,
  max,
  isDateDisabled,
  presets = false,
  clearable = true,
  size = 'md',
  placeholder,
  disabled,
  className,
  ...triggerProps
}: DateRangePickerProps) {
  const { code, messages } = useLocale();
  const t = messages.calendar;
  const [value, setValue] = useControlled<DateRange | null>(
    valueProp,
    defaultValue ?? null,
    onValueChange,
  );
  const [open, setOpen] = React.useState(false);
  // The range while it is being picked. Only committed once it has both ends.
  const [draft, setDraft] = React.useState<CalendarRange | null>(value);
  const popupRef = React.useRef<HTMLDivElement>(null);
  const wide = useIsWide();

  function onOpenChange(next: boolean) {
    if (next) setDraft(value);
    setOpen(next);
  }

  function onDraftChange(next: CalendarRange) {
    setDraft(next);
    if (next.to !== null) {
      setValue({ from: next.from, to: next.to });
      setOpen(false);
    }
  }

  const formatter = React.useMemo(
    () => new Intl.DateTimeFormat(code, { dateStyle: 'medium' }),
    [code],
  );

  const presetList: DateRangePreset[] = React.useMemo(() => {
    if (Array.isArray(presets)) return presets;
    if (!presets) return [];
    const today = startOfDay(new Date());
    const previousMonth = subMonths(today, 1);
    return [
      { label: t.last7Days, range: { from: subDays(today, 6), to: today } },
      { label: t.last30Days, range: { from: subDays(today, 29), to: today } },
      { label: t.thisMonth, range: { from: startOfMonth(today), to: today } },
      {
        label: t.lastMonth,
        range: { from: startOfMonth(previousMonth), to: startOfDay(endOfMonth(previousMonth)) },
      },
    ];
  }, [presets, t]);

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <div data-slot="date-range-picker" className={cn('relative flex w-full min-w-0', className)}>
        <PopoverPrimitive.Trigger
          {...triggerProps}
          disabled={disabled}
          className={cn(
            'flex w-full min-w-0 items-center gap-2 text-left data-popup-open:border-ring',
            controlSurface,
            controlFocus,
            controlDisabled,
            controlSizes[size],
            clearable && value && 'pr-9',
          )}
        >
          <CalendarBlankIcon className="size-4 shrink-0 text-muted-foreground" />
          <span className={cn('min-w-0 flex-1 truncate', !value && 'text-muted-foreground')}>
            {value ? formatter.formatRange(value.from, value.to) : (placeholder ?? t.pickRange)}
          </span>
        </PopoverPrimitive.Trigger>
        {clearable && value && !disabled && (
          <button
            type="button"
            aria-label={messages.clear}
            onClick={() => setValue(null)}
            className={cn(inlineButton, 'absolute top-1/2 right-1 -translate-y-1/2')}
          >
            <XIcon className="size-3.5" />
          </button>
        )}
      </div>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          side="bottom"
          align="start"
          sideOffset={6}
          className="z-50 outline-none"
        >
          <PopoverPrimitive.Popup
            ref={popupRef}
            data-slot="date-range-picker-content"
            aria-label={t.pickRange}
            initialFocus={() => focusActiveDay(popupRef.current)}
            className={cn(
              'flex max-w-(--available-width) flex-col p-3 sm:flex-row',
              popupSurface,
              popupMotion,
            )}
          >
            {presetList.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-0.5 border-b border-border pb-3 sm:mr-3 sm:mb-0 sm:flex-col sm:flex-nowrap sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0">
                {presetList.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setValue(preset.range);
                      setOpen(false);
                    }}
                    className={presetButton}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
            <Calendar
              mode="range"
              value={draft}
              onValueChange={onDraftChange}
              numberOfMonths={wide ? 2 : 1}
              defaultMonth={value?.from}
              min={min}
              max={max}
              isDateDisabled={isDateDisabled}
            />
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
