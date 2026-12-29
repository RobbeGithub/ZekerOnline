/**
 * Steps someone skipped. A mission with a step that still has to be done isn't finished: its last page says which one,
 * and it stays open (Robbe, 29 December 2026: with every step skipped, the app still said "Goed gedaan").
 * Skipping is never a dead end: the last page also has "Niet nodig voor mij".
 */
import type { Mission } from './content/types';
import { choiceFor, stepsFor } from './helper';
import type { AppState } from './storage';

type S = Pick<AppState, 'skipped' | 'choices'>;

/** Where they are, from 0, within the steps for this person's choice. */
export function skippedSteps(s: S, mission: Mission): number[] {
  const titles = s.skipped[mission.id]?.steps ?? [];
  if (!titles.length) return [];
  return stepsFor(mission, choiceFor(s, mission)).flatMap((st, i) => (titles.includes(st.title) ? [i] : []));
}

/** Only skipped steps are left. */
export function isAlmost(s: S, mission: Mission): boolean {
  return Boolean(s.skipped[mission.id]?.end) && skippedSteps(s, mission).length > 0;
}

/** "Nog 1 stap te doen", or '' when the mission isn't at its end. */
export function almostLabel(s: S, mission: Mission): string {
  if (!isAlmost(s, mission)) return '';
  const n = skippedSteps(s, mission).length;
  return `Nog ${n} ${n === 1 ? 'stap' : 'stappen'} te doen`;
}

export function withSkipped(s: AppState, id: string, titles: string[]): AppState {
  const old = s.skipped[id] ?? { steps: [], end: false };
  return { ...s, skipped: { ...s.skipped, [id]: { ...old, steps: [...new Set([...old.steps, ...titles])] } } };
}

export function withoutSkipped(s: AppState, id: string, titles?: string[]): AppState {
  if (!s.skipped[id]) return s;
  const skipped = { ...s.skipped };
  const steps = titles ? skipped[id].steps.filter((t) => !titles.includes(t)) : [];
  if (steps.length) skipped[id] = { ...skipped[id], steps };
  else delete skipped[id];
  return { ...s, skipped };
}
