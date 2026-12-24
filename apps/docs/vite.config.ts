import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { BRAND_COLORS, getThemeScript } from '../../packages/ui/src/lib/theme/theme.ts';
import { getLookScript } from './src/site/looks.ts';

/**
 * Applies the stored theme and look before first paint, so the page never
 * flashes. The build also gets a Content Security Policy that allows this one
 * inline script by its hash. The dev server needs inline scripts of its own.
 */
function themeScript(): Plugin {
  const script = `${getThemeScript({ brands: [...BRAND_COLORS, 'custom'] })};${getLookScript()}`;
  const hash = createHash('sha256').update(script).digest('base64');
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'sha256-${hash}'`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
  ].join('; ');
  return {
    name: 'mate-theme-script',
    transformIndexHtml: (_, { bundle }) => [
      ...(bundle
        ? [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: policy }, injectTo: 'head-prepend' as const }]
        : []),
      { tag: 'script', children: script, injectTo: 'head-prepend' },
    ],
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), themeScript()],
  resolve: {
    alias: [
      // Read the library from source for instant HMR. The CSS subpath still
      // resolves through the package's exports.
      {
        find: /^@mate-ui\/react$/,
        replacement: fileURLToPath(new URL('../../packages/ui/src/index.ts', import.meta.url)),
      },
      // Library files import each other through `@/`, the alias they are
      // installed under in a project. Docs code itself uses relative imports.
      { find: /^@\//, replacement: fileURLToPath(new URL('../../packages/ui/src/', import.meta.url)) },
    ],
  },
});
