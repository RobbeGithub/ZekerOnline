/** When the yearly check-up is due, and what is still open after it. The questions are in content/checkup.ts. */
import { CHECK_QUESTIONS } from './content/checkup';
import reminder from './content/reminder.json';
import type { AppState, CheckAnswer } from './storage';

export type CheckupStatus =
  /** Never done, and nothing to check yet or less than a year since the first mission. */
  | 'new'
  /** Some questions answered, not all. */
  | 'busy'
  /** A year has passed. */
  | 'due'
  /** Finished, but some missions are still on the list. */
  | 'todo'
  /** Finished, nothing left until next year. */
  | 'planned';

const pad = (n: number) => String(n).padStart(2, '0');

/** The first day of the same month, a year later: 2026-12-23 -> 2027-12-01. */
export function yearLater(iso: string): string {
  const [y, m] = iso.split('-').map(Number);
  return `${y + 1}-${pad(m)}-01`;
}

/** The date for the next check-up: a year after the last one, or after the first finished mission. */
export function nextCheckup(s: AppState, today: string): string {
  const first = Object.values(s.done).sort()[0];
  return yearLater(s.checkup.last || first || today);
}

export function answeredCount(s: AppState): number {
  return CHECK_QUESTIONS.filter((q) => s.checkup.answers[q.id]).length;
}

export function checkupStatus(s: AppState, today: string): CheckupStatus {
  const n = answeredCount(s);
  if (n > 0 && n < CHECK_QUESTIONS.length) return 'busy';
  const started = Boolean(s.checkup.last) || Object.keys(s.done).length > 0;
  if (started && today >= nextCheckup(s, today)) return 'due';
  if (s.checkup.todo.length > 0) return 'todo';
  return s.checkup.last ? 'planned' : 'new';
}

/** Save an answer. With the last one, the check-up is finished and the list is made. */
export function withAnswer(s: AppState, id: string, answer: CheckAnswer, today: string): AppState {
  const answers = { ...s.checkup.answers, [id]: answer };
  if (!CHECK_QUESTIONS.every((q) => answers[q.id])) return { ...s, checkup: { ...s.checkup, answers } };
  const todo = CHECK_QUESTIONS.filter((q) => answers[q.id] !== 'ja').map((q) => q.mission);
  return { ...s, checkup: { answers, last: today, todo } };
}

/** A finished (or not needed) mission goes off the list. */
export function withoutTodo(s: AppState, mission: string): AppState {
  if (!s.checkup.todo.includes(mission)) return s;
  const answers = { ...s.checkup.answers };
  for (const q of CHECK_QUESTIONS) if (q.mission === mission && answers[q.id]) answers[q.id] = 'ja';
  return { ...s, checkup: { ...s.checkup, answers, todo: s.checkup.todo.filter((m) => m !== mission) } };
}

const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];

/** 2027-12-01 -> 1 december 2027 */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Calendar file for this date (made by scripts/reminders.mjs). */
export function reminderFile(iso: string): string {
  return `./herinnering/${iso.slice(0, 7)}.ics`;
}

/** Opens Google Calendar with the event filled in. Google only gets the title, the text and the date. */
export function googleCalendarUrl(iso: string): string {
  const day = iso.replace(/-/g, '');
  const at = (t: string) => `${day}T${t.replace(':', '')}00`;
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: reminder.title,
    details: reminder.details,
    dates: `${at(reminder.start)}/${at(reminder.end)}`,
    ctz: reminder.timezone,
    recur: 'RRULE:FREQ=YEARLY',
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export const REMINDER_TITLE = reminder.title;
