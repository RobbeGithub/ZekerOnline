import { useEffect, useState } from 'preact/hooks';
import type { Platform } from './content/types';

/**
 * Everything ZekerOnline knows about the person lives here, on their own device.
 * There is no server and no account. Nothing in this object ever leaves the device.
 */
export interface CardData {
  /** Chosen bank from BANKS, 'andere', or '' when not chosen yet. */
  bankId: string;
  bankName: string;
  bankPhone: string;
  helperName: string;
  helperPhone: string;
}

export interface AppState {
  v: 1;
  /** null = detect from the browser. */
  platform: Platform | null;
  /** missionId -> date it was finished (YYYY-MM-DD). */
  done: Record<string, string>;
  /** missionId -> index of the step the person was on, to resume later. */
  progress: Record<string, number>;
  /** missionId -> chosen option (e.g. email provider). */
  choices: Record<string, string>;
  /** missionId -> date the person said "I don't use this". */
  notNeeded: Record<string, string>;
  card: CardData;
  /** The first-visit introduction has been shown. */
  seenIntro: boolean;
  /** Read-aloud speed. */
  readRate: 'normal' | 'slow';
}

const KEY = 'zekeronline:v1';

function emptyState(): AppState {
  return { v: 1, platform: null, done: {}, progress: {}, choices: {}, notNeeded: {}, card: { bankId: '', bankName: '', bankPhone: '', helperName: '', helperPhone: '' }, seenIntro: false, readRate: 'normal' };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (parsed.v !== 1) return emptyState();
    const base = emptyState();
    return { ...base, ...parsed, card: { ...base.card, ...(parsed.card ?? {}) } };
  } catch {
    return emptyState();
  }
}

let state: AppState = load();
const listeners = new Set<() => void>();

export function getState(): AppState {
  return state;
}

export function update(fn: (s: AppState) => AppState): void {
  state = fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage can be unavailable (private mode, embedded previews). Keep working in memory.
  }
  listeners.forEach((l) => l());
}

export function resetAll(): void {
  update(() => emptyState());
}

/** Done, or not needed for this person. */
export function isSettled(s: AppState, missionId: string): boolean {
  return Boolean(s.done[missionId] || s.notNeeded[missionId]);
}

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Re-renders the calling component whenever the state changes. */
export function useAppState(): AppState {
  const [, setTick] = useState(0);
  useEffect(() => {
    const listener = () => setTick((n) => n + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return state;
}
