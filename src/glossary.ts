import { GLOSSARY, type GlossaryEntry } from './content/glossary';

export const GLOSSARY_BY_ID: Record<string, GlossaryEntry> = Object.fromEntries(GLOSSARY.map((g) => [g.id, g]));

const variantToId = new Map<string, string>();
for (const g of GLOSSARY) if (g.inline !== false) for (const v of g.match) variantToId.set(v.toLowerCase(), g.id);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Longest first, so "sim-pincode" wins over "sim". No lookbehind: older iPhones (iOS 15) don't support it.
const variants = [...variantToId.keys()].sort((a, b) => b.length - a.length).map(escape);
const RE = new RegExp(`(^|[^\\p{L}\\p{N}])(${variants.join('|')})(?=[^\\p{L}\\p{N}-]|$)`, 'giu');

export type Segment = string | { id: string; text: string };

/** Part of a web or email address, such as "safeonweb" in fraud.safeonweb.be: underlining half an address looks broken. */
function inAddress(text: string, start: number, end: number): boolean {
  return /^\.[a-z]/i.test(text.slice(end, end + 2)) || text[start - 1] === '@' || /[a-z0-9]\.$/i.test(text.slice(Math.max(0, start - 2), start));
}

/**
 * Splits a text into plain parts and glossary terms. `claim(id)` decides whether this occurrence
 * is underlined (only the first time a word appears on a screen).
 */
export function splitText(text: string, claim: (id: string) => boolean): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  RE.lastIndex = 0;
  for (let m = RE.exec(text); m; m = RE.exec(text)) {
    const start = m.index + m[1].length;
    const word = m[2];
    const id = variantToId.get(word.toLowerCase());
    if (inAddress(text, start, start + word.length)) continue;
    if (!id || !claim(id)) continue;
    if (start > last) out.push(text.slice(last, start));
    out.push({ id, text: word });
    last = start + word.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
