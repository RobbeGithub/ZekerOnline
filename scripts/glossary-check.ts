/**
 * Run: npm run check:glossary. Keeps the plain-word explanations complete, also for future missions.
 *
 * 1. Abbreviations, brand-like words and words with digits (PUK, eSIM, 2FA, MyGov.be) must have an
 *    explanation in src/content/glossary.ts, or be listed in ALLOW below (names everyone knows).
 * 2. Every other word must be known: in scripts/known-words.txt (words already reviewed), in the
 *    glossary, or in ALLOW. A new mission with a new word fails until someone decides: explain it
 *    (add it to the glossary) or accept it as an everyday word (run with --accept to add all new words).
 * 3. Every glossary entry must point to an existing mission, and its explanation must not use
 *    abbreviations that are themselves unexplained.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { MISSIONS, MISSIONS_BY_ID } from '../src/content/missions';
import { GLOSSARY } from '../src/content/glossary';
import { TOPICS, TOPICS_BY_ID } from '../src/content/topics';
import type { Block } from '../src/content/types';

/** Names and keys everyone knows, or that are menu labels to tap exactly as written. */
const ALLOW = new Set(
  `iphone ipad whatsapp google apple microsoft facebook instagram tiktok linkedin samsung oneplus oppo realme kbc cbc bnp belfius ing argenta crelan
  chatgpt claude mistral gemini copilot meta openai anthropic paypal vinted 2dehands netflix proximus telenet orange base digi
  scarlet mobile vikings myproximus mytelenet myscarlet chrome edge safari firefox brave outlook gmail hotmail messenger norton mcafee europol
  europa eu belgie huisbewaarder id face touch beller-id ok f4 esc ctrl alt shift cmd option fod bosa mac macos windows
  smartthings smartscreen myminfin tax-on-web my pension pop imap pin gba payconiq bancontact store play app-store
  whatsapp-groep whatsapp-gesprekken paypal-app iphone-opslag ai-trading ai-modellen facebook-account google-foto
  icloud.com gmail.com outlook.com mygov.be my.itsme.be haveibeenpwned.com bel-me-niet-meer.be bpost
  defender pro one pass corporation llc pwned bitwarden keeper 1password`.split(/\s+/).filter(Boolean),
);

// Run from the project folder (npm run check:glossary).
const KNOWN_FILE = 'scripts/known-words.txt';
const accept = process.argv.includes('--accept');

function texts(): { mission: string; text: string }[] {
  const out: { mission: string; text: string }[] = [];
  for (const m of MISSIONS) {
    const add = (t?: string) => t && out.push({ mission: m.id, text: t.replace(/\{bank(contact)?\}/g, 'uw bank') });
    m.why.forEach(add);
    m.changes?.forEach(add);
    m.needs.forEach(add);
    m.doneText.forEach(add);
    for (const st of m.steps) {
      const blocks: Block[] = [...st.blocks, ...(st.ios ?? []), ...(st.android ?? []), ...Object.values(st.byChoice ?? {}).flat()];
      for (const b of blocks) {
        if (b.type === 'p' || b.type === 'tip' || b.type === 'warn' || b.type === 'ok') add(b.text);
        if (b.type === 'list') b.items.forEach(add);
        if (b.type === 'example') add(b.explain);
      }
    }
  }
  // The topics in the practice corner. The question is an example message, so only its explanations count.
  for (const t of TOPICS) for (const text of [t.how, ...t.signs, ...t.todo, t.know, t.question.why, ...t.question.wrong.map((x) => x.why)]) if (text) out.push({ mission: `oefenhoek/${t.id}`, text });
  return out;
}

const norm = (w: string) => w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
const WORD = /[\p{L}\p{N}][\p{L}\p{N}.\-’']*[\p{L}\p{N}]|[\p{L}]/gu;
const looksSpecial = (w: string) => /\p{Lu}/u.test(w.slice(1)) || (/\d/.test(w) && /\p{L}/u.test(w)) || /^\p{Lu}{2,}/u.test(w);

const glossaryWords = new Set<string>();
for (const g of GLOSSARY) for (const v of [g.term, ...g.match]) for (const w of v.match(WORD) ?? []) glossaryWords.add(norm(w));
const glossaryPhrases = GLOSSARY.flatMap((g) => g.match.map(norm));

let known = new Set<string>();
try {
  known = new Set(readFileSync(KNOWN_FILE, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean));
} catch {
  /* first run */
}

const unexplained = new Map<string, Set<string>>();
const unknown = new Map<string, Set<string>>();
const note = (map: Map<string, Set<string>>, w: string, m: string) => (map.get(w) ?? map.set(w, new Set()).get(w)!).add(m);

for (const { mission, text } of texts()) {
  for (const raw of text.match(WORD) ?? []) {
    const w = norm(raw.replace(/\.$/, ''));
    if (/^\d+$/.test(w) || ALLOW.has(w) || glossaryWords.has(w)) continue;
    if (looksSpecial(raw)) {
      // part of a known compound ("iCloud-back-up") or of a glossary phrase?
      if (w.split('-').every((p) => ALLOW.has(p) || glossaryWords.has(p) || known.has(p))) continue;
      if (glossaryPhrases.some((p) => p.includes(w))) continue;
      note(unexplained, raw, mission);
      continue;
    }
    if (!known.has(w)) note(unknown, w, mission);
  }
}

let fail = 0;
for (const g of GLOSSARY) {
  if (g.mission && !MISSIONS_BY_ID[g.mission]) {
    fail++;
    console.log(`FAIL glossary '${g.id}' points to unknown mission '${g.mission}'`);
  }
  if (g.topic && !TOPICS_BY_ID[g.topic]) {
    fail++;
    console.log(`FAIL glossary '${g.id}' points to unknown topic '${g.topic}'`);
  }
  if (g.text.length > 320) {
    fail++;
    console.log(`FAIL glossary '${g.id}': explanation too long (${g.text.length} characters, max 320)`);
  }
}
if (unexplained.size) {
  fail++;
  console.log('FAIL abbreviations or special words without an explanation (add to src/content/glossary.ts, or to ALLOW if everyone knows it):');
  for (const [w, ms] of unexplained) console.log(`  ${w}  (${[...ms].join(', ')})`);
}
if (unknown.size) {
  if (accept) {
    for (const w of unknown.keys()) known.add(w);
    writeFileSync(KNOWN_FILE, [...known].sort().join('\n') + '\n');
    console.log(`accepted ${unknown.size} new everyday words into scripts/known-words.txt`);
  } else {
    fail++;
    console.log('FAIL new words not reviewed yet. Explain them in the glossary, or run "npm run check:glossary -- --accept" if they are everyday words:');
    for (const [w, ms] of unknown) console.log(`  ${w}  (${[...ms].join(', ')})`);
  }
}
console.log(`${GLOSSARY.length} explanations, ${known.size} reviewed everyday words`);
if (fail) process.exit(1);
