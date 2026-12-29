/**
 * Helper support: the person sends someone they trust a link to the step they're on.
 * De Huisbewaarder sends nothing itself. It opens the person's own sms app, WhatsApp or mail with a text they can
 * still read and change.
 *
 * What travels: the mission, the step, the kind of phone and the choice (such as "Gmail"). Never a name, a number,
 * a bank or anything else from the emergency card. The link only opens an explanation: it changes nothing on
 * either phone, so a false link can't do harm.
 */
import { MISSIONS, MISSIONS_BY_ID, nextMission } from './content/missions';
import type { Block, Mission, Platform, Step } from './content/types';
import { toTel } from './content/banks';
import { isSettled, type AppState } from './storage';

/** The steps that apply to this person's choice. */
export function stepsFor(mission: Mission, choice: string | undefined): Step[] {
  const not = (x: { notFor?: string[] }) => choice !== undefined && Boolean(x.notFor?.includes(choice));
  const without = (blocks: Block[]) => (blocks.some(not) ? blocks.filter((b) => !not(b)) : blocks);
  return mission.steps
    .filter((st) => (!st.only || (choice !== undefined && st.only.includes(choice))) && !not(st))
    .map((st) => ({ ...st, blocks: without(st.blocks), ios: st.ios && without(st.ios), android: st.android && without(st.android) }));
}

/**
 * The person's answer to the question of this mission, such as their email provider. The same question isn't asked twice:
 * an answer in another mission counts too, the last one first. Someone can still change it, per mission.
 */
export function choiceFor(s: Pick<AppState, 'choices'>, mission: Mission): string | undefined {
  const options = mission.choose?.options;
  if (!options) return undefined;
  const ids = [mission.id, ...Object.keys(s.choices).reverse().filter((id) => id !== mission.id && MISSIONS_BY_ID[id]?.choose?.options === options)];
  return ids.map((id) => s.choices[id]).find((c) => options.some((o) => o.id === c));
}

const PLATFORM_WORDS: Record<Platform, string> = { ios: 'iphone', android: 'android', other: 'computer' };

export interface HelpTarget {
  mission: Mission;
  /** 0-based, within the steps for this choice */
  index: number;
  platform: Platform;
  choice?: string;
}

/** #/helpen/email-slot/3/android/gmail. The step number is the one people see: it starts at 1. */
export function helpHash(t: { mission: { id: string }; index: number; platform: Platform; choice?: string }): string {
  return `#/helpen/${t.mission.id}/${t.index + 1}/${PLATFORM_WORDS[t.platform]}${t.choice ? `/${t.choice}` : ''}`;
}

/** null when the link doesn't fit a step we know (an old link, or a changed one). */
export function parseHelp(id?: string, step?: string, platform?: string, choice?: string): HelpTarget | null {
  const mission = id && Object.prototype.hasOwnProperty.call(MISSIONS_BY_ID, id) ? MISSIONS_BY_ID[id] : undefined;
  if (!mission) return null;
  const known = mission.choose?.options.some((o) => o.id === choice) ? choice : undefined;
  const n = step === undefined ? 1 : /^\d{1,2}$/.test(step) ? Number(step) : 0;
  if (n < 1 || n > stepsFor(mission, known).length) return null;
  const found = (Object.keys(PLATFORM_WORDS) as Platform[]).find((p) => PLATFORM_WORDS[p] === platform);
  return { mission, index: n - 1, platform: found ?? 'other', choice: known };
}

/** Text messages with curly quotes cost more parts. Straight ones read just as well. */
const plain = (t: string) => t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\u00ad/g, '');

export interface HelpMessage {
  /** everything above the link */
  before: string;
  url: string;
  after: string;
}

export const messageText = (m: HelpMessage) => `${m.before}\n\n${m.url}\n\n${m.after}`;

const AFTER = 'Bel me even, dan doen we het samen. Dan weet je ook zeker dat dit bericht van mij komt.';

/** "I'm stuck at this step." */
export function stepMessage(t: HelpTarget, base: string): HelpMessage {
  const steps = stepsFor(t.mission, t.choice);
  return {
    before: plain(
      `Kun je me helpen? Ik zit vast in De Huisbewaarder, een gratis app om veiliger online te zijn.\n\nOpdracht: ${t.mission.title}\nStap ${t.index + 1} van ${steps.length}: ${steps[t.index].title}\n\nHier zie je dezelfde uitleg als ik:`,
    ),
    url: base + helpHash(t),
    after: AFTER,
  };
}

/** "This is how far I am. Will you help me with the next one?" */
export function progressMessage(s: AppState, platform: Platform, base: string): HelpMessage {
  const done = MISSIONS.filter((m) => isSettled(s, m.id)).length;
  const next = nextMission(s);
  const far = `${done} van de ${MISSIONS.length} opdrachten ${done === 1 ? 'is' : 'zijn'} klaar.`;
  if (!next) {
    return {
      before: `Ik maakte mijn gsm en mijn accounts veiliger met De Huisbewaarder, een gratis app. ${far}\n\nWil je samen met mij eens nakijken of alles klopt? Hier lees je hoe je me kunt helpen:`,
      url: `${base}#/helpen`,
      after: AFTER,
    };
  }
  const choice = choiceFor(s, next);
  const last = stepsFor(next, choice).length - 1;
  const index = Math.min(s.progress[next.id] ?? 0, last);
  return {
    before: plain(
      `Ik maak mijn gsm en mijn accounts veiliger met De Huisbewaarder, een gratis app. ${done === 0 ? 'Ik begin er net aan.' : far}\n\nMijn volgende opdracht: ${next.title}\n\nWil je me daarbij helpen? Hier zie je de uitleg:`,
    ),
    url: base + helpHash({ mission: next, index, platform, choice }),
    after: AFTER,
  };
}

/** The trusted person's number, ready for a link. '' when there is none, or when it can't be a phone number. */
export function helperTel(phone: string): string {
  const tel = toTel(phone);
  return /^\+\d{8,15}$/.test(tel) ? tel : '';
}

/** Opens the phone's own message app with the text filled in. iPhones want an extra "&". */
export function smsLink(tel: string, text: string, ios: boolean): string {
  return `sms:${tel}?${ios ? '&' : ''}body=${encodeURIComponent(text)}`;
}

/** Without a mobile number, WhatsApp asks which contact should get it. */
export function whatsappLink(tel: string, text: string): string {
  const landline = /^\+32(?!4\d{8}$)/.test(tel);
  return `https://wa.me/${tel && !landline ? tel.slice(1) : ''}?text=${encodeURIComponent(text)}`;
}

export function mailLink(text: string): string {
  return `mailto:?subject=${encodeURIComponent('Kun je me helpen met De Huisbewaarder?')}&body=${encodeURIComponent(text)}`;
}
