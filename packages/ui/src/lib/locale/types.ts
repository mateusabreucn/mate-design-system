import type { Locale as DateFnsLocale } from 'date-fns';

/**
 * Every string a Mate component can render on its own.
 * Add a key here and TypeScript will flag each locale that is missing it.
 */
export interface Messages {
  close: string;
  clear: string;
  loading: string;
  search: string;
  menu: string;
  breadcrumb: string;
  noResults: string;
  optional: string;
  remove: (label: string) => string;

  copy: string;
  copied: string;
  copyFailed: string;

  showPassword: string;
  hidePassword: string;
  capsLockOn: string;
  /** Labels for strength scores 0 to 4. */
  passwordStrength: readonly [string, string, string, string, string];

  increase: string;
  decrease: string;

  pagination: {
    label: string;
    previous: string;
    next: string;
    page: (page: number) => string;
    morePages: string;
  };

  calendar: {
    previousMonth: string;
    nextMonth: string;
    month: string;
    year: string;
    openCalendar: string;
    pickDate: string;
    pickRange: string;
    today: string;
    tomorrow: string;
    inAWeek: string;
    last7Days: string;
    last30Days: string;
    thisMonth: string;
    lastMonth: string;
  };

  stepper: {
    /** Announced before each step title. */
    step: (current: number, total: number) => string;
    completed: string;
  };

  fileUpload: {
    /** The part of the prompt that looks like a link. */
    choose: string;
    /** Follows `choose`. */
    orDrop: string;
    maxSize: (size: string) => string;
    tooLarge: (name: string, size: string) => string;
    wrongType: (name: string) => string;
    tooMany: (limit: number) => string;
  };

  toast: {
    notifications: string;
  };

  theme: {
    light: string;
    dark: string;
    system: string;
  };
}

export interface LocaleDefinition {
  /** BCP 47 tag, used for Intl formatting and the `lang` of date output. */
  code: string;
  messages: Messages;
  /** date-fns locale: month names, week start, parsing. */
  dateLocale: DateFnsLocale;
  /** Numeric date pattern users type, in date-fns tokens. */
  dateFormat: 'MM/dd/yyyy' | 'dd/MM/yyyy' | 'yyyy/MM/dd';
  /** The same pattern in words the user reads, shown as the placeholder. */
  datePlaceholder: string;
}
