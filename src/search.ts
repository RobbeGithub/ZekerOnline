/**
 * On-device search. Nothing typed here leaves the phone and nothing is stored:
 * the index is built from the app's own content when the search screen opens.
 *
 * Matching is forgiving on purpose: accents and capitals don't matter, plurals are
 * folded, a word may be the start of a longer word ("wacht" finds "wachtwoord"),
 * part of a compound ("boekje" finds "wachtwoordboekje"), or have a small typo
 * ("wachtwoort", "whatsap").
 */
import { MISSIONS } from './content/missions';
import { ROOMS } from './content/rooms';
import { SITUATIONS } from './content/emergency';
import { NUMBERS } from './content/numbers';
import { MISSION_KEYWORDS, NUMBER_KEYWORDS, SCREENS, SITUATION_KEYWORDS, URGENT_WORDS } from './content/keywords';
import { GLOSSARY } from './content/glossary';
import { SENDERS } from './content/senders';
import { TOPICS } from './content/topics';

const STOP = new Set(
  'de het een en of ik mijn me mij m u uw is zijn ben was van in op aan met voor naar te dat die dit wat hoe er om niet geen kan kun wil moet ook nog al bij als je jij mn we wij ons hij zij ze wordt werd heb heeft hebben gaat doe doen wie waar waarom zo maar dan door over uit tot nu iets iemand graag'.split(' '),
);

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`\u00ad]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Very small Dutch stemmer: folds the most common plural endings. */
export function stem(word: string): string {
  if (word.length > 5 && word.endsWith('en')) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

export function tokens(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}

/** Damerau-Levenshtein distance with a cap (we only care about 0, 1 or 2). */
function distance(a: string, b: string, cap: number): number {
  if (Math.abs(a.length - b.length) > cap) return cap + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > cap) return cap + 1;
  }
  return d[a.length][b.length];
}

/** How well one query word matches one indexed word: 0 (no match) to 1 (exact). */
export function wordMatch(q: string, w: string): number {
  if (q === w) return 1;
  if (q.length >= 3 && w.startsWith(q)) return 0.85;
  if (q.length >= 4 && w.includes(q)) return 0.75;
  if (w.length >= 4 && w.length >= q.length * 0.4 && q.length > w.length && q.includes(w)) return 0.7;
  if (/^\d+$/.test(q) || /^\d+$/.test(w)) return 0; // numbers must match exactly
  const cap = q.length >= 7 ? 2 : q.length >= 4 ? 1 : 0;
  if (cap > 0 && distance(q, w, cap) <= cap) return 0.6;
  return 0;
}

export type ResultKind = 'situation' | 'mission' | 'topic' | 'number' | 'screen' | 'word';

export interface SearchDoc {
  kind: ResultKind;
  id: string;
  label: string;
  href: string;
  /** Extra line under the label: room and minutes, or the phone number. */
  detail?: string;
  tel?: string;
  /** word -> best field weight */
  words: Map<string, number>;
  /** normalized keyword phrases, for a bonus when the whole query is one of them */
  phrases: string[];
}

function addWords(words: Map<string, number>, text: string, weight: number) {
  for (const t of tokens(text)) words.set(t, Math.max(words.get(t) ?? 0, weight));
}

let cache: SearchDoc[] | null = null;

export function buildIndex(): SearchDoc[] {
  if (cache) return cache;
  const docs: SearchDoc[] = [];

  for (const m of MISSIONS) {
    const words = new Map<string, number>();
    const room = ROOMS.find((r) => r.id === m.room);
    const kw = MISSION_KEYWORDS[m.id] ?? [];
    addWords(words, m.title, 5);
    kw.forEach((k) => addWords(words, k, 4));
    if (room) addWords(words, `${room.name.replace('\u00ad', '')} ${room.about}`, 2);
    m.steps.forEach((st) => addWords(words, st.title, 2));
    m.choose?.options.forEach((o) => addWords(words, o.label, 3));
    addWords(words, m.doneTitle, 1);
    m.why.forEach((w) => addWords(words, w, 1));
    docs.push({
      kind: 'mission',
      id: m.id,
      label: m.title,
      href: `#/missie/${m.id}`,
      detail: room ? `${room.name.replace('\u00ad', '')} · ongeveer ${m.minutes} minuten` : undefined,
      words,
      phrases: kw.map(normalize),
    });
  }

  for (const t of TOPICS) {
    const words = new Map<string, number>();
    addWords(words, t.title, 5);
    t.keywords.forEach((k) => addWords(words, k, 4));
    addWords(words, t.how, 1);
    docs.push({ kind: 'topic', id: t.id, label: t.title, detail: 'Oefenhoek · ongeveer 1 minuut', href: `#/oefenen/leren/${t.id}`, words, phrases: t.keywords.map(normalize) });
  }

  for (const s of SITUATIONS) {
    const words = new Map<string, number>();
    const kw = SITUATION_KEYWORDS[s.id] ?? [];
    addWords(words, s.label, 5);
    kw.forEach((k) => addWords(words, k, 4));
    docs.push({ kind: 'situation', id: s.id, label: s.label, href: `#/hulp/${s.id}`, words, phrases: kw.map(normalize) });
  }

  for (const [id, n] of Object.entries(NUMBERS)) {
    const words = new Map<string, number>();
    const kw = NUMBER_KEYWORDS[id] ?? [];
    addWords(words, n.label, 5);
    addWords(words, n.value, 5);
    kw.forEach((k) => addWords(words, k, 4));
    const tel = 'tel' in n ? n.tel : undefined;
    const href = tel ? `tel:${tel}` : 'mail' in n ? `mailto:${n.mail}` : '#/noodkaart';
    docs.push({ kind: 'number', id, label: n.label, detail: n.value, tel, href, words, phrases: kw.map(normalize) });
  }

  for (const sc of SCREENS) {
    const words = new Map<string, number>();
    addWords(words, sc.label, 5);
    sc.keywords.forEach((k) => addWords(words, k, 4));
    docs.push({ kind: 'screen', id: sc.href, label: sc.label, href: sc.href, words, phrases: sc.keywords.map(normalize) });
  }

  // "belfius", "sms van bpost", "kbc belt": straight to that sender in "Is dit oplichting?".
  for (const s of SENDERS) {
    const words = new Map<string, number>();
    addWords(words, s.name, 5);
    s.words.forEach((w) => addWords(words, w, 4));
    // Low weight: only helps when the sender is named too.
    addWords(words, 'bericht sms mail link belt belde gebeld telefoon oproep vals echt adres', 1);
    docs.push({ kind: 'screen', id: `sender:${s.id}`, label: `Bericht of telefoontje van ${s.name}: kijk het na`, href: `#/oplichting/bericht/${s.id}`, words, phrases: s.words.map(normalize) });
  }

  for (const g of GLOSSARY) {
    const words = new Map<string, number>();
    addWords(words, g.term, 5);
    g.match.forEach((m) => addWords(words, m, 5));
    addWords(words, g.text, 1);
    // No lookbehind in regexes: older iPhones (iOS 15) can't parse it, and the whole app would fail to load.
    const first = (g.text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? g.text).trim();
    docs.push({ kind: 'word', id: g.id, label: g.term, detail: first, href: `#/woorden/${g.id}`, words, phrases: g.match.map(normalize) });
  }

  cache = docs;
  return docs;
}

export interface Hit {
  doc: SearchDoc;
  score: number;
  matched: number;
}

export interface SearchResult {
  query: string;
  urgent: boolean;
  /** "wat is …", "wat betekent …": the person asks what a word means. */
  asksMeaning: boolean;
  situations: Hit[];
  words: Hit[];
  missions: Hit[];
  topics: Hit[];
  numbers: Hit[];
  screens: Hit[];
  total: number;
}

const LIMITS: Record<ResultKind, number> = { situation: 3, mission: 8, topic: 2, number: 3, screen: 2, word: 3 };

export function search(query: string): SearchResult {
  const q = tokens(query);
  const raw = normalize(query).split(' ');
  const urgent = raw.some((w) => URGENT_WORDS.includes(w));
  const asksMeaning = /^(wat is|wat zijn|wat betekent|wat wil zeggen|betekenis)\b/.test(normalize(query));
  const empty: SearchResult = { query, urgent, asksMeaning, situations: [], words: [], missions: [], topics: [], numbers: [], screens: [], total: 0 };
  if (q.length === 0) return empty;

  const whole = normalize(query);
  const need = q.length <= 2 ? 1 : Math.ceil(q.length / 2);
  const hits: Hit[] = [];

  for (const doc of buildIndex()) {
    let score = 0;
    let matched = 0;
    for (const qt of q) {
      let best = 0;
      for (const [w, weight] of doc.words) {
        const m = wordMatch(qt, w);
        if (m > 0) best = Math.max(best, m * weight);
        if (best >= 5) break;
      }
      // A weak hit (a typo-match in the long explanation text) adds to the score
      // but doesn't count as "this word was found".
      if (best >= 1) matched++;
      score += best;
    }
    if (matched < need || matched === 0) continue;
    if (doc.phrases.some((p) => p === whole || (whole.length >= 5 && p.includes(whole)))) score += 3;
    hits.push({ doc, score, matched });
  }

  hits.sort((a, b) => b.matched - a.matched || b.score - a.score);
  const pick = (kind: ResultKind) => {
    const list = hits.filter((h) => h.doc.kind === kind);
    if (list.length === 0) return [];
    // Drop weak tail results: keep those close to the best one of their kind.
    const top = list[0];
    return list.filter((h) => h.matched === top.matched && h.score >= top.score * 0.45).slice(0, LIMITS[kind]);
  };

  const result: SearchResult = {
    query,
    urgent,
    asksMeaning,
    words: pick('word'),
    // Emergency situations are shown when the query sounds urgent, or when they match every word.
    situations: pick('situation').filter((h) => urgent || h.matched === q.length),
    missions: pick('mission'),
    topics: pick('topic'),
    numbers: pick('number'),
    screens: pick('screen'),
    total: 0,
  };
  result.total = result.situations.length + result.words.length + result.missions.length + result.topics.length + result.numbers.length + result.screens.length;
  return result;
}
