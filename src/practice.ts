/**
 * The practice corner has two parts, each with its own green tick. Everything stays on the device.
 *
 * "Leren": the topics in content/topics.ts. A topic is learned when its question is answered right.
 *
 * "Oefenen": which 20 questions someone gets, and how far they are.
 * - Four levels of five questions, from easy to hard.
 * - Questions not seen yet come first, so 100 questions make five rounds without a repeat.
 * - A question answered wrong comes back after the 20, until it's right. Then this part gets its green tick.
 */
import { PRACTICE, PRACTICE_BY_ID, type Level, type PracticeQuestion } from './content/practice';
import { TOPICS, TOPICS_BY_ID } from './content/topics';
import type { AppState, PracticeData, PracticeRound } from './storage';

export const LEVELS: Level[] = [1, 2, 3, 4];
export const PER_LEVEL = 5;
export const ROUND_SIZE = LEVELS.length * PER_LEVEL;

const kind = (q: PracticeQuestion) => q.answer ?? 'choose';

/**
 * Five questions of one level: least recently seen first. Every five have a real and a false message, and the
 * kinds run out evenly, so the last new five are as mixed as the first.
 */
export function pickLevel(level: Level, seen: Record<string, number>, random: () => number = Math.random): string[] {
  const pool = PRACTICE.filter((q) => q.level === level).map((q) => ({ q, seen: seen[q.id] ?? 0, r: random() }));
  const picked: PracticeQuestion[] = [];
  while (picked.length < PER_LEVEL && pool.length) {
    const oldest = Math.min(...pool.map((x) => x.seen));
    const fresh = pool.filter((x) => x.seen === oldest);
    const count = (k: string) => fresh.filter((x) => kind(x.q) === k).length;
    const missing = ['real', 'scam'].find((k) => count(k) > 0 && !picked.some((q) => kind(q) === k));
    const want = missing ?? ['choose', 'real', 'scam'].sort((a, b) => count(b) - count(a))[0];
    const next = fresh.filter((x) => kind(x.q) === want).sort((a, b) => a.r - b.r)[0];
    picked.push(next.q);
    pool.splice(pool.indexOf(next), 1);
  }
  return picked
    .map((q) => ({ id: q.id, r: random() }))
    .sort((a, b) => a.r - b.r)
    .map((x) => x.id);
}

export function newRound(p: PracticeData, random: () => number = Math.random): PracticeData {
  const ids = LEVELS.flatMap((l) => pickLevel(l, p.seen, random));
  return { ...p, rounds: p.rounds + 1, round: { ids, first: {}, missed: [] } };
}

/** The round, or null when there is none, or when an update of the app removed one of its questions. */
export function currentRound(p: PracticeData): PracticeRound | null {
  const r = p.round;
  return r && r.ids.length > 0 && r.ids.every((id) => PRACTICE_BY_ID[id]) ? r : null;
}

export interface Position {
  phase: 'first' | 'again' | 'finished';
  /** null when finished */
  question: PracticeQuestion | null;
  /** Questions answered in the first go, 0 to 20. */
  answered: number;
  /** Questions that still have to come back. */
  left: number;
}

export function position(r: PracticeRound): Position {
  const answered = r.ids.filter((id) => id in r.first).length;
  const next = r.ids.find((id) => !(id in r.first));
  if (next) return { phase: 'first', question: PRACTICE_BY_ID[next], answered, left: r.missed.length };
  if (r.missed.length) return { phase: 'again', question: PRACTICE_BY_ID[r.missed[0]], answered, left: r.missed.length };
  return { phase: 'finished', question: null, answered, left: 0 };
}

/** Saves one answer. Only the question that is open now can be answered. */
export function withPractice(p: PracticeData, id: string, right: boolean, today: string): PracticeData {
  const r = currentRound(p);
  if (!r) return p;
  const at = position(r);
  if (at.question?.id !== id) return p;
  const round: PracticeRound =
    at.phase === 'first'
      ? { ...r, first: { ...r.first, [id]: right }, missed: right ? r.missed : [...r.missed, id] }
      : { ...r, missed: right ? r.missed.slice(1) : [...r.missed.slice(1), id] };
  const finished = position(round).phase === 'finished';
  return { ...p, round, seen: { ...p.seen, [id]: p.rounds }, done: finished ? p.done || today : p.done };
}

export type PracticeStatus = 'done' | 'busy' | 'todo';

/** "Oefenen": the 20 questions. */
export function testStatus(p: PracticeData): PracticeStatus {
  if (p.done) return 'done';
  return currentRound(p) ? 'busy' : 'todo';
}

export function learnedCount(p: PracticeData): number {
  return TOPICS.filter((t) => p.learned[t.id]).length;
}

/** "Leren": the topics. */
export function learnStatus(p: PracticeData): PracticeStatus {
  const n = learnedCount(p);
  return n === TOPICS.length ? 'done' : n > 0 ? 'busy' : 'todo';
}

/** The whole corner, for the home screen: both ticks. */
export function practiceStatus(s: AppState): PracticeStatus {
  const parts = [learnStatus(s.practice), testStatus(s.practice)];
  if (parts.every((x) => x === 'done')) return 'done';
  return parts.every((x) => x === 'todo') ? 'todo' : 'busy';
}

export function withLearned(p: PracticeData, topicId: string, today: string): PracticeData {
  if (!TOPICS_BY_ID[topicId] || p.learned[topicId]) return p;
  return { ...p, learned: { ...p.learned, [topicId]: today } };
}

/** The first topic after this one that isn't learned yet, going round. null when everything is learned. */
export function nextTopic(p: PracticeData, after?: string): string | null {
  const from = after ? TOPICS.findIndex((t) => t.id === after) + 1 : 0;
  const order = [...TOPICS.slice(from), ...TOPICS.slice(0, from)];
  return order.find((t) => !p.learned[t.id])?.id ?? null;
}

/** The answers in an order that differs per question and per round, but stays the same when the screen is opened again. */
export function optionsFor(q: Pick<PracticeQuestion, 'id' | 'answer' | 'right' | 'wrong'>, seed: string): string[] {
  if (q.answer) return ['Echt', 'Oplichting'];
  const all = [q.right!, ...(q.wrong ?? []).map((w) => w.text)];
  const hash = (t: string) => {
    let h = 2166136261;
    for (const c of `${seed}/${q.id}/${t}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h ^= h >>> 15;
    h = Math.imul(h, 2246822507);
    return (h ^ (h >>> 13)) >>> 0;
  };
  return all.map((t) => ({ t, h: hash(t) })).sort((a, b) => a.h - b.h).map((x) => x.t);
}

export function rightAnswer(q: PracticeQuestion): string {
  return q.answer ? (q.answer === 'scam' ? 'Oplichting' : 'Echt') : q.right!;
}

/** Topics about the questions that went wrong the first time, most missed first. */
export function topicsToReview(r: PracticeRound, max = 3): string[] {
  const n: Record<string, number> = {};
  for (const id of r.ids) if (r.first[id] === false) n[PRACTICE_BY_ID[id].topic] = (n[PRACTICE_BY_ID[id].topic] ?? 0) + 1;
  return Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, max).map(([id]) => id);
}
