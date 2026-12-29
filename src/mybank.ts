/**
 * The person's own bank in the texts, so that a customer of Belfius doesn't read about KBC.
 * In a mission: "{bank}" is its name, "{bankcontact}" the name of its number in the contacts.
 */
import { OTHER_BANK, bankById } from './content/banks';
import { providerById } from './content/providers';
import type { Block } from './content/types';
import type { CardData } from './storage';

export function ownBankName(card: CardData | null): string {
  return (card && (bankById(card.bankId)?.name ?? (card.bankId === OTHER_BANK ? card.bankName.trim() : ''))) || 'Mijn bank';
}

/**
 * What the bank's number is called in the person's contacts, on screen and on paper.
 * - Not "(echt)": scammers can show the bank's own number, and then this name appears during their call (29 December 2026).
 * - Not "Belfius fraude": that reads as if the caller is a fraud, also when it's really the bank (Robbe, 29 December 2026).
 * - "zelf bellen" works for both: hang up, and call this number.
 * Another bank: people fill in any number of that bank, so it isn't called a "fraudelijn".
 */
export function bankContactName(card: CardData | null, when = ''): string {
  const line = card && bankById(card.bankId) ? ' fraudelijn' : '';
  return `${ownBankName(card)}${line}${when && ` ${when}`}: zelf bellen`;
}

/** The person's mobile provider, with the number to have the simkaart blocked. null: nothing filled in. */
export function ownProvider(card: CardData): { name: string; phone: string; always?: boolean; abroad?: string } | null {
  const p = providerById(card.providerId);
  if (p) return { name: p.name, phone: p.lost, always: p.always, abroad: p.abroad };
  const [name, phone] = [card.providerName.trim(), card.providerPhone.trim()];
  return name || phone ? { name: name || 'uw provider', phone } : null;
}

/** A bank is chosen, and there is a number to call. */
export function hasBank(card: CardData): boolean {
  return Boolean(bankById(card.bankId)) || (card.bankId === OTHER_BANK && card.bankPhone.trim() !== '');
}

/** `card`: null on a helper's phone, because the bank on that phone is the helper's own. */
export function withBank(block: Block, card: CardData | null): Block {
  const fill = (t: string) => t.replace(/\{bank\}/g, () => ownBankName(card)).replace(/\{bankcontact\}/g, () => bankContactName(card));
  if (block.type === 'p') return { ...block, text: fill(block.text) };
  if (block.type === 'example') return { ...block, from: fill(block.from), message: fill(block.message) };
  return block;
}
