import { enUS as dateLocale } from 'date-fns/locale/en-US';
import type { LocaleDefinition } from '@/lib/locale/types';

export const enUS: LocaleDefinition = {
  code: 'en-US',
  dateLocale,
  dateFormat: 'MM/dd/yyyy',
  datePlaceholder: 'mm/dd/yyyy',
  messages: {
    close: 'Close',
    clear: 'Clear',
    loading: 'Loading',
    search: 'Search',
    menu: 'Menu',
    breadcrumb: 'Breadcrumb',
    noResults: 'No results found',
    optional: 'Optional',
    remove: (label) => `Remove ${label}`,

    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Could not copy',

    showPassword: 'Show password',
    hidePassword: 'Hide password',
    capsLockOn: 'Caps Lock is on',
    passwordStrength: ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'],

    increase: 'Increase',
    decrease: 'Decrease',

    pagination: {
      label: 'Pagination',
      previous: 'Previous page',
      next: 'Next page',
      page: (page) => `Page ${page}`,
      morePages: 'More pages',
    },

    calendar: {
      previousMonth: 'Previous month',
      nextMonth: 'Next month',
      month: 'Month',
      year: 'Year',
      openCalendar: 'Open calendar',
      pickDate: 'Pick a date',
      pickRange: 'Pick a date range',
      today: 'Today',
      tomorrow: 'Tomorrow',
      inAWeek: 'In a week',
      last7Days: 'Last 7 days',
      last30Days: 'Last 30 days',
      thisMonth: 'This month',
      lastMonth: 'Last month',
    },

    stepper: {
      step: (current, total) => `Step ${current} of ${total}`,
      completed: 'Completed',
    },

    fileUpload: {
      choose: 'Choose a file',
      orDrop: 'or drop it here',
      maxSize: (size) => `Up to ${size}`,
      tooLarge: (name, size) => `${name} is larger than ${size}`,
      wrongType: (name) => `${name} is not an accepted file type`,
      tooMany: (limit) => (limit === 1 ? 'Only one file is allowed' : `Only ${limit} files are allowed`),
    },

    toast: {
      notifications: 'Notifications',
    },

    theme: {
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
  },
};
