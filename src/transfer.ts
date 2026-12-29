/**
 * Copy progress and the emergency card to another device with a QR code. No server:
 * the data travels inside the link in the QR code, after the "#", which browsers never send to a server.
 *
 * Safety: someone could send a fake transfer link (for example with a false bank number on the card).
 * So a link only works for 30 minutes, the receiving device always shows what will change before anything
 * is saved, the numbers of banks and providers always come from our own lists (only their id travels), and every
 * field is checked and limited.
 */
import { MISSIONS_BY_ID } from './content/missions';
import { MOVED } from './content/moved';
import { TOPICS, TOPICS_BY_ID } from './content/topics';
import { BANKS, OTHER_BANK } from './content/banks';
import { OTHER_PROVIDER, PROVIDERS } from './content/providers';
import type { AppState, CardData, Skipped } from './storage';
import { CHECK_QUESTIONS } from './content/checkup';

export const TRANSFER_MINUTES = 30;

export interface TransferData {
  /** minutes since 1970, when the code was made */
  t: number;
  done: Record<string, string>;
  notNeeded: Record<string, string>;
  progress: Record<string, number>;
  skipped: Record<string, Skipped>;
  choices: Record<string, string>;
  card: CardData | null;
  /** the last yearly check-up, and the missions still on its list */
  checkup: { last: string; todo: string[] } | null;
  /** date the practice test was finished, or ''. A round that isn't finished stays on the old device. */
  practice: string;
  /** topics learned in the practice corner */
  learned: string[];
  /** open this mission at this step after the transfer */
  go?: { id: string; step: number };
}

interface Packed {
  v: 1;
  t: number;
  d?: Record<string, string>;
  n?: Record<string, string>;
  p?: Record<string, number>;
  /** skipped steps: 1 when only those are left, then their places in the mission */
  s?: Record<string, number[]>;
  c?: Record<string, string>;
  k?: { b?: string; bn?: string; bp?: string; hn?: string; hp?: string; pi?: string; pn?: string; pp?: string };
  g?: [string, number];
  u?: { l: string; t?: string[] };
  o?: string;
  /** learned topics; without dates, to keep the QR code small */
  l?: string[];
}

function nonEmpty<T extends object>(o: T): T | undefined {
  return Object.keys(o).length ? o : undefined;
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes as Uint8Array<ArrayBuffer>]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

/** Returns the part after "#/ontvang/". "z" = compressed, "j" = plain (older browsers). */
export async function pack(s: AppState, go?: { id: string; step: number }, now = Date.now()): Promise<string> {
  const card = s.card;
  const k: Packed['k'] = {};
  if (card.bankId) k.b = card.bankId;
  if (card.bankId === OTHER_BANK) {
    if (card.bankName) k.bn = card.bankName;
    if (card.bankPhone) k.bp = card.bankPhone;
  }
  if (card.helperName) k.hn = card.helperName;
  if (card.helperPhone) k.hp = card.helperPhone;
  if (card.providerId) k.pi = card.providerId;
  if (card.providerId === OTHER_PROVIDER) {
    if (card.providerName) k.pn = card.providerName;
    if (card.providerPhone) k.pp = card.providerPhone;
  }
  const skipped = Object.entries(s.skipped).flatMap(([id, x]): [string, number[]][] => {
    const at = x.steps.map((t) => MISSIONS_BY_ID[id]?.steps.findIndex((st) => st.title === t) ?? -1).filter((i) => i >= 0);
    return at.length ? [[id, [x.end ? 1 : 0, ...at]]] : [];
  });
  const packed: Packed = {
    v: 1,
    t: Math.floor(now / 60000),
    d: nonEmpty(s.done),
    n: nonEmpty(s.notNeeded),
    p: nonEmpty(s.progress),
    s: nonEmpty(Object.fromEntries(skipped)),
    c: nonEmpty(s.choices),
    k: nonEmpty(k),
    g: go ? [go.id, go.step] : undefined,
    u: s.checkup.last ? { l: s.checkup.last, t: s.checkup.todo.length ? s.checkup.todo : undefined } : undefined,
    o: s.practice.done || undefined,
    l: TOPICS.some((x) => s.practice.learned[x.id]) ? TOPICS.filter((x) => s.practice.learned[x.id]).map((x) => x.id) : undefined,
  };
  const json = new TextEncoder().encode(JSON.stringify(packed));
  if (typeof CompressionStream !== 'undefined') {
    try {
      return 'z' + toBase64Url(await pipe(json, new CompressionStream('deflate-raw')));
    } catch {
      /* fall through */
    }
  }
  return 'j' + toBase64Url(json);
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const PHONE = /^[+0-9 ()./-]{3,25}$/;
const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, max) : '';

function dates(o: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (o && typeof o === 'object')
    for (const [id, d] of Object.entries(o)) if (MISSIONS_BY_ID[id] && typeof d === 'string' && DATE.test(d)) out[id] = d;
  return out;
}

export type UnpackResult = { ok: true; data: TransferData } | { ok: false; reason: 'broken' | 'expired' };

export async function unpack(payload: string, now = Date.now()): Promise<UnpackResult> {
  try {
    if (payload.length > 4000) return { ok: false, reason: 'broken' };
    const kind = payload[0];
    let bytes = fromBase64Url(payload.slice(1));
    if (kind === 'z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
    else if (kind !== 'j') return { ok: false, reason: 'broken' };
    const p = JSON.parse(new TextDecoder().decode(bytes)) as Packed;
    if (!p || p.v !== 1 || typeof p.t !== 'number') return { ok: false, reason: 'broken' };
    const ageMin = Math.floor(now / 60000) - p.t;
    if (ageMin > TRANSFER_MINUTES || ageMin < -5) return { ok: false, reason: 'expired' };

    const progress: Record<string, number> = {};
    if (p.p && typeof p.p === 'object')
      for (const [id, n] of Object.entries(p.p))
        if (MISSIONS_BY_ID[id] && Number.isInteger(n) && n >= 0 && n < MISSIONS_BY_ID[id].steps.length) progress[id] = n;

    const skipped: Record<string, Skipped> = {};
    if (p.s && typeof p.s === 'object')
      for (const [id, list] of Object.entries(p.s)) {
        const all = Object.prototype.hasOwnProperty.call(MISSIONS_BY_ID, id) ? MISSIONS_BY_ID[id].steps : [];
        const steps = Array.isArray(list) ? list.slice(1).flatMap((i) => (Number.isInteger(i) && all[i] ? [all[i].title] : [])) : [];
        if (steps.length) skipped[id] = { steps: [...new Set(steps)], end: list[0] === 1 };
      }

    const choices: Record<string, string> = {};
    if (p.c && typeof p.c === 'object')
      for (const [id, c] of Object.entries(p.c)) {
        const m = MISSIONS_BY_ID[id];
        if (m?.choose?.options.some((o) => o.id === c)) choices[id] = c as string;
      }

    let card: CardData | null = null;
    if (p.k && typeof p.k === 'object') {
      const b = clean(p.k.b, 30);
      const bankId = b === OTHER_BANK || BANKS.some((x) => x.id === b) ? b : '';
      const bankPhone = clean(p.k.bp, 25);
      const helperPhone = clean(p.k.hp, 25);
      const pi = clean(p.k.pi, 30);
      const providerId = pi === OTHER_PROVIDER || PROVIDERS.some((x) => x.id === pi) ? pi : '';
      const providerPhone = clean(p.k.pp, 25);
      card = {
        bankId,
        bankName: bankId === OTHER_BANK ? clean(p.k.bn, 60) : '',
        bankPhone: bankId === OTHER_BANK && PHONE.test(bankPhone) ? bankPhone : '',
        helperName: clean(p.k.hn, 60),
        helperPhone: PHONE.test(helperPhone) ? helperPhone : '',
        providerId,
        providerName: providerId === OTHER_PROVIDER ? clean(p.k.pn, 60) : '',
        providerPhone: providerId === OTHER_PROVIDER && PHONE.test(providerPhone) ? providerPhone : '',
      };
      if (!card.bankId && !card.helperName && !card.helperPhone && !card.providerId) card = null;
    }

    let go: TransferData['go'];
    if (Array.isArray(p.g) && MISSIONS_BY_ID[p.g[0]] && Number.isInteger(p.g[1]) && p.g[1] >= 0 && p.g[1] < MISSIONS_BY_ID[p.g[0]].steps.length)
      go = { id: p.g[0], step: p.g[1] };

    let checkup: TransferData['checkup'] = null;
    if (p.u && typeof p.u === 'object' && typeof p.u.l === 'string' && DATE.test(p.u.l)) {
      const list = Array.isArray(p.u.t) ? p.u.t : [];
      checkup = { last: p.u.l, todo: [...new Set(CHECK_QUESTIONS.map((q) => q.mission))].filter((m) => list.includes(m)) };
    }

    // A device with an older version still sends the missions that became topics.
    const fromMissions = p.d && typeof p.d === 'object' ? Object.keys(MOVED).filter((id) => typeof p.d![id] === 'string').map((id) => MOVED[id]) : [];
    const sent = [...(Array.isArray(p.l) ? p.l : []), ...fromMissions];
    const learned = TOPICS.map((x) => x.id).filter((id) => sent.includes(id));

    return { ok: true, data: { t: p.t, done: dates(p.d), notNeeded: dates(p.n), progress, skipped, choices, card, checkup, practice: typeof p.o === 'string' && DATE.test(p.o) ? p.o : '', learned, go } };
  } catch {
    return { ok: false, reason: 'broken' };
  }
}

/** The receiving device keeps its own phone type; everything else is merged in. */
export function merge(s: AppState, d: TransferData): AppState {
  const day = new Date(d.t * 60000).toISOString().slice(0, 10);
  const learned = { ...s.practice.learned };
  for (const id of d.learned) if (TOPICS_BY_ID[id]) learned[id] ??= day;
  const done = { ...s.done };
  for (const [id, date] of Object.entries(d.done)) if (!done[id] || date < done[id]) done[id] = date;
  const notNeeded = { ...s.notNeeded, ...d.notNeeded };
  const progress: Record<string, number> = {};
  for (const id of new Set([...Object.keys(s.progress), ...Object.keys(d.progress)])) {
    if (done[id]) continue;
    progress[id] = Math.max(s.progress[id] ?? 0, d.progress[id] ?? 0);
  }
  const skipped: Record<string, Skipped> = {};
  for (const [id, x] of [...Object.entries(d.skipped), ...Object.entries(s.skipped)]) if (!done[id] && !notNeeded[id]) skipped[id] = x;
  if (d.go) {
    progress[d.go.id] = d.go.step;
    delete done[d.go.id];
  }
  return {
    ...s,
    done,
    notNeeded,
    progress,
    skipped,
    choices: { ...s.choices, ...d.choices },
    card: d.card ?? s.card,
    // The most recent check-up wins.
    checkup: d.checkup && d.checkup.last > s.checkup.last ? { answers: {}, ...d.checkup } : s.checkup,
    practice: { ...s.practice, done: s.practice.done || d.practice, learned },
    seenIntro: true,
  };
}
