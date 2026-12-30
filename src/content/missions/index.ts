import type { Mission } from '../types';
import { isSettled, type AppState } from '../../storage';
import { isAlmost } from '../../skipped';
import { VOORDEUR } from './voordeur';
import { RAMEN } from './ramen';
import { KLUIS } from './kluis';
import { BRIEVENBUS } from './brievenbus';
import { WOONKAMER } from './woonkamer';
import { BUREAU } from './bureau';
import { GEMEENTEHUIS } from './gemeentehuis';
import { ZOLDER } from './zolder';
import { NOODKIT } from './noodkit';

/**
 * Missions, in Dutch, addressing the person as "u". One file per room.
 *
 * House rules for every mission:
 * 1. Explain WHY before anything else (`why`).
 * 2. Explain WHAT CHANGES before the person changes anything (`changes`).
 * 3. Explain how daily life works AFTERWARDS (`doneText`).
 * 4. One idea per step. Settings paths as `path` blocks.
 * 5. Never ask for a password, code or bank detail.
 *
 * All guides still need testing on real phones: `checkedOn: null` until they are.
 */
export const MISSIONS: Mission[] = [
  ...VOORDEUR,
  ...RAMEN,
  ...KLUIS,
  ...BRIEVENBUS,
  ...WOONKAMER,
  ...BUREAU,
  ...GEMEENTEHUIS,
  ...ZOLDER,
  ...NOODKIT,
];

export const MISSIONS_BY_ID: Record<string, Mission> = Object.fromEntries(MISSIONS.map((m) => [m.id, m]));

/**
 * The most important missions, in a fixed order. Compared with all 42 on 29 December 2026, with Belgian figures (project log, that day).
 * Many people stop somewhere along the way, so what comes early counts most.
 * 1. The emergency card (with the bank's real number) and the scam rules: phishing, often by a false bank employee, costs people the most,
 *    and nothing can go wrong here.
 * 2. A fixed place for reserve keys, BEFORE any mission creates codes or passwords that need to go somewhere. Then the lock of the phone.
 *    The lock mission also practises going to another app and back, because it's the first one that needs it.
 * 3. The bank: an alert shows a strange payment at once, a low limit caps the damage. After the lock, because the fingerprint in the bank
 *    app needs it. The alerts first: that mission checks that it's the real app, or installs it.
 * 4. The back-up, before anything that needs a code they may have forgotten. Then the pincode of the simkaart, right before the first update:
 *    an update restarts the phone, and then it asks for both codes (Robbe, 30 December 2026).
 * 5. WhatsApp: ten easy minutes before the longest part.
 * 6. Where passwords live from now on, then the email: recovery details, a new password that is on paper before anything changes, and a
 *    second lock with its backup codes right after it.
 * 7. The computer, for who has one.
 */
export const FIRST_RUN: string[] = [
  'noodkaart',
  'oplichting',
  'herstel',
  'schermslot',
  'bank-meldingen',
  'bank-limieten',
  'back-up',
  'gsm-nummer',
  'updates',
  'whatsapp',
  'wachtwoorden',
  'email-wachtwoord',
  'email-slot',
  'computer',
];

/** Right after them; the rest follows room by room. */
const NEXT: string[] = ['computer-back-up'];

export const ORDER: string[] = [...new Set([...FIRST_RUN, ...NEXT, ...MISSIONS.map((m) => m.id)])];

/** The ones that matter most (FIRST_RUN) are done, or not needed for this person. */
export function firstRunDone(s: AppState): boolean {
  return FIRST_RUN.every((id) => isSettled(s, id));
}

/**
 * The one next mission shown on the home screen. A mission with only a skipped step left waits until the others are done:
 * those of FIRST_RUN at the end of that group, the rest at the very end.
 */
export function nextMission(s: AppState): Mission | undefined {
  const open = ORDER.map((id) => MISSIONS_BY_ID[id]).filter((m) => m && !isSettled(s, m.id));
  const first = open.filter((m) => FIRST_RUN.includes(m.id));
  const group = first.length ? first : open;
  return group.find((m) => !isAlmost(s, m)) ?? group[0];
}
