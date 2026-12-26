import { longDate } from '../checkup';

/**
 * Where each mission's explanation comes from, and when it was last checked. Shown on the first screen of a mission and on paper.
 *
 * Rules:
 * - `from`: only what was really used: the maker's own help page, an official site, or an independent guide. A sender's name, no link.
 * - `checked`: the day someone last compared the mission with those sources. Leave it out when nobody wrote it down.
 * - `open`: what isn't confirmed yet. Be honest: a missing check is no shame, a hidden one is.
 * - Nothing checked at all? Then `from` is empty, and the app says that it's general advice.
 * A real phone is something else: that is `checkedOn` on the mission itself.
 * `npm run check:sources` guards this, and names the missions whose check is more than six months old.
 */
export interface MissionSource {
  from: string[];
  checked?: string;
  /** Completes "Nog niet nagekeken: …". */
  open?: string;
}

export const SOURCES: Record<string, MissionSource> = {
  // Voordeur
  'email-wachtwoord': { from: ['Google', 'Apple'], checked: '2026-12-24', open: 'de menu’s van Outlook.' },
  wachtwoorden: { from: ['Google', 'Apple', 'Samsung', 'Microsoft', 'OnePlus', 'iCreate'], checked: '2026-12-24', open: 'hoe de stappen eruitzien in Samsung Pass, en hoe de instellingen op andere merken heten.' },
  'email-slot': { from: ['Google', 'Apple'], checked: '2026-12-24', open: 'de menu’s van Outlook en Microsoft Authenticator.' },
  'email-controle': { from: ['Google', 'Apple'], checked: '2026-12-23', open: 'de menu’s van Outlook, en waar u ziet of uw mails doorgestuurd worden.' },
  hoofdaccount: { from: ['Apple', 'Google'], checked: '2026-12-23' },
  'gsm-nummer': { from: ['Apple'], checked: '2026-12-23', open: 'waar u op een Android-gsm de pincode van uw simkaart aanzet.' },
  lekken: { from: ['de Europese Commissie', 'Google', 'Apple'], checked: '2026-12-24', open: 'de knoppen van haveibeenpwned.com.' },
  // Ramen
  updates: { from: ['Apple', 'Google'], checked: '2026-12-23' },
  schermslot: { from: ['Google', 'iCulture', 'iCreate'], checked: '2026-12-24', open: 'de menu’s voor het slot zelf op een iPhone en een Samsung, en waar u op een Samsung de tekst van berichten verbergt.' },
  'toestel-kwijt': { from: ['Apple', 'Google'], checked: '2026-12-23' },
  'apps-opruimen': { from: ['Apple', 'Google', 'Samsung', 'OnePlus'], checked: '2026-12-23' },
  computer: { from: ['Microsoft'], checked: '2026-12-21', open: 'de menu’s van Windows en Mac.' },
  browser: { from: ['Apple', 'Safeonweb'], checked: '2026-12-23', open: 'de menu’s van Chrome en Edge.' },
  wifi: { from: ['Safeonweb', 'Proximus', 'CallMePower'], checked: '2026-12-26', open: 'waar u bij uw provider een gastnetwerk aanzet, en of de provider uw modem altijd zelf bijwerkt.' },
  'slimme-toestellen': { from: ['Safeonweb', 'Besafe (de federale overheid)'], checked: '2026-12-26', open: 'de menu’s van uw toestellen. Die verschillen per merk.' },
  'toestel-weg': { from: ['Apple', 'Microsoft', 'Google', 'Motorola'], checked: '2026-12-24', open: 'de menu’s op een Samsung.' },
  // Kluis
  'bank-meldingen': { from: ['Wikifin', 'Google', 'Samsung'], checked: '2026-12-24', open: 'de menu’s van uw bankapp. Die verschillen per bank.' },
  'bank-limieten': { from: ['Febelfin', 'BNP Paribas Fortis', 'Belfius', 'KBC', 'ING', 'Argenta'], checked: '2026-12-26', open: 'de menu’s van uw bankapp. Die verschillen per bank.' },
  naamcheck: { from: ['Febelfin', 'KBC', 'Test Aankoop'], checked: '2026-12-24' },
  betaalapps: { from: ['Bancontact'], checked: '2026-12-22', open: 'de menu’s van PayPal.' },
  // Brievenbus
  oplichting: { from: ['de Europese Bankautoriteit', 'KBC', 'BNP Paribas Fortis'], checked: '2026-12-24' },
  whatsapp: { from: ['WhatsApp'], checked: '2026-12-23', open: 'waar de instellingen staan in de nieuwste versie op een iPhone.' },
  'sms-oproepen': { from: ['Apple', 'Safeonweb', 'de Vlaamse overheid'], checked: '2026-12-24', open: 'de menu’s van Berichten en Telefoon op een Android-gsm.' },
  // Woonkamer
  facebook: { from: ['Meta', 'Offlimits', 'de Consumentenbond', 'VRT NWS'], checked: '2026-12-26', open: 'de namen in de privacycontrole, en waar u de herstelcodes vindt.' },
  'sociale-media': { from: ['LinkedIn'], checked: '2026-12-23', open: 'de menu’s van Instagram en TikTok.' },
  tweedehands: { from: ['Safeonweb'], checked: '2026-12-24' },
  delen: { from: ['de politie', 'Mediawijs', 'iCreate'], checked: '2026-12-26', open: 'of de knop ‘Weergeven als’ op Facebook nog zo heet.' },
  // Bureau
  'ai-apps': { from: ['Anthropic', 'Mistral'], checked: '2026-12-22', open: 'de menu’s van ChatGPT, Gemini en Copilot.' },
  'foto-cloud': { from: ['Google'], checked: '2026-12-23', open: 'de menu’s van Foto’s op een iPhone.' },
  locatie: { from: ['Apple', 'Google'], checked: '2026-12-23' },
  // Kast met papieren (id gemeentehuis)
  itsme: { from: ['itsme', 'MyGov.be', 'de Vlaamse overheid', 'Test Aankoop'], checked: '2026-12-24', open: 'waar u in itsme uw code verandert.' },
  overheid: { from: ['My eBox', 'de FOD Financiën', 'de Vlaamse overheid'], checked: '2026-12-22', open: 'waar u in My eBox uw e-mailadres invult.' },
  eid: { from: ['de FOD Binnenlandse Zaken', 'de Vlaamse overheid'], checked: '2026-12-24' },
  // Zolder
  'oude-accounts': { from: ['Google'], checked: '2026-12-23', open: 'waar u op een iPhone de lijst ‘Inloggen met Apple’ vindt.' },
  gdpr: { from: ['de Europese privacywet (AVG)'] },
  'zoek-uzelf': { from: ['Google', 'de Vlaamse overheid'], checked: '2026-12-21', open: 'de knoppen voor spam in Gmail, Outlook en iPhone Mail.' },
  // Noodkit
  noodkaart: { from: ['Febelfin', 'de politie', 'Card Stop', 'de Vlaamse overheid'], checked: '2026-12-24' },
  herstel: { from: ['Safeonweb'], checked: '2026-12-26' },
  'back-up': { from: ['Apple', 'Google'], checked: '2026-12-23', open: 'de menu’s van de WhatsApp-back-up.' },
  nalatenschap: { from: ['Apple'], checked: '2026-12-23', open: 'de menu’s van Google en Facebook.' },
  verzekering: { from: ['Ombudsfin'], checked: '2026-12-21' },
};

/** What the screen and the paper say about it. Whole sentences. */
export function sourceLines(missionId: string): string[] {
  const s = SOURCES[missionId];
  if (!s) return [];
  const names = s.from.length > 1 ? `${s.from.slice(0, -1).join(', ')} en ${s.from[s.from.length - 1]}` : s.from[0];
  return [
    names ? `Voor deze uitleg gebruikten we informatie van ${names}.` : 'Dit is algemeen advies. We keken het nog niet na bij een officiële bron.',
    ...(s.checked ? [`Laatst nagekeken op ${longDate(s.checked)}.`] : []),
    ...(s.open ? [`Nog niet nagekeken: ${s.open}`] : []),
  ];
}
