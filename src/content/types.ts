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
  | 'door' | 'window' | 'safe' | 'mailbox' | 'sofa' | 'laptop' | 'townhall' | 'attic' | 'kit'
  | 'shield' | 'alert' | 'card' | 'check' | 'arrowRight' | 'arrowLeft' | 'phone' | 'menu'
  | 'lock' | 'info' | 'mail' | 'clock' | 'person' | 'printer';

export interface Room {
  id: RoomId;
  name: string;
  /** One line under the room name: what lives in this room. */
  about: string;
  icon: IconName;
}

/** A piece of content inside a mission step. Keep text short: one idea per block. */
export type Block =
  | { type: 'p'; text: string }
  /** A settings path, shown as "Instellingen › Algemeen › Software-update". */
  | { type: 'path'; items: string[] }
  | { type: 'tip'; text: string }
  | { type: 'warn'; text: string }
  /** A practice message: the person guesses "real" or "scam", then sees why. */
  | { type: 'example'; from: string; message: string; answer: 'scam' | 'real'; explain: string }
  /** The national emergency numbers (see numbers.ts). */
  | { type: 'numbers' }
  /** The form for the person's own emergency card details. */
  | { type: 'card-form' }
  | { type: 'link'; label: string; href: string };

export interface Step {
  title: string;
  /** Shown on every platform. */
  blocks: Block[];
  /** Shown after `blocks`, only on that platform. On a computer, both are shown with a heading. */
  ios?: Block[];
  android?: Block[];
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
  steps: Step[];
  doneTitle: string;
  /** How daily life works afterwards. */
  doneText: string[];
  /** Date the guide was last checked on real phones, or null if not yet tested. */
  checkedOn: string | null;
}
