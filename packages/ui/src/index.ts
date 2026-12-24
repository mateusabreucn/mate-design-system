// Everything in one module, for the docs site. Projects install single
// components from the registry instead.

export { cn } from '@/lib/utils';
export type { ControlSize, StyledProps } from '@/lib/styles';

// Locale
export { MateProvider, useLocale, type MateProviderProps } from '@/lib/locale/provider';
export type { LocaleDefinition, Messages } from '@/lib/locale/types';
export { enUS } from '@/lib/locale/en-us';
export { ptBR } from '@/lib/locale/pt-br';
export { es } from '@/lib/locale/es';

// Theme
export { ThemeProvider, ThemeScript, useTheme, type ThemeProviderProps, type ThemeScriptProps } from '@/lib/theme/provider';
export {
  BASE_COLORS,
  BRAND_COLORS,
  DEFAULT_STORAGE_KEY,
  MODES,
  getThemeScript,
  type BaseColor,
  type BrandColor,
  type BuiltInBaseColor,
  type BuiltInBrandColor,
  type Mode,
  type ResolvedMode,
  type ThemeScriptOptions,
} from '@/lib/theme/theme';

// Components
export * from '@/components/ui/accordion';
export * from '@/components/ui/alert-dialog';
export * from '@/components/ui/alert';
export * from '@/components/ui/avatar';
export * from '@/components/ui/badge';
export * from '@/components/ui/breadcrumb';
export * from '@/components/ui/button';
export * from '@/components/ui/calendar';
export * from '@/components/ui/card';
export * from '@/components/ui/checkbox';
export * from '@/components/ui/choice-card';
export * from '@/components/ui/combobox';
export * from '@/components/ui/command';
export * from '@/components/ui/context-menu';
export * from '@/components/ui/copy-button';
export * from '@/components/ui/date-picker';
export * from '@/components/ui/description-list';
export * from '@/components/ui/dialog';
export * from '@/components/ui/dropdown-menu';
export * from '@/components/ui/empty-state';
export * from '@/components/ui/field';
export * from '@/components/ui/file-upload';
export * from '@/components/ui/input';
export * from '@/components/ui/number-input';
export * from '@/components/ui/otp-input';
export * from '@/components/ui/pagination';
export * from '@/components/ui/password-input';
export * from '@/components/ui/popover';
export * from '@/components/ui/progress';
export * from '@/components/ui/radio-group';
export * from '@/components/ui/scroll-area';
export * from '@/components/ui/select';
export * from '@/components/ui/separator';
export * from '@/components/ui/sheet';
export * from '@/components/ui/sidebar';
export * from '@/components/ui/skeleton';
export * from '@/components/ui/slider';
export * from '@/components/ui/spinner';
export * from '@/components/ui/stat';
export * from '@/components/ui/stepper';
export * from '@/components/ui/switch';
export * from '@/components/ui/table';
export * from '@/components/ui/tabs';
export * from '@/components/ui/textarea';
export * from '@/components/ui/toast';
export * from '@/components/ui/toggle-group';
export * from '@/components/ui/tooltip';
export * from '@/components/ui/typography';
