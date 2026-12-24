/**
 * The app moved from GitHub's address to its own (December 2026), together with its new name.
 *
 * - A browser keeps progress and the emergency card per address, so they don't come along by themselves.
 * - A phone that has the app saved keeps opening the old address from its own memory, and can't get new versions there
 *   any more: the old address then only sends on to the new one. So this version has to do the moving by itself.
 * - It must never send anyone (with their emergency card in the link) to an address that isn't ours yet. So it first
 *   loads one small picture from the new address, which only exists where this app lives.
 */
import { useEffect, useState } from 'preact/hooks';
import { MISSIONS } from './content/missions';
import { pack } from './transfer';
import { getState, isSettled, today, update, type AppState } from './storage';

export const NEW_ADDRESS = 'dehuisbewaarder.be';
export const NEW_HOME = 'https://dehuisbewaarder.be/';
const OLD_HOST = 'robbegithub.github.io';

export const isOldAddress = (): boolean => location.hostname === OLD_HOST;

/** Is the app already there? A picture, because that needs no permission from the other address. */
function newHomeAnswers(): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = `${NEW_HOME}hier-woont-de-huisbewaarder.svg?${Date.now()}`;
  });
}

let ready = false;
/** "Later": until the app is opened again. */
let later = false;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

export function moveLater(): void {
  later = true;
  tell();
}

/** True on the old address, once the new one works. Looks again each time the app comes back to the screen. */
export function useMustMove(): boolean {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!isOldAddress()) return;
    const listener = () => setTick((n) => n + 1);
    const look = () => {
      if (ready || document.visibilityState !== 'visible') return;
      newHomeAnswers().then((ok) => {
        if (ok) {
          ready = true;
          tell();
        }
      });
    };
    listeners.add(listener);
    document.addEventListener('visibilitychange', look);
    look();
    return () => {
      listeners.delete(listener);
      document.removeEventListener('visibilitychange', look);
    };
  }, []);
  return isOldAddress() && ready && !later;
}

/** Is there anything to take along? */
export function hasData(s: AppState): boolean {
  return (
    MISSIONS.some((m) => isSettled(s, m.id) || s.progress[m.id] !== undefined) ||
    Boolean(s.card.bankId || s.card.helperName || s.card.helperPhone || s.checkup.last || s.practice.done) ||
    Object.keys(s.practice.learned).length > 0
  );
}

/** Opens the new address with everything in the link, after the "#", which browsers never send to a server. */
export async function moveNow(): Promise<void> {
  const payload = await pack(getState(), undefined, Date.now(), true);
  update((s) => ({ ...s, movedOn: today() }));
  location.href = `${NEW_HOME}#/ontvang/${payload}`;
}
