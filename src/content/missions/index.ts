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
 * The fixed order of the first run, chosen so each step prepares the next:
 * 1. Safety net first: the emergency card (with the bank's real number) and a fixed place for reserve keys,
 *    BEFORE any mission creates passwords, PINs or backup codes that need to go somewhere.
 * 2. The scam rules: the biggest everyday risk, and nothing can go wrong.
 * 3. The phone itself: a lock first, then updates. An update restarts the phone, and then it asks for that code. The lock mission also
 *    practises going to another app and back, because it's the first one that needs it.
 * 4. Where passwords live from now on (the phone, the person's own password app, or the booklet), so the next one has a place to go.
 *    Then the email front door: recovery details, a new password that is on paper before anything changes, and a second lock with its
 *    backup codes right after it (they go into the envelope from step 1).
 * 5. The bank's safety nets, WhatsApp, and the SIM PIN.
 * After that, the rest follows room by room.
 */
export const FIRST_RUN: string[] = [
  'noodkaart',
  'herstel',
  'oplichting',
  'schermslot',
  // Before the first update, and before anything that needs a code she may have forgotten (Robbe, 29 December 2026).
  'back-up',
  'updates',
  'wachtwoorden',
  'email-wachtwoord',
  'email-slot',
  'bank-meldingen',
  'bank-limieten',
  'whatsapp',
  'gsm-nummer',
];

export const ORDER: string[] = [...FIRST_RUN, ...MISSIONS.map((m) => m.id).filter((id) => !FIRST_RUN.includes(id))];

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
