import {
  Button,
  Toggle,
  ToggleGroup,
  cn,
  useLocale,
  useTheme,
  type Mode,
} from '@mate-ui/react';
import { CheckIcon, DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react';
import { useLook } from './look-provider';
import {
  CONTRASTS,
  DENSITIES,
  RADII,
  REACHES,
  TEXT_SIZES,
  looks,
  type Contrast,
  type Density,
  type Radius,
  type Reach,
  type TextSize,
} from './looks';
import { LOCALE_LABELS, SITE_LOCALES, useSite, type SiteLocale } from './site-locale';

export function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[0.8125rem] font-medium">{label}</span>
      {children}
    </div>
  );
}

interface SwatchesProps {
  label: string;
  names: readonly string[];
  value: string;
  onChange: (name: string) => void;
  /** Attributes that make a swatch preview its own color. */
  scope: (name: string) => Record<string, string>;
  /** Utility that paints the swatch inside its scope. */
  fill: string;
}

/** A row of color swatches. Each one is its own color scope, so it previews itself. */
function Swatches({ label, names, value, onChange, scope, fill }: SwatchesProps) {
  const { t } = useSite();
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap items-center gap-2">
      {names.map((name) => {
        const title = t.customizer.colors[name] ?? name;
        return (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={value === name}
            aria-label={title}
            title={title}
            onClick={() => onChange(name)}
            className={cn(
              'focus-ring flex items-center justify-center rounded-sm ring-offset-2 transition-transform active:scale-95 aria-checked:ring-2 aria-checked:ring-foreground',
              'size-7 ring-offset-popover',
            )}
            {...scope(name)}
          >
            <span className={cn('flex size-full items-center justify-center rounded-sm', fill)}>
              {value === name && <CheckIcon weight="bold" className="size-3" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function BaseColorSwatches() {
  const { t } = useSite();
  const { base, setBase, bases } = useTheme();
  return (
    <Swatches
      label={t.customizer.baseColor}
      names={bases}
      value={base}
      onChange={setBase}
      scope={(name) => ({ 'data-base': name })}
      fill="bg-muted-foreground text-background"
    />
  );
}

export function BrandColorSwatches() {
  const { t } = useSite();
  const { base, brand, setBrand, brands } = useTheme();
  return (
    <Swatches
      label={t.customizer.brandColor}
      names={brands.filter((name) => name !== 'custom')}
      value={brand}
      onChange={setBrand}
      // Neutral has no brand block: it shows the primary of the current base.
      scope={(name): Record<string, string> => (name === 'neutral' ? { 'data-base': base } : { 'data-brand': name })}
      fill="bg-primary text-primary-foreground"
    />
  );
}

export function ModeToggle() {
  const { mode, setMode } = useTheme();
  const { messages } = useLocale();
  return (
    <ToggleGroup
      value={[mode]}
      onValueChange={(next) => {
        const picked = next[0];
        if (picked) setMode(picked as Mode);
      }}
    >
      <Toggle value="light" aria-label={messages.theme.light}>
        <SunIcon />
      </Toggle>
      <Toggle value="dark" aria-label={messages.theme.dark}>
        <MoonIcon />
      </Toggle>
      <Toggle value="system" aria-label={messages.theme.system}>
        <DesktopIcon />
      </Toggle>
    </ToggleGroup>
  );
}

export function LanguageToggle() {
  const { locale, setLocale } = useSite();
  return (
    <ToggleGroup
      value={[locale]}
      onValueChange={(next) => {
        const picked = next[0];
        if (picked) setLocale(picked as SiteLocale);
      }}
    >
      {SITE_LOCALES.map((code) => (
        <Toggle
          key={code}
          value={code}
          aria-label={LOCALE_LABELS[code].name}
          title={LOCALE_LABELS[code].name}
        >
          {LOCALE_LABELS[code].short}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

/** Native color input dressed as a swatch. Mate picks readable text for any choice. */
export function CustomColor() {
  const { t } = useSite();
  const { brand } = useTheme();
  const { brandColor, setBrandColor } = useLook();
  return (
    <label className="flex w-fit shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[0.8125rem] text-muted-foreground">
      <span
        className={cn(
          'relative size-7 overflow-hidden rounded-sm border border-input has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring',
          brand === 'custom' && 'ring-2 ring-foreground ring-offset-2 ring-offset-popover',
        )}
        style={{ background: brandColor ?? 'conic-gradient(#c33, #a80, #285, #06a, #63b, #c33)' }}
      >
        <input
          type="color"
          value={brandColor ?? '#0b6e80'}
          onChange={(event) => setBrandColor(event.target.value)}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </span>
      {t.customizer.customColor}
    </label>
  );
}

export function RadiusToggle() {
  const { t } = useSite();
  const { radius, setRadius } = useLook();
  return (
    <ToggleGroup
      aria-label={t.customizer.corners}
      value={[radius]}
      onValueChange={(next) => next[0] && setRadius(next[0] as Radius)}
    >
      {RADII.map((value) => (
        <Toggle key={value} value={value} aria-label={`${parseFloat(value) * 16}px`}>
          <span
            aria-hidden
            className="size-3.5 border-t-2 border-l-2 border-current"
            style={{ borderTopLeftRadius: `calc(${value} * 0.6)` }}
          />
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

export function DensityToggle() {
  const { t } = useSite();
  const { density, setDensity } = useLook();
  return (
    <ToggleGroup
      className="h-auto flex-wrap self-start"
      aria-label={t.customizer.density}
      value={[density]}
      onValueChange={(next) => next[0] && setDensity(next[0] as Density)}
    >
      {DENSITIES.map((value) => (
        <Toggle key={value} value={value}>
          {t.customizer.densities[value]}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

/** Picks a whole look. Each name is set in its own typeface. */
export function LookPicker({ className }: { className?: string }) {
  const { t } = useSite();
  const { look, setLook } = useLook();
  return (
    <ToggleGroup
      aria-label={t.customizer.look}
      value={[look.id]}
      onValueChange={(next) => next[0] && setLook(next[0] as string)}
      className={className}
    >
      {looks.map((item) => (
        <Toggle
          key={item.id}
          value={item.id}
          style={{ fontFamily: item.tokens['--typeface-display'] ?? "'Mona Sans Variable'" }}
        >
          {item.name}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

/** Whether the brand colors the page or only its accents. */
export function ReachToggle() {
  const { t } = useSite();
  const { reach, setReach } = useLook();
  return (
    <ToggleGroup
      className="h-auto flex-wrap self-start"
      aria-label={t.customizer.reach}
      value={[reach]}
      onValueChange={(next) => next[0] && setReach(next[0] as Reach)}
    >
      {REACHES.map((value) => (
        <Toggle key={value} value={value}>
          {t.customizer.reaches[value]}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

/** With a brand, how far it goes. Without one, or outside its reach, which gray. */
export function ColorDetails() {
  const { t } = useSite();
  const { brand } = useTheme();
  const { reach } = useLook();
  const hasBrand = brand !== 'neutral';
  return (
    <>
      {hasBrand && (
        <Row label={t.customizer.reach}>
          <ReachToggle />
        </Row>
      )}
      {(!hasBrand || reach === 'accents') && (
        <Row label={t.customizer.baseColor}>
          <BaseColorSwatches />
        </Row>
      )}
    </>
  );
}

export function TextSizeToggle() {
  const { t } = useSite();
  const { textSize, setTextSize } = useLook();
  return (
    <ToggleGroup
      aria-label={t.customizer.textSize}
      value={[String(textSize)]}
      onValueChange={(next) => next[0] && setTextSize(Number(next[0]) as TextSize)}
    >
      {TEXT_SIZES.map((value) => (
        <Toggle key={value} value={String(value)} aria-label={`${value}%`} style={{ fontSize: `${0.8125 * (value / 100) ** 1.6}rem` }}>
          A
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

export function ContrastToggle() {
  const { t } = useSite();
  const { contrast, setContrast } = useLook();
  return (
    <ToggleGroup
      className="h-auto flex-wrap self-start"
      aria-label={t.customizer.contrast}
      value={[contrast]}
      onValueChange={(next) => next[0] && setContrast(next[0] as Contrast)}
    >
      {CONTRASTS.map((value) => (
        <Toggle key={value} value={value}>
          {t.customizer.contrasts[value]}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

/** Light and dark in one press. */
export function QuickModeButton() {
  const { resolvedMode, setMode } = useTheme();
  const { t } = useSite();
  const { messages } = useLocale();
  const nextMode: Mode = resolvedMode === 'dark' ? 'light' : 'dark';

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setMode(nextMode)}
      aria-label={`${t.customizer.toggleTheme} (${messages.theme[nextMode]})`}
    >
      {resolvedMode === 'dark' ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
