import { useEffect, useState } from 'preact/hooks';
import type { Platform } from './content/types';
import { MOVED } from './content/moved';

/**
 * Everything De Huisbewaarder knows about the person lives here, on their own device.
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

export type TextSize = 'normal' | 'large' | 'larger';
export type CheckAnswer = 'ja' | 'nee' | 'weetniet';

/** The yearly check-up (see checkup.ts). */
export interface CheckupData {
  /** questionId -> answer, in the current or last round. */
  answers: Record<string, CheckAnswer>;
  /** Date the last check-up was finished (YYYY-MM-DD), or ''. */
  last: string;
  /** Missions the last check-up put on the list, not done yet. */
  todo: string[];
}

/** The practice corner (see practice.ts). */
export interface PracticeRound {
  /** The 20 questions of this round, easy to hard. */
  ids: string[];
  /** questionId -> right at the first try. Also tells how far the person is. */
  first: Record<string, boolean>;
  /** Questions to ask again, until they are right. */
  missed: string[];
}
export interface PracticeData {
  /** Date all 20 were right for the first time (YYYY-MM-DD), or ''. */
  done: string;
  /** Rounds started so far. */
  rounds: number;
  /** questionId -> the last round it was asked in, so that new questions come first. */
  seen: Record<string, number>;
  round: PracticeRound | null;
  /** topicId -> date its question was answered right, in "Leren". */
  learned: Record<string, string>;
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
  /** Text size in the app, on top of the phone's own setting. Stays on this device. */
  textSize: TextSize;
  checkup: CheckupData;
  practice: PracticeData;
  /** The note about the new name (December 2026) has been read. Only false for who used the app as ZekerOnline. */
  renamedSeen: boolean;
  /** On the old address only: date the data was taken along to the new address (YYYY-MM-DD), or ''. See moving.ts. */
  movedOn: string;
}

/** Still the old name of the app on purpose: with another key, everyone would lose their progress. */
const KEY = 'zekeronline:v1';

function emptyState(): AppState {
  return { v: 1, platform: null, done: {}, progress: {}, choices: {}, notNeeded: {}, card: { bankId: '', bankName: '', bankPhone: '', helperName: '', helperPhone: '' }, seenIntro: false, readRate: 'normal', textSize: 'normal', checkup: { answers: {}, last: '', todo: [] }, practice: { done: '', rounds: 0, seen: {}, round: null, learned: {} }, renamedSeen: true, movedOn: '' };
}

/** Missions that became topics in the practice corner: who had finished one keeps the tick. */
function keepMovedTicks(s: AppState): AppState {
  const moved = Object.keys(MOVED).filter((id) => s.done[id]);
  if (!moved.length) return s;
  const done = { ...s.done };
  const learned = { ...s.practice.learned };
  for (const id of moved) {
    learned[MOVED[id]] ??= done[id];
    delete done[id];
  }
  return { ...s, done, practice: { ...s.practice, learned } };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (parsed.v !== 1) return emptyState();
    const base = emptyState();
    return keepMovedTicks({ ...base, ...parsed, card: { ...base.card, ...(parsed.card ?? {}) }, checkup: { ...base.checkup, ...(parsed.checkup ?? {}) }, practice: { ...base.practice, ...(parsed.practice ?? {}) }, renamedSeen: parsed.renamedSeen ?? false });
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

/** Calls `fn` after every change. */
export function subscribe(fn: () => void): void {
  listeners.add(fn);
}

export function resetAll(): void {
  // Someone who needs large text still needs it after wiping everything.
  update((s) => ({ ...emptyState(), textSize: s.textSize }));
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
