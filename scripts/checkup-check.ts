/** Run: npm run check:checkup. The yearly check-up: dates, statuses, links to missions, and the calendar files. */
import { existsSync, readFileSync } from 'node:fs';
import { CHECK_QUESTIONS } from '../src/content/checkup';
import { MISSIONS_BY_ID } from '../src/content/missions';
import { checkupStatus, googleCalendarUrl, longDate, nextCheckup, reminderFile, withAnswer, withoutTodo, yearLater } from '../src/checkup';
import type { AppState, CheckAnswer } from '../src/storage';

let fail = 0;
let count = 0;
const check = (name: string, ok: boolean, extra: unknown = '') => {
  count++;
  if (!ok) {
    fail++;
    console.log(`FAIL ${name} ${extra}`);
  }
};
const base: AppState = {
  v: 1, platform: 'android', done: {}, progress: {}, choices: {}, notNeeded: {}, seenIntro: true, readRate: 'normal', textSize: 'normal',
  card: { bankId: '', bankName: '', bankPhone: '', helperName: '', helperPhone: '', providerId: '', providerName: '', providerPhone: '' }, skipped: {}, checkup: { answers: {}, last: '', todo: [] }, practice: { done: '', rounds: 0, seen: {}, round: null },
};

for (const q of CHECK_QUESTIONS) {
  const m = MISSIONS_BY_ID[q.mission];
  check(`${q.id}: mission ${q.mission} exists`, Boolean(m));
  check(`${q.id}: step "${q.step}" exists`, !q.step || m.steps.some((s) => s.title === q.step));
  check(`${q.id}: ends with a question mark`, q.question.endsWith('?'));
}
check('every question has its own mission', new Set(CHECK_QUESTIONS.map((q) => q.mission)).size === CHECK_QUESTIONS.length);

check('a year later, first day of the month', yearLater('2026-12-23') === '2027-12-01' && yearLater('2028-02-29') === '2029-02-01');
check('long date', longDate('2027-12-01') === '1 december 2027');
check('new person: nothing to do', checkupStatus(base, '2026-12-23') === 'new');
const started = { ...base, done: { updates: '2026-12-20', noodkaart: '2026-12-10' } };
check('counts from the first mission', nextCheckup(started, '2027-03-01') === '2027-12-01');
check('not due before that day', checkupStatus(started, '2027-11-30') === 'new');
check('due from that day', checkupStatus(started, '2027-12-01') === 'due');

const answerAll = (s: AppState, a: (i: number) => CheckAnswer, day: string) => CHECK_QUESTIONS.reduce((st, q, i) => withAnswer(st, q.id, a(i), day), s);
const half = withAnswer(started, CHECK_QUESTIONS[0].id, 'ja', '2027-12-02');
check('busy after one answer', checkupStatus(half, '2027-12-02') === 'busy' && half.checkup.last === '');
const good = answerAll(started, () => 'ja', '2027-12-02');
check('all yes: planned, nothing on the list', checkupStatus(good, '2027-12-02') === 'planned' && good.checkup.todo.length === 0);
check('next one a year later', nextCheckup(good, '2027-12-02') === '2028-12-01' && checkupStatus(good, '2028-12-01') === 'due');
const mixed = answerAll(started, (i) => (i === 1 ? 'nee' : i === 6 ? 'weetniet' : 'ja'), '2027-12-02');
check('no and don’t know go on the list', JSON.stringify(mixed.checkup.todo) === JSON.stringify(['updates', 'back-up']), mixed.checkup.todo);
check('something on the list: todo', checkupStatus(mixed, '2027-12-05') === 'todo');
const one = withoutTodo(mixed, 'updates');
check('finished mission goes off the list', JSON.stringify(one.checkup.todo) === '["back-up"]' && one.checkup.answers.updates === 'ja');
check('last one done: planned', checkupStatus(withoutTodo(one, 'back-up'), '2027-12-06') === 'planned');
check('another mission changes nothing', withoutTodo(mixed, 'whatsapp') === mixed);

// Calendar files: every month a person can get in the coming four years
const now = new Date();
for (let i = 0; i < 48; i++) {
  const d = new Date(now.getFullYear(), now.getMonth() + i, 15);
  const iso = yearLater(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-15`);
  const file = reminderFile(iso).replace('./', 'public/');
  check(`${file} exists`, existsSync(file));
  if (!existsSync(file)) continue;
  const t = readFileSync(file, 'utf8');
  check(`${file} starts on ${iso}`, t.includes(`DTSTART:${iso.replace(/-/g, '')}T100000\r\n`) && t.includes('RRULE:FREQ=YEARLY'));
  check(`${file} lines are at most 75 bytes, with CRLF`, t.split('\r\n').every((l) => Buffer.byteLength(l) <= 75 && !l.includes('\n')));
}
const url = new URL(googleCalendarUrl('2027-12-01'));
check('Google Calendar link', url.searchParams.get('dates') === '20271201T100000/20271201T103000' && url.searchParams.get('recur') === 'RRULE:FREQ=YEARLY', url);

console.log(`${count - fail}/${count} passed`);
if (fail) process.exit(1);
