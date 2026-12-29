/**
 * Belgian mobile providers: the number to have a simkaart blocked when a phone is lost or stolen.
 *
 * Which names: the list of the regulator BIPT (bipt.be, "Lijst van de mobiele operatoren", 6 November 2026), without the small ones and those
 * that mostly work in French. Left out because we found two different numbers: Carrefour Mobile. Everyone else chooses "Een andere provider".
 *
 * Numbers: only from the provider's own site, read on 29 December 2026. It's the number that works from any other phone, not the short one
 * (1963, 1976, 1999 …) that only works with a simkaart of the same provider.
 * - Proximus: contact page; it also says that a simkaart is blocked day and night. Number from abroad: same page.
 * - Orange: page about a lost simkaart ("24u op 24 en 7 dagen op 7"). hey!: same number, "op elk moment", only for blocking.
 * - BASE: contact details on its support page. The older 0486 19 19 99 still works too, and is the number from abroad.
 * - Telenet: page about a lost phone. edpnet: its own article "Ik heb mijn gsm verloren".
 * - DIGI: customer service, which blocks the simkaart according to its FAQ. Scarlet and yoin: customer service.
 * - JIM Mobile, Mobile Vikings, Neibo: contact page or help page. Lycamobile: its page about a lost simkaart, and its privacy policy.
 *
 * RECHECK every few months, together with the banks (see TESTING.md).
 */
export interface Provider {
  id: string;
  name: string;
  /** To have the simkaart blocked, from any phone in Belgium. */
  lost: string;
  /** The provider says itself that this works day and night. */
  always?: true;
  /** Only when the number above doesn't work from abroad (0800). */
  abroad?: string;
  site: string;
}

export const PROVIDERS: Provider[] = [
  { id: 'base', name: 'BASE', lost: '0800 66 311', abroad: '+32 486 19 19 99', site: 'base.be' },
  { id: 'digi', name: 'DIGI', lost: '02 870 41 41', site: 'digi-belgium.be' },
  { id: 'edpnet', name: 'edpnet', lost: '03 265 67 00', site: 'edpnet.be' },
  { id: 'hey', name: 'hey!', lost: '0800 95 95 5', always: true, site: 'heytelecom.be' },
  { id: 'jim', name: 'JIM Mobile', lost: '0456 19 19 84', site: 'jimmobile.be' },
  { id: 'lycamobile', name: 'Lycamobile', lost: '0800 49 811', abroad: '+32 466 00 19 76', site: 'lycamobile.be' },
  { id: 'mobilevikings', name: 'Mobile Vikings', lost: '0456 19 19 76', site: 'mobilevikings.be' },
  { id: 'neibo', name: 'Neibo', lost: '0490 46 19 89', site: 'neibo.be' },
  { id: 'orange', name: 'Orange', lost: '0800 95 95 5', always: true, abroad: '+32 495 95 95 00', site: 'orange.be' },
  { id: 'proximus', name: 'Proximus', lost: '0800 22 800', always: true, abroad: '+32 475 15 60 00', site: 'proximus.be' },
  { id: 'scarlet', name: 'Scarlet', lost: '02 275 27 27', site: 'scarlet.be' },
  { id: 'telenet', name: 'Telenet', lost: '015 66 66 66', site: 'telenet.be' },
  { id: 'yoin', name: 'yoin', lost: '078 48 61 11', site: 'yoin.be' },
];

export const OTHER_PROVIDER = 'andere';

export function providerById(id: string | undefined): Provider | undefined {
  return PROVIDERS.find((p) => p.id === id);
}

/** For a `tel:` link. A free 0800 number is dialled as it is: with +32 in front it doesn't work everywhere. */
export function providerTel(number: string): string {
  const digits = number.replace(/[^0-9+]/g, '');
  if (digits.startsWith('+') || digits.startsWith('0800')) return digits;
  if (digits.startsWith('00')) return `+${digits.slice(2)}`;
  return digits.startsWith('0') ? `+32${digits.slice(1)}` : digits;
}
