import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import playlist from './api/playlist.js';

// Serve the same endpoint as Vercel when running Astro locally.
function servePlaylist(server) {
  server.middlewares.use('/api/playlist', playlist);
}

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://akshoofie.vercel.app',
  integrations: [react(), sitemap()],
  vite: {
    // Keep production builds from replacing the running dev server's React runtime.
    cacheDir:
      process.env.NODE_ENV === 'production'
        ? 'node_modules/.vite-build'
        : 'node_modules/.vite-dev',
    plugins: [
      {
        name: 'local-playlist',
        configureServer: servePlaylist,
        configurePreviewServer: servePlaylist,
      },
    ],
  },
  markdown: {
    shikiConfig: {
      theme: 'vesper',
      wrap: true,
    },
  },
});
