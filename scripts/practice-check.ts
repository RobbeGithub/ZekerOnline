/** Run: npm run check:practice. The practice corner: complete and honest questions, and rounds that work. */
import { LEVEL_NAMES, PRACTICE, PRACTICE_BY_ID, type Level } from '../src/content/practice';
import { MISSIONS, MISSIONS_BY_ID } from '../src/content/missions';
import { SENDERS } from '../src/content/senders';
import { NUMBERS } from '../src/content/numbers';
import { analyse, findLinks, officialName } from '../src/scam';
import { currentRound, LEVELS, missionsToReview, newRound, optionsFor, PER_LEVEL, position, practiceStatus, rightAnswer, ROUND_SIZE, withPractice } from '../src/practice';
import type { AppState, PracticeData } from '../src/storage';

let fail = 0;
let count = 0;
const check = (ok: boolean, what: string) => {
  count++;
  if (!ok) {
    fail++;
    console.log(`FAIL ${what}`);
  }
};

/* 1. The questions */
check(new Set(PRACTICE.map((q) => q.id)).size === PRACTICE.length, 'ids are unique');
// False addresses that are already in the app. A new one could belong to someone.
const inMissions = JSON.stringify(MISSIONS);
const fakes = new Set(SENDERS.map((s) => s.fake));
const knownFake = (host: string) => [...fakes].some((f) => host === f || host.endsWith(`.${f}`)) || inMissions.includes(host);
for (const level of LEVELS) {
  const of = PRACTICE.filter((q) => q.level === level);
  check(of.length % PER_LEVEL === 0 && of.length >= 20, `level ${level}: ${of.length} questions`);
  check(of.filter((q) => q.answer === 'real').length >= 4, `level ${level}: enough real messages`);
  check(of.filter((q) => q.answer === 'scam').length >= 4, `level ${level}: enough false messages`);
  check(Boolean(LEVEL_NAMES[level]), `level ${level} has a name`);
}
for (const q of PRACTICE) {
  const options = optionsFor(q, 'x');
  check(Boolean(MISSIONS_BY_ID[q.mission]), `${q.id}: mission ${q.mission} exists`);
  check(Boolean(q.answer) !== Boolean(q.question && q.right && q.wrong?.length), `${q.id}: is one kind of question`);
  check(!q.answer || Boolean(q.from && q.message), `${q.id}: a message has a sender and a text`);
  check(!q.message || Boolean(q.from), `${q.id}: the bubble has a sender`);
  check(options.length >= 2 && new Set(options).size === options.length && options.includes(rightAnswer(q)), `${q.id}: options`);
  check(!q.question || q.question.endsWith('?'), `${q.id}: the question ends with a question mark`);
  const all = [q.why, ...(q.wrong ?? []).map((w) => w.why)];
  check(all.every((t) => /[.!?]$/.test(t)), `${q.id}: explanations are whole sentences`);
  check(all.every((t) => !/\b(is veilig|zeker veilig|zeker echt)\b/i.test(t)), `${q.id}: never calls something safe`);
  check(q.why.length <= 260, `${q.id}: explanation is short enough (${q.why.length})`);
  const texts = [q.message, q.story, q.right, q.why, ...(q.wrong ?? []).flatMap((w) => [w.text, w.why])].filter(Boolean) as string[];
  for (const t of texts) {
    check(!/['"]/.test(t), `${q.id}: Dutch quotes in "${t}"`);
    for (const l of findLinks(t)) check(Boolean(officialName(l.host)?.sender) || knownFake(l.host) || l.host === 'safeonweb.be', `${q.id}: address ${l.host} is known, real or false`);
    for (const n of t.match(/\b0\d{2,4}(?: \d{2,3}){2,}/g) ?? []) check(Object.values(NUMBERS).some((x) => x.value === n), `${q.id}: number ${n}`);
  }
  if (q.answer === 'scam') {
    const r = analyse(`${q.from}\n${q.message}`);
    check(r.level !== 'none', `${q.id}: "Is dit oplichting?" must find something in what we call a scam`);
  }
  if (q.answer === 'real') check(analyse(`${q.from}\n${q.message}`).level !== 'bad', `${q.id}: "Is dit oplichting?" must not call a real message a scam`);
  if (q.answer === 'real') check(findLinks(q.message!).every((l) => Boolean(officialName(l.host)?.sender)), `${q.id}: a real message only has real addresses`);
}

/* 2. Rounds */
let seed = 1;
const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
const empty: PracticeData = { done: '', rounds: 0, seen: {}, round: null };
const play = (p: PracticeData, wrong: (id: string, nth: number) => boolean): { p: PracticeData; asked: string[] } => {
  const asked: string[] = [];
  for (let i = 0; i < 500; i++) {
    // Close and open the app after every answer.
    p = JSON.parse(JSON.stringify(p));
    const at = position(currentRound(p)!);
    if (!at.question) return { p, asked };
    asked.push(at.question.id);
    p = withPractice(p, at.question.id, !wrong(at.question.id, asked.filter((x) => x === at.question!.id).length), '2027-01-03');
  }
  throw new Error('a round never ends');
};
for (let person = 0; person < 200; person++) {
  let p = empty;
  const all: string[] = [];
  for (let r = 1; r <= 8; r++) {
    p = newRound(p, random);
    const ids = p.round!.ids;
    check(ids.length === ROUND_SIZE && new Set(ids).size === ROUND_SIZE, `person ${person} round ${r}: 20 different questions`);
    check(ids.every((id, i) => PRACTICE_BY_ID[id].level === (Math.floor(i / PER_LEVEL) + 1 as Level)), `person ${person} round ${r}: easy to hard`);
    for (let l = 0; l < 4; l++) {
      const kinds = ids.slice(l * 5, l * 5 + 5).map((id) => PRACTICE_BY_ID[id].answer);
      check(kinds.includes('real') && kinds.includes('scam'), `person ${person} round ${r} level ${l + 1}: a real and a false message`);
    }
    all.push(...ids);
    p = play(p, () => false).p;
    if (r === 4) check(new Set(all).size === PRACTICE.length, `person ${person}: four rounds without a repeat (${new Set(all).size})`);
    if (r === 8) check(new Set(all.slice(80)).size === PRACTICE.length, `person ${person}: rounds five to eight again without a repeat`);
  }
}
const start = newRound(empty, random);
const st = (practice: PracticeData) => ({ practice }) as AppState;
check(practiceStatus(st(empty)) === 'todo' && practiceStatus(st(start)) === 'busy', 'status before and during');
const missed = [start.round!.ids[2], start.round!.ids[19]];
const r = play(start, (id, nth) => (id === missed[0] && nth < 4) || (id === missed[1] && nth < 2));
check(r.asked.length === 20 + 3 + 1, `missed questions come back until they are right (${r.asked.length})`);
check(r.asked.slice(20).join() === [missed[0], missed[1], missed[0], missed[0]].join(), 'missed questions take turns');
check(r.p.done === '2027-01-03' && practiceStatus(st(r.p)) === 'done', 'then the corner is done');
check(Object.values(r.p.round!.first).filter(Boolean).length === 18, '18 right at the first try');
check(missionsToReview(r.p.round!).length >= 1 && missionsToReview(r.p.round!).every((m) => missed.some((id) => PRACTICE_BY_ID[id].mission === m)), 'missions to read more');
const half = play(start, () => false);
check(withPractice(half.p, start.round!.ids[0], false, '2028-01-01') === half.p, 'a finished round takes no more answers');
check(withPractice(start, start.round!.ids[5], true, '2028-01-01') === start, 'only the open question can be answered');
const again = newRound(r.p, random);
check(again.done === '2027-01-03' && practiceStatus(st(again)) === 'done', 'the green tick stays in a new round');
check(currentRound({ ...start, round: { ...start.round!, ids: ['verdwenen', ...start.round!.ids.slice(1)] } }) === null, 'a removed question ends the round');

/* 3. The order of the answers */
const places = [0, 0, 0];
for (const q of PRACTICE.filter((x) => (x.wrong?.length ?? 0) === 2)) for (let i = 0; i < 50; i++) places[optionsFor(q, `${i}`).indexOf(q.right!)]++;
const total = places.reduce((a, b) => a + b);
check(places.every((n) => n / total > 0.28 && n / total < 0.39), `the right answer is in every place equally often (${places.map((n) => Math.round((100 * n) / total)).join('/')}%)`);
check(PRACTICE.every((q) => optionsFor(q, '3-0').join() === optionsFor(q, '3-0').join()), 'the order stays the same');

const longer = PRACTICE.filter((q) => q.wrong?.length && q.wrong.every((w) => w.text.length < q.right!.length)).length;
console.log(`info: the right answer is the longest one in ${longer} of ${PRACTICE.filter((q) => q.wrong).length} questions`);
console.log(`${count - fail}/${count} passed`);
if (fail) process.exit(1);
