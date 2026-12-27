/** Run: npm run check:backup. The code on the printed overview: round trips, typing mistakes, and codes that must keep working for years. */
import { cleanCode, codeLength, hasTicks, inGroups, makeCode, MISSION_ORDER, readCode, restore, TOPIC_ORDER, VERSIONS } from '../src/backup';
import { MISSIONS } from '../src/content/missions';
import { MOVED } from '../src/content/moved';
import { TOPICS } from '../src/content/topics';
import type { AppState } from '../src/storage';

let fail = 0;
let n = 0;
const check = (name: string, ok: boolean, extra = '') => {
  n++;
  if (!ok) {
    fail++;
    console.log(`FAIL ${name}${extra ? '  ' + extra : ''}`);
  }
};
const DAY = '2026-12-27';
const NO_CARD = { bankId: '', bankName: '', bankPhone: '', helperName: '', helperPhone: '' };
const empty = (): AppState => ({
  v: 1, platform: 'android', seenIntro: true, done: {}, progress: {}, choices: {}, notNeeded: {}, card: { ...NO_CARD }, readRate: 'normal', textSize: 'normal', homeIcon: '',
  checkup: { answers: {}, last: '', todo: [] }, practice: { done: '', rounds: 0, seen: {}, round: null, learned: {} },
});

// 1. The lists: everything in the app is in them, nothing twice, and the last version covers them whole.
for (const m of MISSIONS) check(`mission ${m.id} is in MISSION_ORDER (add it at the end, and a line in VERSIONS)`, MISSION_ORDER.includes(m.id));
for (const t of TOPICS) check(`topic ${t.id} is in TOPIC_ORDER (add it at the end, and a line in VERSIONS)`, TOPIC_ORDER.includes(t.id));
check('nothing twice', new Set(MISSION_ORDER).size === MISSION_ORDER.length && new Set(TOPIC_ORDER).size === TOPIC_ORDER.length);
const last = VERSIONS[VERSIONS.length - 1];
check('the last version covers both lists', last.missions === MISSION_ORDER.length && last.topics === TOPIC_ORDER.length);
for (const id of MISSION_ORDER) check(`${id} still exists, or moved to a topic`, MISSIONS.some((m) => m.id === id) || Boolean(MOVED[id]));

// 2. Codes that are on paper somewhere. Never change these lines: when one fails, old paper stops working.
// The first lists, written out on purpose: MISSION_ORDER itself may be the thing that got broken.
const FIRST_41 = 'wachtwoorden email-wachtwoord email-slot email-controle hoofdaccount gsm-nummer lekken updates schermslot toestel-kwijt apps-opruimen computer browser wifi slimme-toestellen toestel-weg bank-meldingen bank-limieten naamcheck betaalapps oplichting whatsapp sms-oproepen facebook sociale-media tweedehands delen ai-apps foto-cloud locatie itsme overheid eid oude-accounts gdpr zoek-uzelf noodkaart herstel back-up nalatenschap verzekering'.split(' ');
const FIRST_13 = 'links bijlage bank codes meekijken familie liefde beleggen tweedehands webwinkel geldezel chantage chatbot'.split(' ');
const OLD: [string, string, string[], string[], string[]][] = [
  // code, day, done, not needed, learned
  ['004XZA6V446BQ8HA002SZVG4', '2026-12-27', ['noodkaart', 'herstel', 'updates'], ['facebook'], ['links']],
  // everything done on 27 December 2026 (version 0.30)
  ['FT395TB4XBVNK3SP0GAQZVJC', '2026-12-27', FIRST_41, [], FIRST_13],
];
for (const [code, day, done, not, learned] of OLD) {
  const r = readCode(code);
  check(`old code ${code}`, r.ok && r.day === day && Object.keys(r.data.done).sort().join() === [...done].sort().join() && Object.keys(r.data.notNeeded).sort().join() === [...not].sort().join() && [...r.data.learned].sort().join() === [...learned].sort().join());
}

// 3. Round trips: nothing, everything, and many random houses.
let seed = 7;
const random = () => ((seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) >>> 8) / 2 ** 24;
const houses: AppState[] = [empty()];
const full = empty();
MISSIONS.forEach((m) => (full.done[m.id] = '2026-12-20'));
TOPICS.forEach((t) => (full.practice.learned[t.id] = '2026-12-20'));
full.practice.done = '2026-12-21';
full.checkup.last = '2026-12-22';
houses.push(full);
const none = empty();
MISSIONS.forEach((m) => (none.notNeeded[m.id] = '2026-12-20'));
houses.push(none);
for (let i = 0; i < 400; i++) {
  const s = empty();
  for (const m of MISSIONS) {
    const x = random();
    if (x < 0.4) s.done[m.id] = '2026-12-01';
    else if (x < 0.6) s.notNeeded[m.id] = '2026-12-01';
  }
  for (const t of TOPICS) if (random() < 0.5) s.practice.learned[t.id] = '2026-12-01';
  if (random() < 0.3) s.practice.done = '2026-12-02';
  if (random() < 0.5) s.checkup.last = `2026-${String(1 + Math.floor(random() * 12)).padStart(2, '0')}-1${Math.floor(random() * 10)}`;
  houses.push(s);
}
for (const s of houses) {
  const code = makeCode(s, DAY);
  const r = readCode(code);
  const same = (a: object, b: object) => Object.keys(a).sort().join() === Object.keys(b).sort().join();
  check('always the same length', code.length === codeLength(), code);
  check('round trip', r.ok && r.day === DAY && same(r.data.done, s.done) && same(r.data.notNeeded, s.notNeeded) && r.data.learned.length === Object.keys(s.practice.learned).length && Boolean(r.data.practice) === Boolean(s.practice.done) && (r.data.checkup?.last ?? '') === s.checkup.last, code);
  check('with spaces, small letters, and O and I for 0 and 1', readCode(inGroups(code).toLowerCase().replace(/0/g, 'o').replace(/1/g, 'i')).ok, code);
}
check('the link of the QR code can be pasted too', readCode(`https://dehuisbewaarder.be/#/terug/${makeCode(full, DAY)}`).ok);
check('24 letters and digits', codeLength() === 24, String(codeLength()));
check('nothing to keep in an empty house', !hasTicks(empty()) && hasTicks(full));
const later = readCode(makeCode({ ...full, checkup: { ...full.checkup, last: '2020-01-01' } }, '2040-06-15'));
check('still works in 2040', later.ok && later.day === '2040-06-15' && Object.keys(later.data.done).length === MISSIONS.length);

// 4. Typing mistakes: one wrong letter, two letters swapped, one too few or too many. Never the wrong ticks without a word.
const LETTERS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
let slipped = 0;
let tries = 0;
for (const s of houses.slice(0, 40)) {
  const code = makeCode(s, DAY);
  for (let i = 0; i < code.length; i++) {
    for (const c of LETTERS) if (c !== code[i]) { tries++; if (readCode(code.slice(0, i) + c + code.slice(i + 1)).ok) slipped++; }
    if (i && code[i] !== code[i - 1]) { tries++; if (readCode(code.slice(0, i - 1) + code[i] + code[i - 1] + code.slice(i + 1)).ok) slipped++; }
  }
  const short = readCode(code.slice(1));
  const long = readCode(code + 'A');
  check('one too few, one too many', !short.ok && short.reason === 'short' && short.got === 23 && !long.ok && long.reason === 'long');
}
check('a typing mistake is noticed', slipped / tries < 1 / 2000, `${slipped} of ${tries}`);
for (const bad of ['', '   ', 'hallo', '123456', '<script>alert(1)</script>', 'U'.repeat(24), 'Z'.repeat(24), 'x'.repeat(5000)]) check(`refused: ${bad.slice(0, 20)}`, !readCode(bad).ok);
check('nothing typed is something else than a mistake', (readCode(' - ') as { reason?: string }).reason === 'empty');
check('cleaned', cleanCode(' ab-cd o i l ') === 'ABCD011');

// 5. Putting it back.
const code = readCode(makeCode({ ...full, card: { ...NO_CARD, bankId: 'kbc', helperName: 'Jan Peeters', helperPhone: '0470 12 34 56' } }, DAY));
if (code.ok) {
  check('no card in the code', code.data.card === null && !JSON.stringify(code).includes('Peeters'));
  const fresh = restore(empty(), code.data);
  check('without a card here, the emergency card is the next task', !fresh.done.noodkaart && Object.keys(fresh.done).length === MISSIONS.length - 1);
  const withCard = restore({ ...empty(), card: { ...NO_CARD, bankId: 'ing' } }, code.data);
  check('with a card here, it stays, and the task is done', withCard.card.bankId === 'ing' && Boolean(withCard.done.noodkaart));
  const busy = restore({ ...empty(), textSize: 'larger', done: { wifi: '2026-11-01' }, notNeeded: { itsme: '2026-11-02' }, homeIcon: 'done' }, code.data);
  check('what someone did here wins', busy.done.wifi === '2026-11-01' && busy.notNeeded.itsme === '2026-11-02' && !busy.done.itsme && busy.textSize === 'larger' && busy.homeIcon === 'done' && busy.platform === 'android');
  check('topics, test and check-up come back', Object.keys(fresh.practice.learned).length === TOPICS.length && fresh.practice.done === DAY && fresh.checkup.last === '2026-12-22');
} else check('code of a full house', false);

console.log(`${n - fail}/${n} passed`);
if (fail) process.exit(1);
