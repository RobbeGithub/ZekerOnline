/** "{bank}" in a mission text becomes the person's own bank, so that a customer of Belfius doesn't read about KBC. */
import { OTHER_BANK, bankById } from './content/banks';
import type { Block } from './content/types';
import type { CardData } from './storage';

/** When no bank is known, and always on a helper's phone: the bank on that card is the helper's own. */
export const SOME_BANK = 'Mijn bank';

export function ownBankName(card: CardData): string {
  return bankById(card.bankId)?.name ?? ((card.bankId === OTHER_BANK && card.bankName.trim()) || SOME_BANK);
}

/** A bank is chosen, and there is a number to call. */
export function hasBank(card: CardData): boolean {
  return Boolean(bankById(card.bankId)) || (card.bankId === OTHER_BANK && card.bankPhone.trim() !== '');
}

export function withBank(block: Block, name: string): Block {
  const fill = (t: string) => t.replace(/\{bank\}/g, () => name);
  if (block.type === 'p') return { ...block, text: fill(block.text) };
  if (block.type === 'example') return { ...block, from: fill(block.from), message: fill(block.message) };
  return block;
}
