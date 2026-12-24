import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { '@/': fileURLToPath(new URL('./src/', import.meta.url)) },
  },
  // The contrast test reads the real stylesheets. Vitest blanks CSS by default.
  test: { css: true },
});
