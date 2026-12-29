import { render } from 'preact';
import { useState } from 'preact/hooks';
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import './styles.css';
import { App } from './app';
import { APP_VERSION } from './config';
import { followTextSize } from './textsize';
import { getState, update } from './storage';

/**
 * Only for `npm run build:preview`: the whole app in one page, for Robbe to look at before a version goes live.
 * The bar at the top jumps to the steps that changed. Update CHANGED for every version. Never part of the live app.
 */
const CHANGED: { label: string; mission: string; step: number; choice?: string }[] = [
  { label: 'Uw provider', mission: 'noodkaart', step: 3 },
  { label: 'Contacten', mission: 'noodkaart', step: 4 },
  { label: 'Goede code', mission: 'schermslot', step: 2 },
  { label: 'Kent u de codes?', mission: 'updates', step: 1 },
  { label: 'Update', mission: 'updates', step: 2 },
  { label: 'Welke app?', mission: 'wachtwoorden', step: 1, choice: 'gsm' },
  { label: 'Waar bewaard?', mission: 'wachtwoorden', step: 2, choice: 'gsm' },
  { label: 'Herstelgegevens', mission: 'email-wachtwoord', step: 1, choice: 'gmail' },
  { label: 'Reservecodes', mission: 'email-slot', step: 3, choice: 'gmail' },
  { label: 'Noodgeval kaart', mission: 'bank-limieten', step: 5 },
  { label: 'Regel 2', mission: 'oplichting', step: 2 },
  { label: 'Pincode simkaart', mission: 'gsm-nummer', step: 1 },
  { label: 'Makkelijke pincode?', mission: 'gsm-nummer', step: 3 },
];

function open(c: { mission: string; step: number; choice?: string }): void {
  update((s) => {
    const done = { ...s.done };
    delete done[c.mission];
    return { ...s, done, progress: { ...s.progress, [c.mission]: c.step - 1 }, choices: c.choice ? { ...s.choices, [c.mission]: c.choice } : s.choices };
  });
  location.hash = `#/missie/${c.mission}`;
}

function Preview() {
  const [now, setNow] = useState(0);
  const [round, setRound] = useState(0);
  const go = (i: number) => {
    open(CHANGED[i]);
    setNow(i);
    setRound((n) => n + 1); // a fresh start of the app, so that it opens the right step
    window.scrollTo(0, 0);
  };
  return (
    <>
      <div class="preview-bar">
        <p>Preview of {APP_VERSION}, not live yet. Jump to what changed:</p>
        <div>
          {CHANGED.map((c, i) => (
            <button key={c.label} type="button" aria-pressed={i === now} onClick={() => go(i)}>{c.label}</button>
          ))}
        </div>
      </div>
      <App key={round} />
    </>
  );
}

const css = document.createElement('style');
css.textContent = `
.preview-bar { background: #1E242B; color: #fff; padding: calc(12px + env(safe-area-inset-top)) 16px 14px; font-size: 16px; line-height: 1.4; }
.preview-bar p { margin: 0 0 10px; }
.preview-bar div { display: flex; flex-wrap: wrap; gap: 8px; }
.preview-bar button { min-height: 44px; padding: 8px 14px; border: 2px solid #fff; border-radius: 22px; background: transparent; color: #fff; font: inherit; font-weight: 700; }
.preview-bar button[aria-pressed=true] { background: #fff; color: #1E242B; }`;
document.head.append(css);

followTextSize();
update((s) => ({ ...s, seenIntro: true, platform: s.platform ?? 'android' }));
if (!getState().homeIcon) update((s) => ({ ...s, homeIcon: 'no' })); // an icon of a preview makes no sense
open(CHANGED[0]);
render(<Preview />, document.getElementById('app')!);
