import { FRAUD_FORM } from './numbers';
import type { Block } from './types';

/** The blocks that explain Safeonweb's form, after a first sentence that says what to report in this mission. */
export function fraudForm(lead: string): Block[] {
  return [
    { type: 'p', text: `${lead} ${FRAUD_FORM.how}` },
    { type: 'warn', text: `Het formulier vraagt ook een rekeningnummer en een kaartnummer: die van de oplichter. ${FRAUD_FORM.never}` },
    { type: 'link', label: FRAUD_FORM.button, href: FRAUD_FORM.href },
    { type: 'p', text: FRAUD_FORM.police },
  ];
}
