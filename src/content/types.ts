export type Platform = 'ios' | 'android' | 'other';

export type RoomId =
  | 'voordeur'
  | 'ramen'
  | 'kluis'
  | 'brievenbus'
  | 'woonkamer'
  | 'bureau'
  | 'gemeentehuis'
  | 'zolder'
  | 'noodkit';

export type IconName =
  | 'door' | 'window' | 'safe' | 'mailbox' | 'sofa' | 'laptop' | 'cabinet' | 'attic' | 'kit'
  | 'shield' | 'alert' | 'card' | 'check' | 'arrowRight' | 'arrowLeft' | 'phone' | 'menu'
  | 'lock' | 'info' | 'mail' | 'clock' | 'person' | 'printer' | 'search' | 'speaker' | 'stop' | 'calendar' | 'arrowDown' | 'practice' | 'mobile' | 'gear' | 'cross';

export interface Room {
  id: RoomId;
  name: string;
  /** What lives in this room, in a few words. Used by search. */
  about: string;
  /** Shown at the top of the room: what this room stands for, why it matters, and what the person does here. Two or three short sentences. */
  why: string;
  icon: IconName;
  /** Extra links shown at the bottom of the room screen. */
  extras?: { label: string; href: string }[];
}

/**
 * A piece of content inside a mission step. Keep text short: one idea per block.
 * "{bank}" in a `p` or an `example` becomes the name of the person's own bank, "{bankcontact}" its name in the contacts (see mybank.ts).
 */
export type Block = BlockContent & {
  /** Leave this block out for these answers to the mission's question (see Mission.choose). */
  notFor?: string[];
};

type BlockContent =
  | { type: 'p'; text: string }
  /** A settings path, shown as "Instellingen › Algemeen › Software-update". */
  | {
      type: 'path';
      items: string[];
      /**
       * Also offer the path as drawn phone screens (see menus.ts).
       * app: "Instellingen" here is the settings screen of this app, not of the phone; the person is already there.
       * inside: the first line is the screen where the person already is, such as their Google account.
       * look: the last line is something to look at, not to tap.
       */
      drawn?: true | { app?: string; inside?: true; look?: true };
    }
  | { type: 'tip'; text: string }
  | { type: 'warn'; text: string }
  /** A practice message: the person guesses "real" or "scam", then sees why. */
  | { type: 'example'; from: string; message: string; answer: 'scam' | 'real'; explain: string }
  /** The national emergency numbers (see numbers.ts). */
  | { type: 'numbers' }
  /** The form for the person's own emergency card details. */
  | { type: 'card-form' }
  | { type: 'link'; label: string; href: string }
  /** A short bulleted list. */
  | { type: 'list'; items: string[]; ordered?: boolean }
  /** A ready-made letter the person can copy, e.g. a GDPR request. */
  | { type: 'letter'; title: string; text: string }
  /** Button that adds Fraudstop, the bank's fraud line and the trusted person to the phone's contacts. */
  | { type: 'contacts' }
  /** The official app of the person's bank, with a direct store link. Lets them pick their bank if they haven't yet. */
  | { type: 'bank-app' }
  /** Where the person's own bank shows, in its app, whether it's really the bank that is calling. */
  | { type: 'bank-call' }
  /** On-device check of the system version (iOS / Android). Never says "safe". */
  | { type: 'system-check' }
  /** The person's mobile provider, with the number to have the simkaart blocked (see providers.ts). */
  | { type: 'provider-form' }
  /** Before a restart: an icon on the home screen, for who doesn't have one yet. Shows nothing to the others, and nothing on an iPhone (see install.ts). */
  | { type: 'home-icon' }
  /** Behind a button, so that the step stays short: what to do when the normal way doesn't work. On paper and for a helper it's just shown. */
  | { type: 'more'; label: string; blocks: Block[] }
  /** What success looks like: shown as a green 'Gelukt als: …' note. */
  | { type: 'ok'; text: string };

/** A block, with the ones behind a button in their place. For everything that reads texts: paper, the checks. */
export function flat(blocks: Block[]): Block[] {
  return blocks.flatMap((b) => (b.type === 'more' ? flat(b.blocks) : [b]));
}

/** An extra button under "Gelukt", for a step whose text says that some people may skip it. */
export interface Skip {
  /** Default: "Stap overslaan". */
  label?: string;
  /** How many steps it skips, this one included. Default 1. */
  steps?: number;
  /** The person still has to do it one day: the last page asks for it, and the mission stays open. Without it, the step just isn't meant for them. */
  later?: true;
  /** First show the box of "Ik zit vast" (ask someone, call a digibank): the person doesn't know something important, such as a code. */
  help?: true;
  /** Only on this kind of phone, or for these answers. */
  on?: 'ios' | 'android';
  only?: string[];
}

export interface Step {
  title: string;
  /** Nothing to do here, only to read: the button says "Verder" instead of "Gelukt, volgende". */
  readOnly?: true;
  skips?: Skip[];
  /** Shown on every platform. */
  blocks: Block[];
  /** Shown after `blocks`, only on that platform. On a computer, both are shown with a heading. */
  ios?: Block[];
  android?: Block[];
  /** Only show this step for these choices (see Mission.choose). */
  only?: string[];
  /** Show this step for every choice except these, also while nothing is chosen yet (old links, a step begun before the question existed). */
  notFor?: string[];
  /** Extra blocks per choice, shown after `blocks`. */
  byChoice?: Record<string, Block[]>;
}

export interface ChoiceOption {
  id: string;
  label: string;
  hint?: string;
}

export interface Mission {
  id: string;
  room: RoomId;
  title: string;
  minutes: number;
  /** Why this matters, in plain words. Every mission explains this before it starts. */
  why: string[];
  /** What will change for the person afterwards. Shown before they change anything. */
  changes?: string[];
  needs: string[];
  /** Ask one question before the steps, e.g. which email provider. Steps can depend on the answer. */
  choose?: { question: string; options: ChoiceOption[] };
  /** Button label on the intro for people who don't use this, e.g. "Ik gebruik geen Facebook". */
  notUsed?: string;
  steps: Step[];
  doneTitle: string;
  /** How daily life works afterwards. */
  doneText: string[];
  /** Date the guide was last checked on real phones, or null if not yet tested. Not shown in the app (Robbe, 26 December 2026). */
  checkedOn: string | null;
}
