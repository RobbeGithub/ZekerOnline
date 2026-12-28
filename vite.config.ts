import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Two builds:
// - default (`npm run build`): the real installable web app (PWA, works offline).
// - `--mode single` (`npm run build:preview`): one self-contained index.html to look at a version before it's live.
//   It starts from src/preview.tsx, which has no service worker and adds a bar with the changed steps.
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    plugins: [
      preact(),
      single
        ? [
            {
              name: 'preview-entry',
              transformIndexHtml: {
                order: 'pre' as const,
                handler: (html: string) =>
                  html
                    .replace('./src/main.tsx', './src/preview.tsx')
                    .replace(/ *<link rel="(icon|apple-touch-icon)"[^>]*>\n/g, '')
                    .replace('<title>De Huisbewaarder</title>', '<title>Preview De Huisbewaarder</title>\n    <meta name="claude:search" content="Preview of a Dutch web app that helps people secure their phone, email and bank step by step. A dark bar at the top jumps to the steps that changed; below it is the whole app, on a light background with blue buttons.">'),
              },
            },
            viteSingleFile(),
          ]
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
