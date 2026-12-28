import { defineConfig } from 'vite';
// base './' lets the built site run from any folder or host.
export default defineConfig({
  base: './',
  build: { target: 'es2022', assetsInlineLimit: 0, chunkSizeWarningLimit: 900,
    rollupOptions: { output: { entryFileNames: 'assets/site.js', chunkFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } } },
});
