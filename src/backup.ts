/**
 * The code on the printed overview: 24 letters and digits that bring the ticks back when the browser lost them
 * (deleted cookies, Safari after a week without a visit, a lost phone), or that take them from Safari to the icon on an
 * iPhone. No server: the code itself holds the ticks.
 *
 * What is in it: which missions are done or not needed, the topics learned, the tick of the test, the last check-up, and
 * the day it was made. Never the emergency card, no names, no numbers. That's why it may work forever, while the QR code of
 * transfer.ts stops after 30 minutes: a false code could only change ticks. What is lost: the date of each tick (they all
 * get the day of the code), the step someone was on, and choices such as the email provider.
 *
 * Codes on paper must keep working for years, so:
 * - MISSION_ORDER and TOPIC_ORDER: only ever add at the end. Never change the order, never take one out (a mission that
 *   became a topic is translated with MOVED, one that disappeared is skipped).
 * - Something added? Add a line to VERSIONS with the new lengths. `npm run check:backup` guards both.
 */
import { MISSIONS_BY_ID } from './content/missions';
import { MOVED } from './content/moved';
import { TOPICS_BY_ID } from './content/topics';
import { isSettled, type AppState } from './storage';
import { merge, type TransferData } from './transfer';

export const MISSION_ORDER = [
  'wachtwoorden', 'email-wachtwoord', 'email-slot', 'email-controle', 'hoofdaccount', 'gsm-nummer', 'lekken',
  'updates', 'schermslot', 'toestel-kwijt', 'apps-opruimen', 'computer', 'browser', 'wifi', 'slimme-toestellen', 'toestel-weg',
  'bank-meldingen', 'bank-limieten', 'naamcheck', 'betaalapps',
  'oplichting', 'whatsapp', 'sms-oproepen',
  'facebook', 'sociale-media', 'tweedehands', 'delen',
  'ai-apps', 'foto-cloud', 'locatie',
  'itsme', 'overheid', 'eid',
  'oude-accounts', 'gdpr', 'zoek-uzelf',
  'noodkaart', 'herstel', 'back-up', 'nalatenschap', 'verzekering',
];
export const TOPIC_ORDER = ['links', 'bijlage', 'bank', 'codes', 'meekijken', 'familie', 'liefde', 'beleggen', 'tweedehands', 'webwinkel', 'geldezel', 'chantage', 'chatbot'];

/** How many of each list a code holds. The place in this list is the version inside the code. */
export const VERSIONS = [{ missions: 41, topics: 13 }];

/** Crockford's alphabet: no I, L, O or U. Someone who reads a 1 as an I, or a 0 as an O, still gets it right. */
const LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const DAY_ZERO = Date.UTC(2026, 0, 1);
const DAYS = 8192; // until 2048
const CHECK_DAYS = 1024; // days since the last check-up, plus one; 0 = never
const MAX_VERSIONS = 32;
const SUM = 8191;

const dayNumber = (iso: string) => Math.round((Date.parse(`${iso}T00:00:00Z`) - DAY_ZERO) / 86400000);
const isoDay = (n: number) => new Date(DAY_ZERO + n * 86400000).toISOString().slice(0, 10);
const limit = (n: number, max: number) => Math.min(Math.max(n, 0), max);

/** A check number, so that one wrong letter gives a message instead of the wrong ticks. */
function sum(x: bigint): bigint {
  let h = 0x811c9dc5;
  for (const c of x.toString(32)) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0;
  return BigInt(h % SUM);
}

/** How long a code of this version always is: whole groups of four. */
export function codeLength(version = VERSIONS.length - 1): number {
  const { missions, topics } = VERSIONS[version];
  const most = 3n ** BigInt(missions) * 2n ** BigInt(topics + 1) * BigInt(CHECK_DAYS) * BigInt(DAYS) * BigInt(MAX_VERSIONS) * BigInt(SUM);
  return Math.ceil((most - 1n).toString(32).length / 4) * 4;
}

/** Anything worth a code? */
export function hasTicks(s: AppState): boolean {
  return MISSION_ORDER.some((id) => isSettled(s, id)) || Object.keys(s.practice.learned).length > 0 || Boolean(s.practice.done || s.checkup.last);
}

export function makeCode(s: AppState, day: string): string {
  const version = VERSIONS.length - 1;
  const { missions, topics } = VERSIONS[version];
  let x = 0n;
  const put = (value: number, size: number) => (x = x * BigInt(size) + BigInt(value));
  for (const id of MISSION_ORDER.slice(0, missions)) put(s.done[id] ? 1 : s.notNeeded[id] ? 2 : 0, 3);
  for (const id of TOPIC_ORDER.slice(0, topics)) put(s.practice.learned[id] ? 1 : 0, 2);
  put(s.practice.done ? 1 : 0, 2);
  const today = dayNumber(day);
  put(s.checkup.last ? limit(today - dayNumber(s.checkup.last), CHECK_DAYS - 2) + 1 : 0, CHECK_DAYS);
  put(limit(today, DAYS - 1), DAYS);
  put(version, MAX_VERSIONS);
  x = x * BigInt(SUM) + sum(x);
  let out = '';
  for (let n = x; n > 0n; n /= 32n) out = LETTERS[Number(n % 32n)] + out;
  return out.padStart(codeLength(version), '0');
}

/** ABCD EFGH …: what people read and copy. */
export function inGroups(code: string): string {
  return code.replace(/(.{4})(?=.)/g, '$1 ');
}

/** What someone typed or pasted, without spaces and dashes; also when it's the whole link of the QR code. */
export function cleanCode(typed: string): string {
  const code = typed.includes('/terug/') ? typed.slice(typed.lastIndexOf('/terug/') + 7) : typed;
  return code.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
}

export type ReadResult = { ok: true; data: TransferData; day: string } | { ok: false; reason: 'empty' | 'short' | 'long' | 'wrong'; got: number };

export function readCode(typed: string): ReadResult {
  const code = cleanCode(typed);
  const no = (reason: 'empty' | 'short' | 'long' | 'wrong'): ReadResult => ({ ok: false, reason, got: code.length });
  if (!code) return no('empty');
  const lengths = VERSIONS.map((_, v) => codeLength(v));
  if (code.length < Math.min(...lengths)) return no('short');
  if (code.length > Math.max(...lengths)) return no('long');
  let x = 0n;
  for (const c of code) {
    const n = LETTERS.indexOf(c);
    if (n < 0) return no('wrong');
    x = x * 32n + BigInt(n);
  }
  const check = x % BigInt(SUM);
  x /= BigInt(SUM);
  if (sum(x) !== check) return no('wrong');
  const take = (size: number) => {
    const n = Number(x % BigInt(size));
    x /= BigInt(size);
    return n;
  };
  const version = take(MAX_VERSIONS);
  if (!VERSIONS[version] || code.length !== lengths[version]) return no('wrong');
  const { missions, topics } = VERSIONS[version];
  const made = take(DAYS);
  const checked = take(CHECK_DAYS);
  const tested = take(2);
  const day = isoDay(made);
  const learned: string[] = [];
  const done: Record<string, string> = {};
  const notNeeded: Record<string, string> = {};
  for (const id of TOPIC_ORDER.slice(0, topics).reverse()) if (take(2) && TOPICS_BY_ID[id]) learned.unshift(id);
  for (const id of MISSION_ORDER.slice(0, missions).reverse()) {
    const state = take(3);
    if (state === 1 && MISSIONS_BY_ID[id]) done[id] = day;
    else if (state === 1 && MOVED[id] && !learned.includes(MOVED[id])) learned.push(MOVED[id]);
    else if (state === 2 && MISSIONS_BY_ID[id]) notNeeded[id] = day;
  }
  if (x !== 0n) return no('wrong');
  return {
    ok: true,
    day,
    data: {
      t: (DAY_ZERO + made * 86400000) / 60000 + 720,
      done,
      notNeeded,
      progress: {},
      choices: {},
      card: null,
      checkup: checked ? { last: isoDay(made - checked + 1), todo: [] } : null,
      practice: tested ? day : '',
      learned,
    },
  };
}

export const hasCard = (s: AppState) => Boolean(s.card.bankId || s.card.helperName || s.card.helperPhone);

/** Puts the ticks back. What someone did on this device in the meantime wins. */
export function restore(s: AppState, d: TransferData): AppState {
  const done = { ...d.done };
  // The card isn't in the code. So when there's none here, making it again is the first thing to do.
  if (!hasCard(s) && !s.done.noodkaart) delete done.noodkaart;
  const notNeeded = Object.fromEntries(Object.entries(d.notNeeded).filter(([id]) => !isSettled(s, id)));
  for (const id of Object.keys(s.notNeeded)) delete done[id];
  return merge(s, { ...d, done, notNeeded });
}
