/** Run: npm run check:transfer. Round trip, expiry, and hostile links. */
import { pack, unpack, merge } from '../src/transfer';
import { MISSIONS } from '../src/content/missions';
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
  progress: {}, choices: { 'email-wachtwoord': 'outlook', itsme: 'beide', computer: 'windows' }, notNeeded: {},
  card: { bankId: 'kbc', bankName: '', bankPhone: '', helperName: 'Jan Peeters', helperPhone: '0470 12 34 56' },
  readRate: 'normal', textSize: 'larger', checkup: { answers: { kaart: 'ja' }, last: '2026-12-21', todo: ['updates', 'back-up'] },
  practice: { done: '2026-12-22', rounds: 2, seen: { kapper: 1 }, round: null, learned: Object.fromEntries(TOPICS.map((t) => [t.id, '2026-12-23'])) },
  renamedSeen: false, movedOn: '',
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

  const target: AppState = { ...full, platform: 'ios', done: { whatsapp: '2026-11-01' }, progress: { lekken: 1 }, choices: {}, textSize: 'normal', checkup: { answers: {}, last: '', todo: [] }, practice: { done: '', rounds: 0, seen: {}, round: null, learned: {} }, card: { bankId: '', bankName: '', bankPhone: '', helperName: '', helperPhone: '' } };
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

  // Moving to the new address on the same phone: the phone's own settings come along.
  const slow: AppState = { ...full, readRate: 'slow' };
  const mv = await unpack(await pack(slow, undefined, Date.now(), true));
  const fresh: AppState = { ...target, platform: null, done: {}, progress: {}, renamedSeen: true };
  const after = merge(fresh, mv.ok ? mv.data : (null as never));
  check('moving takes phone type, text size and reading speed along', mv.ok && after.platform === 'android' && after.textSize === 'larger' && after.readRate === 'slow');
  check('moving takes everything else along', Object.keys(after.done).length === MISSIONS.length && after.card.helperPhone === '0470 12 34 56' && after.checkup.last === '2026-12-21' && after.practice.done === '2026-12-22' && after.choices.computer === 'windows');
  check('after moving, no note about the new name', after.renamedSeen && after.movedOn === '');
  check('a normal transfer has no settings', r.ok && r.data.move === null);
  const evilMove = await unpack(b64({ v: 1, t, m: { p: '<b>', s: 'enorm', r: 7 } }));
  check('hostile settings are cleaned', evilMove.ok && JSON.stringify(evilMove.data.move) === '{"platform":null,"textSize":"normal","readRate":"normal"}', JSON.stringify(evilMove.ok && evilMove.data.move));

  console.log(fail ? `${fail} failed` : 'all passed');
  if (fail) process.exit(1);
})();
