import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// A3 Studios is served as a static SPA from C:\inetpub\wwwroot\a3.ke.
// IIS rewrites all non-file routes to /index.html so BrowserRouter paths work.
export default defineConfig({
  base: '/',
  plugins: [react()],
  // Cache-busting token for /public art assets (see src/types.ts) — changes every build
  // so browsers/CDN fetch fresh posters/backdrops instead of serving stale cached bytes
  // under the same unchanged filename.
  define: {
    __ART_BUILD__: JSON.stringify(String(Date.now())),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
  },
  server: {
    port: 5180,
    host: true,
  },
});
