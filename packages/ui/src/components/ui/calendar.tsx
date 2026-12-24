'use client';

import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react';
import {
  addDays,
  addMonths,
  addYears,
  endOfWeek,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import * as React from 'react';
import { useLocale } from '@/lib/locale/provider';
import { cn } from '@/lib/utils';
import { useControlled } from '@/hooks/use-controlled';
import { buttonVariants } from '@/components/ui/button';

/** A range being picked. `to` is null after the first click. */
export interface CalendarRange {
  from: Date;
  to: Date | null;
}

interface CalendarBaseProps {
  /** The first visible month. Controlled. */
  month?: Date;
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** Earliest selectable day. */
  min?: Date;
  /** Latest selectable day. */
  max?: Date;
  /** Return true to block a day, for example weekends or booked dates. */
  isDateDisabled?: (date: Date) => boolean;
  /** Show one or two months. Two sit side by side, or stacked when there is no room. @default 1 */
  numberOfMonths?: 1 | 2;
  /** Move focus to the active day on mount. */
  autoFocus?: boolean;
  className?: string;
}

interface CalendarSingleProps extends CalendarBaseProps {
  mode?: 'single';
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
}

interface CalendarRangeProps extends CalendarBaseProps {
  mode: 'range';
  value?: CalendarRange | null;
  defaultValue?: CalendarRange | null;
  onValueChange?: (range: CalendarRange) => void;
}

export type CalendarProps = CalendarSingleProps | CalendarRangeProps;

const DAY_KEY = 'yyyy-MM-dd';
const WEEKS = 6;

function clampDate(date: Date, min?: Date, max?: Date): Date {
  if (min && isBefore(date, startOfDay(min))) return startOfDay(min);
  if (max && isAfter(date, startOfDay(max))) return startOfDay(max);
  return date;
}

/**
 * A month grid with full keyboard support:
 * arrows move by day and week, Home and End jump to the edges of the week,
 * Page Up and Page Down change month, with Shift they change year.
 */
/**
 * The first month to show. With two months and a `max` that falls in the
 * starting month, step back one so the second month is not entirely disabled.
 */
function initialMonth(date: Date, numberOfMonths: number, max: Date | undefined): Date {
  const start = startOfMonth(date);
  if (numberOfMonths === 2 && max && !isBefore(start, startOfMonth(max))) {
    return addMonths(start, -1);
  }
  return start;
}

export function Calendar(props: CalendarProps) {
  const {
    month: monthProp,
    defaultMonth,
    onMonthChange,
    min,
    max,
    isDateDisabled,
    numberOfMonths = 1,
    autoFocus = false,
    className,
  } = props;
  const { code, dateLocale, messages } = useLocale();
  const t = messages.calendar;
  // Intl, because date-fns has no short weekday that is short in every language.
  const weekdayName = React.useMemo(() => new Intl.DateTimeFormat(code, { weekday: 'short' }), [code]);
  const today = React.useMemo(() => startOfDay(new Date()), []);

  const [single, setSingle] = useControlled<Date | null>(
    props.mode === 'range' ? null : props.value,
    props.mode === 'range' ? null : (props.defaultValue ?? null),
  );
  const [range, setRange] = useControlled<CalendarRange | null>(
    props.mode === 'range' ? props.value : null,
    props.mode === 'range' ? (props.defaultValue ?? null) : null,
  );
  const isRange = props.mode === 'range';
  const anchorDate = isRange ? (range?.from ?? null) : single;

  const [month, setMonth] = useControlled<Date>(
    monthProp ? startOfMonth(monthProp) : undefined,
    initialMonth(defaultMonth ?? anchorDate ?? clampDate(today, min, max), numberOfMonths, max),
    onMonthChange,
  );
  const [focused, setFocused] = React.useState<Date>(() =>
    clampDate(anchorDate ?? today, min, max),
  );
  const [hovered, setHovered] = React.useState<Date | null>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);
  const shouldFocus = React.useRef(autoFocus);

  const months = React.useMemo(
    () => Array.from({ length: numberOfMonths }, (_, index) => addMonths(month, index)),
    [month, numberOfMonths],
  );

  const isVisible = React.useCallback(
    (date: Date) => months.some((visible) => isSameMonth(visible, date)),
    [months],
  );

  // The one day that is in the tab order.
  const tabStop = isVisible(focused) ? focused : month;

  React.useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    gridRef.current
      ?.querySelector<HTMLButtonElement>(`[data-date="${format(tabStop, DAY_KEY)}"]`)
      ?.focus();
  });

  const disabled = React.useCallback(
    (date: Date) =>
      (min !== undefined && isBefore(date, startOfDay(min))) ||
      (max !== undefined && isAfter(date, startOfDay(max))) ||
      (isDateDisabled?.(date) ?? false),
    [min, max, isDateDisabled],
  );

  function moveFocus(next: Date) {
    const target = clampDate(next, min, max);
    setFocused(target);
    if (!isVisible(target)) {
      // Keep the target in the same column it would land in.
      const offset = isBefore(target, month) ? 0 : numberOfMonths - 1;
      setMonth(addMonths(startOfMonth(target), -offset));
    }
    shouldFocus.current = true;
  }

  function select(date: Date) {
    if (disabled(date)) return;
    setFocused(date);
    if (props.mode === 'range') {
      let next: CalendarRange;
      if (!range || range.to !== null) {
        next = { from: date, to: null };
      } else if (isBefore(date, range.from)) {
        next = { from: date, to: range.from };
      } else {
        next = { from: range.from, to: date };
      }
      setRange(next);
      props.onValueChange?.(next);
    } else {
      setSingle(date);
      props.onValueChange?.(date);
    }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const weekOptions = { locale: dateLocale };
    let next: Date | null = null;
    switch (event.key) {
      case 'ArrowLeft':
        next = addDays(focused, -1);
        break;
      case 'ArrowRight':
        next = addDays(focused, 1);
        break;
      case 'ArrowUp':
        next = addDays(focused, -7);
        break;
      case 'ArrowDown':
        next = addDays(focused, 7);
        break;
      case 'Home':
        next = startOfWeek(focused, weekOptions);
        break;
      case 'End':
        next = startOfDay(endOfWeek(focused, weekOptions));
        break;
      case 'PageUp':
        next = event.shiftKey ? addYears(focused, -1) : addMonths(focused, -1);
        break;
      case 'PageDown':
        next = event.shiftKey ? addYears(focused, 1) : addMonths(focused, 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    moveFocus(next);
  }

  const canGoBack = !min || isAfter(month, startOfMonth(min));
  const lastMonth = months[months.length - 1] ?? month;
  const canGoForward = !max || isBefore(lastMonth, startOfMonth(max));

  // End of the range under the pointer while the second date is still open.
  const previewEnd = isRange && range && range.to === null ? (hovered ?? focused) : null;

  function rangeState(date: Date) {
    if (!isRange || !range) return { start: false, end: false, between: false };
    const end = range.to ?? previewEnd;
    if (!end) return { start: isSameDay(date, range.from), end: false, between: false };
    const [from, to] = isBefore(end, range.from) ? [end, range.from] : [range.from, end];
    return {
      start: isSameDay(date, from),
      end: isSameDay(date, to),
      between: isAfter(date, from) && isBefore(date, to),
    };
  }

  const navButton = cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }), 'size-7');

  return (
    <div
      ref={gridRef}
      data-slot="calendar"
      className={cn('flex w-fit flex-wrap gap-6 select-none', className)}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setHovered(null)}
    >
      {months.map((visibleMonth, monthIndex) => {
        const gridStart = startOfWeek(visibleMonth, { locale: dateLocale });
        const captionId = `${format(visibleMonth, 'yyyy-MM')}-caption`;
        const isFirst = monthIndex === 0;
        const isLast = monthIndex === months.length - 1;

        return (
          <div key={captionId} className="flex shrink-0 flex-col gap-3">
            <div className="flex h-7 items-center justify-between gap-1">
              <button
                type="button"
                aria-label={t.previousMonth}
                disabled={!canGoBack}
                onClick={() => setMonth(addMonths(month, -1))}
                className={cn(navButton, !isFirst && 'invisible')}
              >
                <CaretLeftIcon />
              </button>
              {numberOfMonths === 1 ? (
                <CalendarCaption
                  id={captionId}
                  month={visibleMonth}
                  min={min}
                  max={max}
                  onChange={setMonth}
                />
              ) : (
                <div id={captionId} aria-live="polite" className="text-sm font-medium capitalize">
                  {format(visibleMonth, 'LLLL yyyy', { locale: dateLocale })}
                </div>
              )}
              <button
                type="button"
                aria-label={t.nextMonth}
                disabled={!canGoForward}
                onClick={() => setMonth(addMonths(month, 1))}
                className={cn(navButton, !isLast && 'invisible')}
              >
                <CaretRightIcon />
              </button>
            </div>

            <div role="grid" aria-labelledby={captionId} className="flex flex-col gap-0.5">
              <div role="row" className="grid grid-cols-7">
                {Array.from({ length: 7 }, (_, index) => {
                  const weekday = addDays(gridStart, index);
                  return (
                    <div
                      key={index}
                      role="columnheader"
                      aria-label={format(weekday, 'EEEE', { locale: dateLocale })}
                      className="flex h-8 w-9 items-center justify-center text-xs text-muted-foreground capitalize"
                    >
                      {weekdayName.format(weekday).replace('.', '')}
                    </div>
                  );
                })}
              </div>

              {Array.from({ length: WEEKS }, (_, week) => (
                <div key={week} role="row" className="grid grid-cols-7">
                  {Array.from({ length: 7 }, (_, weekdayIndex) => {
                    const date = addDays(gridStart, week * 7 + weekdayIndex);
                    if (!isSameMonth(date, visibleMonth)) {
                      return <div key={weekdayIndex} role="gridcell" className="size-9" />;
                    }

                    const isDisabled = disabled(date);
                    const isToday = isSameDay(date, today);
                    const state = rangeState(date);
                    const isSelected = isRange
                      ? state.start || state.end
                      : single !== null && isSameDay(date, single);

                    return (
                      <div
                        key={weekdayIndex}
                        role="gridcell"
                        aria-selected={isSelected || state.between || undefined}
                        className={cn(
                          'size-9',
                          state.between && 'bg-accent',
                          state.start && !state.end && 'rounded-l-md bg-accent',
                          state.end && !state.start && 'rounded-r-md bg-accent',
                        )}
                      >
                        <button
                          type="button"
                          data-date={format(date, DAY_KEY)}
                          data-calendar-day=""
                          tabIndex={isSameDay(date, tabStop) ? 0 : -1}
                          aria-label={format(date, 'PPPP', { locale: dateLocale })}
                          aria-current={isToday ? 'date' : undefined}
                          aria-disabled={isDisabled || undefined}
                          onClick={() => select(date)}
                          onFocus={() => setFocused(date)}
                          onPointerEnter={() => setHovered(date)}
                          className={cn(
                            'relative flex size-9 items-center justify-center rounded-md text-sm outline-2 -outline-offset-2 outline-transparent transition-colors',
                            'hover:bg-accent focus-visible:outline-ring',
                            isToday &&
                              'font-semibold after:absolute after:bottom-1.5 after:size-1 after:rounded-[1px] after:bg-current',
                            isSelected &&
                              'bg-primary text-primary-foreground hover:bg-primary focus-visible:outline-offset-2',
                            isDisabled &&
                              'cursor-not-allowed text-muted-foreground/50 line-through hover:bg-transparent',
                          )}
                        >
                          {date.getDate()}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface CalendarCaptionProps {
  id: string;
  month: Date;
  min?: Date;
  max?: Date;
  onChange: (month: Date) => void;
}

const captionSelect =
  'h-7 cursor-pointer appearance-none rounded-sm bg-transparent px-1.5 text-sm font-medium capitalize outline-2 outline-offset-0 outline-transparent transition-colors hover:bg-accent focus-visible:outline-ring';

/** Month and year as native selects: fast jumps, and the right picker on phones. */
function CalendarCaption({ id, month, min, max, onChange }: CalendarCaptionProps) {
  const { dateLocale, messages } = useLocale();
  const year = month.getFullYear();
  const currentYear = new Date().getFullYear();
  const firstYear = min ? min.getFullYear() : Math.min(year, currentYear - 100);
  const lastYear = max ? max.getFullYear() : Math.max(year, currentYear + 10);

  return (
    <div id={id} className="flex items-center gap-0.5">
      <select
        aria-label={messages.calendar.month}
        value={month.getMonth()}
        onChange={(event) => onChange(new Date(year, Number(event.target.value), 1))}
        className={captionSelect}
      >
        {Array.from({ length: 12 }, (_, index) => (
          <option key={index} value={index}>
            {format(new Date(year, index, 1), 'LLLL', { locale: dateLocale })}
          </option>
        ))}
      </select>
      <select
        aria-label={messages.calendar.year}
        value={year}
        onChange={(event) => onChange(new Date(Number(event.target.value), month.getMonth(), 1))}
        className={captionSelect}
      >
        {Array.from({ length: lastYear - firstYear + 1 }, (_, index) => (
          <option key={index} value={firstYear + index}>
            {firstYear + index}
          </option>
        ))}
      </select>
    </div>
  );
}
