import { useEffect, useState } from 'preact/hooks';
import type { Platform } from './content/types';
import { MOVED, NEW_STEPS } from './content/moved';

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
  /** Chosen provider from PROVIDERS, 'andere', or ''. The name and number only for 'andere'. */
  providerId: string;
  providerName: string;
  providerPhone: string;
}

/** Steps someone skipped and still has to do (see skipped.ts). */
export interface Skipped {
  /** Titles of the steps: they stay right when the order changes. */
  steps: string[];
  /** The person has been at the end of the mission: only these steps are left. */
  end: boolean;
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
  /**
   * The mission someone is in the middle of, or ''. The first screen offers it on top, also after a restart and also when it isn't
   * the next one in the order. Gone when it's finished, or with "Later". Stays on this device.
   */
  current: string;
  /** Which order of steps `progress` counts in (see NEW_STEPS in moved.ts). Missing: before 0.29.8. */
  stepsRev?: number;
  /** missionId -> skipped steps. Gone as soon as the mission is finished. */
  skipped: Record<string, Skipped>;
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
  /** The icon on the home screen (install.ts): '' = never asked, 'no' = no thanks, 'done' = it's there. Stays on this device. */
  homeIcon: '' | 'no' | 'done';
}

/** The app's first name. Never change it: everyone would lose their progress. */
const KEY = 'zekeronline:v1';

const STEPS_REV = 5;

function emptyState(): AppState {
  return { v: 1, stepsRev: STEPS_REV, platform: null, done: {}, progress: {}, current: '', skipped: {}, choices: {}, notNeeded: {}, card: { bankId: '', bankName: '', bankPhone: '', helperName: '', helperPhone: '', providerId: '', providerName: '', providerPhone: '' }, seenIntro: false, readRate: 'normal', textSize: 'normal', checkup: { answers: {}, last: '', todo: [] }, practice: { done: '', rounds: 0, seen: {}, round: null, learned: {} }, homeIcon: '' };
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

/** Someone who was halfway through a mission whose steps changed places, goes on where nothing important is skipped. */
function moveProgress(s: AppState, rev: number | undefined): AppState {
  if ((rev ?? 1) >= STEPS_REV) return s;
  const progress = { ...s.progress };
  for (let r = (rev ?? 1) + 1; r <= STEPS_REV; r++)
    for (const [id, to] of Object.entries(NEW_STEPS[r] ?? {})) if (progress[id] !== undefined) progress[id] = to(progress[id], s.choices[id]);
  return { ...s, progress, stepsRev: STEPS_REV };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (parsed.v !== 1) return emptyState();
    const base = emptyState();
    return moveProgress(keepMovedTicks({ ...base, ...parsed, card: { ...base.card, ...(parsed.card ?? {}) }, checkup: { ...base.checkup, ...(parsed.checkup ?? {}) }, practice: { ...base.practice, ...(parsed.practice ?? {}) } }), parsed.stepsRev);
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
