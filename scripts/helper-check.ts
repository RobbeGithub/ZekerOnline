/** Run: npm run check:helper. Helper support: every link opens the right step, and nothing private travels. */
import { FIRST_RUN, MISSIONS, MISSIONS_BY_ID, nextMission } from '../src/content/missions';
import { almostLabel, isAlmost, skippedSteps } from '../src/skipped';
import { helpHash, helperTel, messageText, parseHelp, progressMessage, smsLink, stepMessage, stepsFor, whatsappLink } from '../src/helper';
import { parseRoute } from '../src/router';
import type { AppState } from '../src/storage';
import type { Platform } from '../src/content/types';

let fail = 0;
let count = 0;
const check = (name: string, ok: boolean, extra: unknown = '') => {
  count++;
  if (!ok) {
    fail++;
    console.log(`FAIL ${name} ${extra}`);
  }
};
const BASE = 'https://dehuisbewaarder.be/';
const SECRET = ['Peeters', '0470', '470123456', 'kbc', 'Geheime Bank', '09 999', 'Stille Provider', '078 11'];
const state: AppState = {
  v: 1, platform: 'android', done: {}, progress: {}, choices: {}, notNeeded: {}, seenIntro: true, readRate: 'normal', textSize: 'normal',
  card: { bankId: 'kbc', bankName: 'Geheime Bank', bankPhone: '09 999 99 99', helperName: 'An Peeters', helperPhone: '0470 12 34 56', providerId: 'andere', providerName: 'Stille Provider', providerPhone: '078 11 11 11' },
  skipped: {},
  checkup: { answers: {}, last: '', todo: [] }, practice: { done: '', rounds: 0, seen: {}, round: null, learned: {} },
};
const open = (url: string) => {
  const r = parseRoute(url.slice(url.indexOf('#')));
  return r.name === 'helping' ? parseHelp(r.id, r.step, r.platform, r.choice) : null;
};

let longest = 0;
for (const m of MISSIONS) {
  const choices: (string | undefined)[] = [undefined, ...(m.choose?.options.map((o) => o.id) ?? [])];
  for (const choice of choices) {
    stepsFor(m, choice).forEach((st, index) => {
      for (const platform of ['ios', 'android', 'other'] as Platform[]) {
        const where = `${m.id} ${index + 1} ${platform} ${choice ?? '-'}`;
        const msg = stepMessage({ mission: m, index, platform, choice }, BASE);
        const back = open(msg.url);
        check(`${where}: link opens the same step`, Boolean(back && back.mission.id === m.id && back.index === index && back.platform === platform && back.choice === choice && stepsFor(back.mission, back.choice)[back.index].title === st.title), msg.url);
        check(`${where}: link has only plain characters`, /^[a-zA-Z0-9:/.#-]+$/.test(msg.url), msg.url);
        const text = messageText(msg);
        longest = Math.max(longest, text.length);
        check(`${where}: no curly quotes`, !/[‘’“”\u00ad]/.test(text));
        check(`${where}: link stands on its own line`, text.split('\n').includes(msg.url));
      }
    });
  }
  const others = Object.fromEntries(MISSIONS.filter((x) => x.id !== m.id).map((x) => [x.id, '2026-12-01']));
  for (const st of [{ ...state, done: others }, { ...state, done: others, progress: { [m.id]: 99 } }, { ...state, done: others, choices: { [m.id]: 'bestaatniet' } }]) {
    const msg = progressMessage(st, 'ios', BASE);
    const text = messageText(msg);
    check(`${m.id}: progress message opens this mission`, open(msg.url)?.mission.id === m.id, msg.url);
    // The mission's own title may name a bank or a number; the person's own card may not appear.
    const own = text.replace(m.title, '');
    check(`${m.id}: nothing from the emergency card`, !SECRET.some((x) => own.toLowerCase().includes(x.toLowerCase())), own);
  }
}

const all = Object.fromEntries(MISSIONS.map((x) => [x.id, '2026-12-01']));
check('everything done: general page', progressMessage({ ...state, done: all }, 'ios', BASE).url === `${BASE}#/helpen`);
check('nothing done yet', messageText(progressMessage(state, 'ios', BASE)).includes('Ik begin er net aan'));
check('one done', messageText(progressMessage({ ...state, done: { [MISSIONS[0].id]: '2026-12-01' } }, 'ios', BASE)).includes(`1 van de ${MISSIONS.length} opdrachten is klaar`));

const id = MISSIONS[0].id;
for (const [i, st] of [['bestaatniet', '1'], ['__proto__', '1'], ['constructor', '1'], [id, '0'], [id, '99'], [id, '-1'], [id, '1e1'], [id, 'x'], ['<img src=x>', '1']]) check(`refuses ${i} ${st}`, parseHelp(i, st) === null);
check('unknown phone and choice are ignored', parseHelp(id, '1', 'nokia', 'x')?.platform === 'other' && parseHelp(id, '1', 'nokia', 'x')?.choice === undefined);
check('without a step: the first', parseHelp(id)?.index === 0);
check('no step: general page', parseHelp() === null);
check('hash looks as documented', helpHash({ mission: { id: 'email-slot' }, index: 2, platform: 'android', choice: 'gmail' }) === '#/helpen/email-slot/3/android/gmail');

check('Belgian mobile', helperTel('0470/12.34.56') === '+32470123456');
check('Dutch number', helperTel('0031 6 12345678') === '+31612345678');
check('not a number', helperTel('An') === '' && helperTel('') === '' && helperTel('112') === '');
check('sms android', smsLink('+32470123456', 'a b&c', false) === 'sms:+32470123456?body=a%20b%26c');
check('sms iphone', smsLink('', 'a', true) === 'sms:?&body=a');
check('whatsapp to a mobile', whatsappLink('+32470123456', 'a') === 'https://wa.me/32470123456?text=a');
check('whatsapp, landline or no number: choose a contact', whatsappLink('+3216123456', 'a') === 'https://wa.me/?text=a' && whatsappLink('', 'a') === 'https://wa.me/?text=a');
check('whatsapp abroad', whatsappLink('+31612345678', 'a').startsWith('https://wa.me/31612345678?'));

/* Skipped steps: an extra button never points past the end, and a mission with a skipped step waits for the others. */
for (const m of MISSIONS)
  for (const choice of [undefined, ...(m.choose?.options.map((o) => o.id) ?? [])])
    stepsFor(m, choice).forEach((st, i, all) => {
      check(`${m.id} ${st.title}: titles are unique`, all.filter((x) => x.title === st.title).length === 1);
      for (const k of st.skips ?? []) {
        if (k.only && !(choice && k.only.includes(choice))) continue; // Not shown for this answer.
        check(`${m.id} ${st.title}: skips too far`, i + (k.steps ?? 1) <= all.length);
        const to = k.label?.match(/naar stap (\d+)/)?.[1];
        check(`${m.id} ${st.title}: "${k.label}" goes to that step`, !to || Number(to) === i + (k.steps ?? 1) + 1);
      }
    });
const lock = MISSIONS_BY_ID['schermslot'];
const parked: AppState = { ...state, done: { noodkaart: 'x', herstel: 'x', oplichting: 'x' }, skipped: { schermslot: { steps: [lock.steps[2].title], end: true } }, progress: { schermslot: 2 } };
check('only a skipped step left', isAlmost(parked, lock) && skippedSteps(parked, lock).join() === '2' && almostLabel(parked, lock) === 'Nog 1 stap te doen');
check('the next one goes first', nextMission(parked)?.id === 'bank-meldingen', nextMission(parked)?.id);
check('and comes back at the end of the important ones', nextMission({ ...parked, done: Object.fromEntries(FIRST_RUN.filter((x) => x !== 'schermslot').map((x) => [x, 'x'])) })?.id === 'schermslot');
check('not at the end yet: just busy', nextMission({ ...parked, skipped: { schermslot: { steps: [lock.steps[2].title], end: false } } })?.id === 'schermslot');
check('a step that no longer exists is forgotten', !isAlmost({ ...parked, skipped: { schermslot: { steps: ['Bestaat niet'], end: true } } }, lock));

console.log(`longest message: ${longest} characters`);
console.log(`${count - fail}/${count} passed`);
if (fail) process.exit(1);
