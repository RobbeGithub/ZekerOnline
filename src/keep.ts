/**
 * Asking the browser to keep what someone did here. Everything is in the browser's own storage (storage.ts), and a
 * browser may throw that away by itself: when the phone is full, or, in Safari, after seven days of use without a visit.
 * This can't stop someone who deletes "Cookies en andere sitegegevens" themselves: "Over De Huisbewaarder" says so.
 *
 * - Only once there is something to keep.
 * - Again at every start as long as the browser says no: Chrome decides by itself, and more often says yes to someone who
 *   comes back or has the icon.
 * - Not in Firefox: it shows a question that people can't place. (On an iPhone it calls itself FxiOS, and doesn't ask.)
 */
import { hasStarted } from './install';
import { getState, subscribe } from './storage';

let asked = false;

async function ask(): Promise<void> {
  if (asked || !hasStarted(getState())) return;
  asked = true;
  try {
    if (/Firefox\//.test(navigator.userAgent) || !navigator.storage?.persist) return;
    if (!(await navigator.storage.persisted())) await navigator.storage.persist();
  } catch {
    // Private mode, or a browser that doesn't know this. Nothing to do.
  }
}

/** Call once, at the start. */
export function keepData(): void {
  void ask();
  subscribe(() => void ask());
}
