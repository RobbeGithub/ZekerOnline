/**
 * Builds a contacts file (vCard 3.0) on the phone itself, so people can add Fraudstop, their bank's fraud line
 * and their trusted person with one tap. Nothing is sent anywhere.
 */
export interface Contact {
  name: string;
  tel: string;
  /** The number as people write it, for the screen. */
  shown: string;
  note?: string;
}

function esc(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

export function buildVCard(contacts: Contact[]): string {
  return contacts
    .map((c) =>
      [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${esc(c.name)}`,
        `N:${esc(c.name)};;;;`,
        `TEL;TYPE=VOICE:${c.tel}`,
        c.note ? `NOTE:${esc(c.note)}` : '',
        'END:VCARD',
      ]
        .filter(Boolean)
        .join('\r\n'),
    )
    .join('\r\n');
}

export function downloadVCard(contacts: Contact[], filename = 'Noodnummers.vcf'): void {
  const blob = new Blob([buildVCard(contacts)], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
