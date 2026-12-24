import { Button, Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@mate-ui/react';
import { PaletteIcon, XIcon } from '@phosphor-icons/react';
import * as React from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  BrandColorSwatches,
  ColorDetails,
  ContrastToggle,
  CustomColor,
  DensityToggle,
  LanguageToggle,
  LookPicker,
  ModeToggle,
  RadiusToggle,
  Row,
  TextSizeToggle,
} from './customizer';
import { useSite } from './site-locale';

/** The previews on /examples are iframes of these same pages. They go without the bar. */
const isPreview = window.self !== window.top;

/** Where a full-screen page closes to, or null on the pages of the docs. */
function closeTarget(pathname: string): string | null {
  const block = /^\/blocks\/([^/]+)/.exec(pathname);
  if (block) return `/docs/blocks#${block[1]}`;
  return /^\/examples\/[^/]/.test(pathname) ? '/examples' : null;
}

/**
 * Always on screen, on every page: the appearance panel and, over a full-screen
 * preview, the way out of it.
 */
export function AppearanceBar() {
  const { t } = useSite();
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const target = closeTarget(pathname);
  const isBlock = pathname.startsWith('/blocks/');

  const close = React.useCallback(() => {
    // A block opens from several pages: go back to the one it came from.
    if (isBlock && key !== 'default') navigate(-1);
    else if (target) navigate(target);
  }, [isBlock, key, navigate, target]);

  React.useEffect(() => {
    if (!isBlock || isPreview) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      // Escape belongs to whatever is open on top of the page first.
      if (document.querySelector('[role=dialog], [role=alertdialog], [role=menu], [role=listbox]')) return;
      close();
    };
    // Capture runs before an open popup reacts and disappears.
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isBlock, close]);

  if (isPreview) return null;
  return (
    <>
      {/* On a phone the bar would sit on the last button of the page. */}
      {target && <div aria-hidden className="h-20 bg-background sm:hidden" />}
      <div className="fixed right-4 bottom-4 z-40 flex gap-2 sm:right-6 sm:bottom-6">
        {target && (
          <Button variant="outline" className="bg-popover shadow-popup" onClick={close}>
            <XIcon />
            {t.appearance.close}
          </Button>
        )}
        <Popover>
          <PopoverTrigger
            render={
              <Button className="shadow-popup">
                <PaletteIcon weight="fill" />
                {t.appearance.title}
              </Button>
            }
          />
          <PopoverContent
            side="top"
            align="end"
            className="flex max-h-[calc(100dvh-6rem)] w-104 max-w-[calc(100vw-2rem)] flex-col gap-4 overflow-y-auto"
          >
            <PopoverTitle className="sr-only">{t.appearance.title}</PopoverTitle>
            <Row label={t.customizer.look}>
              <LookPicker className="h-auto flex-wrap self-start" />
            </Row>
            <Row label={t.customizer.brandColor}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <BrandColorSwatches />
                <CustomColor />
              </div>
            </Row>
            <ColorDetails />
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              <Row label={t.customizer.mode}>
                <ModeToggle />
              </Row>
              <Row label={t.customizer.language}>
                <LanguageToggle />
              </Row>
              <Row label={t.customizer.textSize}>
                <TextSizeToggle />
              </Row>
            </div>
            <Row label={t.customizer.contrast}>
              <ContrastToggle />
            </Row>
            <Row label={t.customizer.corners}>
              <RadiusToggle />
            </Row>
            <Row label={t.customizer.density}>
              <DensityToggle />
            </Row>
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
}
