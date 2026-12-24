import { BRAND_COLORS, MateProvider, Spinner, ThemeProvider, Toaster, TooltipProvider } from '@mate-ui/react';
import * as React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router';
import { DocsLayout } from '../pages/docs-layout';
import { NotFound } from '../pages/not-found';
import { exampleComponents } from '../examples';
import { examples } from '../examples/data';
import { AppearanceBar } from './appearance';
import { LookProvider } from './look-provider';
import { Shell } from './shell';
import { MATE_LOCALES, SiteLocaleProvider, useSite } from './site-locale';

const Home = React.lazy(() => import('../pages/home').then((m) => ({ default: m.Home })));
const ComponentsIndex = React.lazy(() =>
  import('../pages/components-index').then((m) => ({ default: m.ComponentsIndex })),
);
const ComponentPage = React.lazy(() =>
  import('../pages/component-page').then((m) => ({ default: m.ComponentPage })),
);
const GuidePage = React.lazy(() => import('../pages/guide-page').then((m) => ({ default: m.GuidePage })));
const BlocksPage = React.lazy(() => import('../pages/blocks-page').then((m) => ({ default: m.BlocksPage })));
const BlockFullPage = React.lazy(() =>
  import('../pages/blocks-page').then((m) => ({ default: m.BlockFullPage })),
);

const ExamplesPage = React.lazy(() =>
  import('../pages/examples-page').then((m) => ({ default: m.ExamplesPage })),
);

const BRANDS = [...BRAND_COLORS, 'custom'];

/** Feeds the site language into every Mate component, so demos localize live. */
function LocalizedMate({ children }: { children: React.ReactNode }) {
  const { locale } = useSite();
  return <MateProvider locale={MATE_LOCALES[locale]}>{children}</MateProvider>;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
    document.querySelector('[data-page-scroll]')?.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <ThemeProvider brands={BRANDS}>
      <LookProvider>
      <SiteLocaleProvider>
        <LocalizedMate>
          <TooltipProvider>
            <BrowserRouter>
              <ScrollToTop />
              <React.Suspense fallback={<div className="grid min-h-dvh place-items-center"><Spinner /></div>}>
              <Routes>
                {examples.map(({ slug }) => {
                  const Example = exampleComponents[slug];
                  return <Route key={slug} path={`examples/${slug}/*`} element={<Example />} />;
                })}
                <Route path="blocks/:slug" element={<BlockFullPage />} />
                <Route element={<Shell />}>
                  <Route index element={<Home />} />
                  <Route path="examples" element={<ExamplesPage />} />
                  <Route path="docs" element={<DocsLayout />}>
                    <Route index element={<Navigate to="/docs/introduction" replace />} />
                    <Route path="components" element={<ComponentsIndex />} />
                    <Route path="components/:slug" element={<ComponentPage />} />
                    <Route path="blocks" element={<BlocksPage />} />
                    <Route path=":slug" element={<GuidePage />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
              </React.Suspense>
              <AppearanceBar />
            </BrowserRouter>
            {/* Above the Appearance button, which holds the same corner. */}
            <Toaster className="bottom-18 sm:bottom-18" />
          </TooltipProvider>
        </LocalizedMate>
      </SiteLocaleProvider>
      </LookProvider>
    </ThemeProvider>
  );
}
