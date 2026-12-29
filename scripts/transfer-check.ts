/** Run: npm run check:transfer. Round trip, expiry, and hostile links. */
import { pack, unpack, merge } from '../src/transfer';
import { MISSIONS, MISSIONS_BY_ID } from '../src/content/missions';
import { TOPICS } from '../src/content/topics';
import type { AppState } from '../src/storage';

let fail = 0;
const check = (name: string, ok: boolean, extra = '') => {
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${extra ? '  ' + extra : ''}`);
};
const b64 = (o: unknown) => 'j' + Buffer.from(JSON.stringify(o)).toString('base64url');

const full: AppState = {
  v: 1, platform: 'android', seenIntro: true,
  done: Object.fromEntries(MISSIONS.map((m) => [m.id, '2026-12-20'])),
  progress: {}, skipped: {}, choices: { 'email-wachtwoord': 'outlook', itsme: 'beide', computer: 'windows' }, notNeeded: {},
  card: { bankId: 'kbc', bankName: '', bankPhone: '', helperName: 'Jan Peeters', helperPhone: '0470 12 34 56', providerId: 'proximus', providerName: '', providerPhone: '' },
  readRate: 'normal', textSize: 'larger', checkup: { answers: { kaart: 'ja' }, last: '2026-12-21', todo: ['updates', 'back-up'] },
  practice: { done: '2026-12-22', rounds: 2, seen: { kapper: 1 }, round: null, learned: Object.fromEntries(TOPICS.map((t) => [t.id, '2026-12-23'])) },
};

(async () => {
  const p = await pack(full, { id: 'whatsapp', step: 2 });
  check('payload of a full house stays small', p.length < 900, `${p.length} chars`);
  const r = await unpack(p);
  check('round trip works', r.ok && Object.keys(r.data.done).length === MISSIONS.length && r.data.card?.helperName === 'Jan Peeters' && r.data.go?.id === 'whatsapp');

  const old = await pack(full, undefined, Date.now() - 31 * 60000);
  const ro = await unpack(old);
  check('older than 30 minutes is refused', !ro.ok && ro.reason === 'expired');

  const t = Math.floor(Date.now() / 60000);
  const evil = await unpack(b64({ v: 1, t, k: { b: 'kbc', bp: '0900 11 22 33', hn: 'Oplichter<script>', hp: 'bel-mij-nu' }, d: { 'bestaat-niet': '2026-01-01', whatsapp: 'gisteren' }, p: { whatsapp: 999 }, c: { computer: 'linux' }, g: ['bestaat-niet', 1], u: { l: '2026-12-01', t: ['updates', 'bestaat-niet', '<b>', 7] } }));
  check('hostile link is cleaned', evil.ok && evil.data.card?.bankPhone === '' && !evil.data.card?.helperName.includes('<') && evil.data.card?.helperPhone === '' && Object.keys(evil.data.done).length === 0 && Object.keys(evil.data.progress).length === 0 && Object.keys(evil.data.choices).length === 0 && !evil.data.go,
    JSON.stringify(evil.ok && evil.data.card));
  check('hostile check-up list is cleaned', evil.ok && JSON.stringify(evil.data.checkup) === '{"last":"2026-12-01","todo":["updates"]}', JSON.stringify(evil.ok && evil.data.checkup));
  check('garbage is refused', !(await unpack('zzzz')).ok && !(await unpack('x123')).ok && !(await unpack('j' + 'a'.repeat(5000))).ok);

  const target: AppState = { ...full, platform: 'ios', done: { whatsapp: '2026-11-01' }, progress: { lekken: 1 }, choices: {}, textSize: 'normal', checkup: { answers: {}, last: '', todo: [] }, practice: { done: '', rounds: 0, seen: {}, round: null, learned: {} }, card: { bankId: '', bankName: '', bankPhone: '', helperName: '', helperPhone: '', providerId: '', providerName: '', providerPhone: '' } };
  const m = merge(target, r.ok ? r.data : (null as never));
  check('the green tick of the practice corner travels', m.practice.done === '2026-12-22' && m.practice.rounds === 0);
  check('learned topics travel', TOPICS.every((x) => /^\d{4}-\d\d-\d\d$/.test(m.practice.learned[x.id])));
  const older = await unpack(b64({ v: 1, t, d: { beleggen: '2026-12-01', whatsapp: '2026-12-01' }, l: ['bestaat-niet', '<b>', 7] }));
  check('a finished mission that became a topic arrives as learned', older.ok && older.data.learned.join() === 'beleggen' && Object.keys(older.data.done).join() === 'whatsapp', JSON.stringify(older.ok && older.data.learned));
  const evilTick = await unpack(b64({ v: 1, t, o: '<b>ja</b>' }));
  check('hostile practice date is cleaned', evilTick.ok && evilTick.data.practice === '');
  check('merge keeps own phone type', m.platform === 'ios');
  check('merge opens the step from the other device', m.progress.whatsapp === 2 && !m.done.whatsapp);
  check('merge keeps the earliest date', m.done.lekken === '2026-12-20');
  check('merge takes the card', m.card.bankId === 'kbc' && m.card.helperPhone === '0470 12 34 56');

  check('merge takes the last check-up, but not the text size', m.checkup.last === '2026-12-21' && m.checkup.todo.length === 2 && m.textSize === 'normal');
  const newer = merge({ ...target, checkup: { answers: {}, last: '2027-01-05', todo: [] } }, r.ok ? r.data : (null as never));
  check('merge keeps a more recent check-up', newer.checkup.last === '2027-01-05' && newer.checkup.todo.length === 0);

  check('the provider travels, its number does not', m.card.providerId === 'proximus' && m.card.providerPhone === '');
  const evilProvider = await unpack(b64({ v: 1, t, k: { pi: 'proximus', pn: 'Nep', pp: '0900 11 22 33' }, s: { schermslot: [1, 2, 99, 'x'], 'bestaat-niet': [1, 0], __proto__: [1, 0], whatsapp: 'x' } }));
  check('hostile provider and skipped steps are cleaned', evilProvider.ok && evilProvider.data.card?.providerId === 'proximus' && evilProvider.data.card.providerPhone === '' && Object.keys(evilProvider.data.skipped).join() === 'schermslot' && evilProvider.data.skipped.schermslot.steps.length === 1, JSON.stringify(evilProvider.ok && evilProvider.data.skipped));
  const lock = MISSIONS_BY_ID.schermslot;
  const half: AppState = { ...target, progress: { schermslot: 2 }, skipped: { schermslot: { steps: [lock.steps[2].title], end: true } } };
  const sent = await unpack(await pack(half));
  const got = merge({ ...target, done: {}, progress: {}, skipped: {} }, sent.ok ? sent.data : (null as never));
  check('skipped steps travel', JSON.stringify(got.skipped) === JSON.stringify(half.skipped) && got.progress.schermslot === 2, JSON.stringify(got.skipped));

  console.log(fail ? `${fail} failed` : 'all passed');
  if (fail) process.exit(1);
})();
