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
