import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Two builds:
// - default (`npm run build`): the real installable web app (PWA, works offline).
// - `--mode single` (`npm run build:preview`): one self-contained index.html for quick previews.
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    plugins: [
      preact(),
      single
        ? viteSingleFile()
        : VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icon.svg', 'apple-touch-icon.png', 'THIRD-PARTY-NOTICES.txt'],
            // Calendar files go straight to the server; otherwise the phone would get the app instead of the file.
            workbox: { navigateFallbackDenylist: [/\/herinnering\//] },
            manifest: {
              name: 'De Huisbewaarder',
              short_name: 'Huisbewaarder',
              description: 'Uw hulp om alles online op slot te doen.',
              lang: 'nl-BE',
              start_url: './',
              display: 'standalone',
              background_color: '#FAF7F2',
              theme_color: '#1F5AA6',
              icons: [
                { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
                { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
                { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
                { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
              ],
              // Keep the icon pressed on an Android phone: straight to the three buttons at the bottom of the app.
              shortcuts: [
                { name: 'Er ging iets mis', url: './#/hulp', icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }] },
                { name: 'Is dit oplichting?', url: './#/oplichting', icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }] },
                { name: 'Noodkaart', url: './#/noodkaart', icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }] },
              ],
            },
          }),
    ],
    build: {
      outDir: single ? 'dist-preview' : 'dist',
      // In the single-file preview, inline the fonts too.
      assetsInlineLimit: single ? 100_000_000 : 4096,
    },
  };
});
