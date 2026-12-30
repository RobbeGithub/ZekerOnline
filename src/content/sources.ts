import { longDate } from '../checkup';

/**
 * Where each mission's explanation comes from, and when it was last checked. Shown on the first screen of a mission and on paper.
 *
 * Rules:
 * - `from`: only what was really used: the maker's own help page, an official site, or an independent guide. A sender's name, no link.
 * - `checked`: the day someone last compared the mission with those sources. Leave it out when nobody wrote it down.
 * - Not everything confirmed? Don't show that here (Robbe, 26 December 2026): write it in the project document
 *   `claude/to-confirm.md`. Text that could do harm when it's wrong stays out of the app until it's confirmed.
 * - Nothing checked at all? Then `from` is empty, and the app says that it's general advice.
 * A real phone is something else: that is `checkedOn` on the mission itself.
 * `npm run check:sources` guards this, and names the missions whose check is more than six months old.
 */
export interface MissionSource {
  from: string[];
  checked?: string;
}

export const SOURCES: Record<string, MissionSource> = {
  // Voordeur
  'email-wachtwoord': { from: ['Google', 'Apple', 'Microsoft', 'Androidworld'], checked: '2026-12-27' },
  wachtwoorden: { from: ['Google', 'Apple', 'Samsung', 'Microsoft', 'OnePlus', 'iCreate', 'Bitwarden', 'Keeper', '1Password'], checked: '2026-12-29' },
  'email-slot': { from: ['Google', 'Apple', 'Microsoft'], checked: '2026-12-27' },
  'email-controle': { from: ['Google', 'Apple', 'Microsoft'], checked: '2026-12-27' },
  hoofdaccount: { from: ['Apple', 'Google'], checked: '2026-12-23' },
  'gsm-nummer': { from: ['Apple', 'Samsung', 'Androidworld', 'het forum van Samsung', 'BASE', 'Mobile Vikings'], checked: '2026-12-29' },
  lekken: { from: ['de Europese Commissie', 'de FOD Financiën', 'Google', 'Apple'], checked: '2026-12-24' },
  // Ramen
  updates: { from: ['Apple', 'Google', 'Samsung', 'OnePlus'], checked: '2026-12-30' },
  schermslot: { from: ['Google', 'Apple', 'Samsung', 'OnePlus', 'iCulture', 'iCreate'], checked: '2026-12-30' },
  'toestel-kwijt': { from: ['Apple', 'Google'], checked: '2026-12-23' },
  'apps-opruimen': { from: ['Apple', 'Google', 'Samsung', 'OnePlus'], checked: '2026-12-27' },
  computer: { from: ['Microsoft', 'Apple'], checked: '2026-12-27' },
  browser: { from: ['Google', 'Microsoft', 'Apple', 'Safeonweb'], checked: '2026-12-27' },
  wifi: { from: ['Safeonweb', 'Proximus', 'CallMePower'], checked: '2026-12-26' },
  'slimme-toestellen': { from: ['Safeonweb', 'Besafe (de federale overheid)'], checked: '2026-12-26' },
  'toestel-weg': { from: ['Apple', 'Microsoft', 'Google', 'Samsung', 'Motorola'], checked: '2026-12-27' },
  // Kluis
  'bank-meldingen': { from: ['Google', 'Samsung', 'de App Store', 'de Play Store'], checked: '2026-12-24' },
  'bank-controle': { from: ['Wikifin', 'BNP Paribas Fortis', 'ING', 'KBC', 'CBC'], checked: '2026-12-26' },
  'bank-limieten': { from: ['Febelfin', 'BNP Paribas Fortis', 'Belfius', 'KBC', 'ING', 'Argenta'], checked: '2026-12-26' },
  naamcheck: { from: ['Febelfin', 'KBC', 'Test Aankoop'], checked: '2026-12-24' },
  betaalapps: { from: ['Bancontact'], checked: '2026-12-22' },
  // Brievenbus
  oplichting: { from: ['de Europese Bankautoriteit', 'Febelfin', 'de FSMA', 'KBC', 'BNP Paribas Fortis', 'Norton', 'VRT NWS'], checked: '2026-12-30' },
  whatsapp: { from: ['WhatsApp'], checked: '2026-12-23' },
  'sms-oproepen': { from: ['Apple', 'Safeonweb', 'de Vlaamse overheid'], checked: '2026-12-24' },
  // Woonkamer
  facebook: { from: ['Meta', 'Offlimits', 'de Consumentenbond', 'VRT NWS'], checked: '2026-12-26' },
  'sociale-media': { from: ['LinkedIn'], checked: '2026-12-23' },
  tweedehands: { from: ['Safeonweb'], checked: '2026-12-24' },
  delen: { from: ['de politie', 'Mediawijs', 'iCreate'], checked: '2026-12-26' },
  // Bureau
  'ai-apps': { from: ['Anthropic', 'Mistral', 'OpenAI', 'Microsoft'], checked: '2026-12-22' },
  'foto-cloud': { from: ['Google', 'iCulture', 'iCreate'], checked: '2026-12-23' },
  locatie: { from: ['Apple', 'Google'], checked: '2026-12-23' },
  // Kast met papieren (id gemeentehuis)
  itsme: { from: ['itsme', 'MyGov.be', 'de Vlaamse overheid', 'Test Aankoop'], checked: '2026-12-24' },
  overheid: { from: ['My eBox', 'de FOD Financiën', 'de Vlaamse overheid'], checked: '2026-12-22' },
  eid: { from: ['de FOD Binnenlandse Zaken', 'de Vlaamse overheid'], checked: '2026-12-24' },
  // Zolder
  'oude-accounts': { from: ['Google'], checked: '2026-12-23' },
  gdpr: { from: ['de Gegevensbeschermingsautoriteit', 'de Europese privacywet (AVG)'], checked: '2026-12-26' },
  'zoek-uzelf': { from: ['Google', 'de Vlaamse overheid'], checked: '2026-12-21' },
  // Noodkit
  noodkaart: { from: ['Febelfin', 'de politie', 'Card Stop', 'de Vlaamse overheid', 'de websites van de providers'], checked: '2026-12-24' },
  herstel: { from: ['Safeonweb', 'Wikifin'], checked: '2026-12-26' },
  'back-up': { from: ['Apple', 'Google'], checked: '2026-12-30' },
  'computer-back-up': { from: ['Microsoft', 'Apple', 'Coolblue', 'ID.nl', 'iCreate'], checked: '2026-12-30' },
  nalatenschap: { from: ['Apple'], checked: '2026-12-23' },
  verzekering: { from: ['Ombudsfin'], checked: '2026-12-21' },
};

/** What the screen and the paper say about it. Whole sentences. */
export function sourceLines(missionId: string): string[] {
  const s = SOURCES[missionId];
  if (!s) return [];
  const names = s.from.length > 1 ? `${s.from.slice(0, -1).join(', ')} en ${s.from[s.from.length - 1]}` : s.from[0];
  return [
    names ? `Voor deze uitleg gebruikten we informatie van ${names}.` : 'Dit is algemeen advies.',
    ...(s.checked ? [`Laatst nagekeken op ${longDate(s.checked)}.`] : []),
  ];
}
