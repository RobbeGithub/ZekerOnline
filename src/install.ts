/**
 * Putting De Huisbewaarder on the phone's home screen, so it opens like an app. No app shop involved.
 *
 * - Chrome and Samsung Internet hand us an event (beforeinstallprompt). We keep it, and show the phone's own question
 *   only when the person taps our button.
 * - Other browsers on Android, and every iPhone, have no such event: there we show the steps.
 * - iPhone: an icon on the home screen has its own storage, apart from Safari. What someone already did doesn't come
 *   along, so there we only offer it before the first mission, and warn afterwards.
 * - Everywhere: call it "op uw startscherm zetten". We teach people to install apps only from the shop.
 */
import { useEffect, useState } from 'preact/hooks';
import { MISSIONS } from './content/missions';
import type { Platform } from './content/types';
import { getState, isSettled, update, type AppState } from './storage';

interface InstallEvent extends Event {
  prompt: () => Promise<unknown>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let kept: InstallEvent | null = null;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((l) => l());

/** Opened with the icon on the home screen, not in a browser tab. */
export function openedAsApp(): boolean {
  return (
    ['standalone', 'fullscreen', 'minimal-ui'].some((m) => window.matchMedia(`(display-mode: ${m})`).matches) ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

const markDone = () => {
  if (getState().homeIcon !== 'done') update((s) => ({ ...s, homeIcon: 'done' }));
};

/** Call once, before the first screen: the event comes early and only once. */
export function watchInstall(): void {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    kept = e as InstallEvent;
    tell();
  });
  window.addEventListener('appinstalled', () => {
    kept = null;
    markDone();
    tell();
  });
  // In a browser tab we can't see whether there's an icon. So remember it when the app is opened with one.
  if (openedAsApp()) markDone();
}

/** Can this browser show its own question? */
export function useCanAsk(): boolean {
  const [, setTick] = useState(0);
  useEffect(() => {
    const l = () => setTick((n) => n + 1);
    listeners.add(l);
    l();
    return () => {
      listeners.delete(l);
    };
  }, []);
  return kept !== null;
}

/** Shows the phone's own question. True if the person said yes. */
export async function ask(): Promise<boolean> {
  const e = kept;
  if (!e) return false;
  kept = null; // the browser accepts it only once
  try {
    await e.prompt();
    const yes = (await e.userChoice).outcome === 'accepted';
    if (yes) markDone();
    return yes;
  } catch {
    return false;
  } finally {
    tell();
  }
}

/** Anything on this device that an iPhone's icon wouldn't have? */
export function hasStarted(s: AppState): boolean {
  return (
    MISSIONS.some((m) => isSettled(s, m.id) || s.progress[m.id] !== undefined) ||
    Boolean(s.card.bankId || s.card.helperName || s.card.helperPhone) ||
    Object.keys(s.practice.learned).length > 0
  );
}

/** Before a restart of the phone, also after "Nee, bedankt". Not on an iPhone: there the icon starts with an empty house. */
export function offerRestartIcon(s: AppState, platform: Platform): boolean {
  return platform === 'android' && s.homeIcon !== 'done' && !openedAsApp();
}

/** The card on the home screen, right after the introduction (Robbe, 26 December 2026). On an iPhone only before the first mission. Never again after "Nee, bedankt". */
export function offerIcon(s: AppState, platform: Platform): boolean {
  if (s.homeIcon || platform === 'other' || openedAsApp()) return false;
  return platform === 'ios' ? !hasStarted(s) : true;
}
