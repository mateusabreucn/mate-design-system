import { useTheme } from '@mate-ui/react';
import * as React from 'react';
import {
  LOOK_PROPERTIES,
  LOOK_STORAGE_KEY,
  contrastAttribute,
  findLook,
  lookProperties,
  parseStoredLook,
  type Contrast,
  type Density,
  type Look,
  type Radius,
  type Reach,
  type StoredLook,
  type TextSize,
} from './looks';

interface LookContextValue {
  look: Look;
  /** Current values: the look, plus whatever the visitor changed on top. */
  radius: Radius;
  density: Density;
  brandColor: string | null;
  setLook: (id: string) => void;
  setRadius: (radius: Radius) => void;
  setDensity: (density: Density) => void;
  setBrandColor: (hex: string) => void;
  reach: Reach;
  setReach: (reach: Reach) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  contrast: Contrast;
  setContrast: (contrast: Contrast) => void;
}

const LookContext = React.createContext<LookContextValue | null>(null);

function readStorage(): StoredLook {
  try {
    return parseStoredLook(window.localStorage.getItem(LOOK_STORAGE_KEY));
  } catch {
    return parseStoredLook(null);
  }
}

const MORE_CONTRAST = '(prefers-contrast: more)';

function subscribeContrast(onChange: () => void) {
  const query = window.matchMedia(MORE_CONTRAST);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** Puts the chosen look on <html>, so popups and full-page examples follow it. */
export function LookProvider({ children }: { children: React.ReactNode }) {
  const { brand, setBase, setBrand } = useTheme();
  const [stored, setStored] = React.useState(readStorage);
  const look = findLook(stored.look);
  const systemWantsMore = React.useSyncExternalStore(
    subscribeContrast,
    () => window.matchMedia(MORE_CONTRAST).matches,
  );

  React.useLayoutEffect(() => {
    const root = document.documentElement;
    const properties = lookProperties(stored);
    // An inline --brand would also win over a named brand.
    if (brand !== 'custom') delete properties['--brand'];
    for (const name of LOOK_PROPERTIES) {
      const value = properties[name];
      if (value) root.style.setProperty(name, value);
      else root.style.removeProperty(name);
    }
    root.setAttribute('data-density', stored.density ?? look.density);
    root.removeAttribute('data-tint');
    if (stored.reach === 'accents') root.setAttribute('data-tint', 'none');
    const contrast = contrastAttribute(stored, systemWantsMore);
    if (contrast) root.setAttribute('data-contrast', contrast);
    else root.removeAttribute('data-contrast');
  }, [stored, brand, look, systemWantsMore]);

  React.useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === LOOK_STORAGE_KEY) setStored(parseStoredLook(event.newValue));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const save = React.useCallback((next: StoredLook) => {
    setStored(next);
    try {
      window.localStorage.setItem(LOOK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // The choice still applies for this visit.
    }
  }, []);

  const value: LookContextValue = {
    look,
    radius: stored.radius ?? look.radius,
    density: stored.density ?? look.density,
    brandColor: stored.brandColor ?? look.brand,
    setLook: (id) => {
      const next = findLook(id);
      // Text size and contrast belong to the person, not to the look.
      save({ ...stored, look: next.id, brandColor: null, radius: null, density: null });
      setBase(next.base);
      setBrand(next.brandName ?? (next.brand ? 'custom' : 'neutral'));
    },
    setRadius: (radius) => save({ ...stored, radius }),
    setDensity: (density) => save({ ...stored, density }),
    reach: stored.reach,
    setReach: (reach) => save({ ...stored, reach }),
    textSize: stored.textSize,
    setTextSize: (textSize) => save({ ...stored, textSize }),
    contrast: stored.contrast,
    setContrast: (contrast) => save({ ...stored, contrast }),
    setBrandColor: (brandColor) => {
      save({ ...stored, brandColor });
      setBrand('custom');
    },
  };

  return <LookContext.Provider value={value}>{children}</LookContext.Provider>;
}

export function useLook(): LookContextValue {
  const value = React.useContext(LookContext);
  if (!value) throw new Error('useLook must be used inside <LookProvider>.');
  return value;
}
