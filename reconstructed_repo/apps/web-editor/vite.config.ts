import react from '@vitejs/plugin-react';
import { join, resolve } from 'node:path';
import { defineConfig } from 'vite';

// Resolve paths relative to the current file's directory (__dirname)
const webEditorRoot = resolve(__dirname);
const triplexPackagesRoot = resolve(__dirname, '../../packages');

export default defineConfig({
  root: join(webEditorRoot, 'src/client'),
  publicDir: resolve(webEditorRoot, '../../public'),
  build: {
    outDir: resolve(webEditorRoot, 'dist/client'),
    emptyOutDir: true,
  },
  server: {
    middlewareMode: true,
  },
  resolve: {
    alias: {
      // Correctly alias the CSS files to their absolute paths.
      '@triplex/lib/themes/base.css': resolve(triplexPackagesRoot, 'lib/themes/base.css'),
      '@triplex/lib/themes/code.css': resolve(triplexPackagesRoot, 'lib/themes/code.css'),
      '@triplex/editor-next/styles.css': resolve(triplexPackagesRoot, '@triplex/editor-next/src/styles.css'),
      
      // Alias the main package entries to their 'src' directory.
      '@triplex/editor-next': resolve(triplexPackagesRoot, '@triplex/editor-next/src'),
      '@triplex/ux': resolve(triplexPackagesRoot, 'ux/src'),
      '@triplex/lib': resolve(triplexPackagesRoot, 'lib/src'),
      '@triplex/bridge': resolve(triplexPackagesRoot, 'bridge/src'),
      '@triplex/websocks-client': resolve(triplexPackagesRoot, 'websocks-client/src'),
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@sentry/react',
    ],
  },
  plugins: [
    react(),
  ],
});