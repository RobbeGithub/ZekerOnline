import { render } from 'preact';
// Self-hosted font: no request to Google Fonts, so nothing about the visitor leaves the device.
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import './styles.css';
import { registerSW } from 'virtual:pwa-register';
import { App } from './app';
import { followTextSize } from './textsize';
import { watchInstall } from './install';
import { keepData } from './keep';

// A phone keeps De Huisbewaarder saved so it works offline. When a new version is out, install it right away and
// reload the page once, so nobody keeps an old version (an old version doesn't know new links, such as a
// transfer code). Also look for a new version each time the app comes back to the screen.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') registration.update().catch(() => undefined);
    });
  },
});

followTextSize();
watchInstall();
keepData();
render(<App />, document.getElementById('app')!);
