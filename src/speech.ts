/**
 * Read aloud with the device's own voice (Web Speech API). No extra service of ours is involved.
 * Note: on some computers the browser uses an online voice from Google or Microsoft; we prefer a voice
 * that runs on the device. Only explanation texts are read, never the emergency card.
 */

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

/** Best Dutch voice: Belgian first, a voice on the device first. null when there is no Dutch voice. */
export function pickVoice(): SpeechSynthesisVoice | null {
  if (!speechSupported()) return null;
  const voices = speechSynthesis.getVoices();
  const score = (v: SpeechSynthesisVoice) => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    if (!lang.startsWith('nl')) return -1;
    return (lang === 'nl-be' ? 4 : 2) + (v.localService ? 1 : 0);
  };
  const best = voices.filter((v) => score(v) >= 0).sort((a, b) => score(b) - score(a))[0];
  return best ?? null;
}

/** Voices load after the page; call back when they are there (at most a few seconds). */
export function whenVoicesReady(cb: () => void): () => void {
  if (!speechSupported()) return () => undefined;
  if (speechSynthesis.getVoices().length) {
    cb();
    return () => undefined;
  }
  const on = () => cb();
  speechSynthesis.addEventListener('voiceschanged', on);
  const t = setTimeout(cb, 2500);
  return () => {
    speechSynthesis.removeEventListener('voiceschanged', on);
    clearTimeout(t);
  };
}

const digits = (s: string) => (s.startsWith('+') ? 'plus ' : '') + s.replace(/\D/g, '').split('').join(' ');

/** Make a text sound right: phone numbers digit by digit, menu arrows as "dan", no quote marks. */
export function forSpeech(text: string): string {
  return text
    .replace(/\u00ad/g, '')
    .replace(/\*#06#/g, 'sterretje, hekje, nul, zes, hekje')
    .replace(/(\+?\d[\d ]{6,}\d)/g, (m) => m.split(' ').map(digits).join(', '))
    .replace(/[›→]/g, ', dan ')
    .replace(/[‘’“”"]/g, '')
    .replace(/(\S+)@(\S+)/g, (_m, a: string, b: string) => `${a} apenstaartje ${b.replace(/\./g, ' punt ')}`)
    .replace(/\b([a-z0-9-]+(?:\.[a-z0-9-]+)*)\.(be|com|eu)\b(\/\S*)?/gi, (_m, a: string, tld: string) => `${a.replace(/\./g, ' punt ')} punt ${tld}`)
    .replace(/\s+/g, ' ')
    .trim();
}

export interface ReadUnit {
  el: HTMLElement;
  text: string;
}

/** What to read on a screen, in reading order. Leaves out buttons, the feedback form and hidden parts. */
export function collectUnits(root: HTMLElement): ReadUnit[] {
  const selector = [
    '[data-read]',
    'h1',
    'h2',
    'p.body',
    '.note > span',
    'ul.bullets > li',
    'ol.bullets > li',
    'ul.needs > li',
    'ol.path',
    '.bubble',
    '.actions-list .action-title',
    '.actions-list .action-body > p',
  ].join(',');
  const skip = '.feedback, .term-sheet, nav, [data-noread], .switch, button';
  const units: ReadUnit[] = [];
  for (const el of Array.from(root.querySelectorAll<HTMLElement>(selector))) {
    if (el.closest(skip)) continue;
    if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
    // Don't read a container and then its children again.
    if (units.some((u) => u.el.contains(el) && u.el !== el)) continue;
    let text: string;
    if (el.matches('ol.path')) {
      const items = Array.from(el.querySelectorAll('li strong')).map((s) => s.textContent ?? '');
      text = `Tik achtereenvolgens op: ${items.join(', dan ')}.`;
    } else if (el.matches('.bubble') && !el.dataset.say) {
      const from = el.querySelector('.bubble-from')?.textContent ?? '';
      const msg = (el.textContent ?? '').replace(from, '');
      text = `Bericht van ${from}: ${msg} Is dit echt, of oplichting? Tik op uw antwoord.`;
    } else {
      // data-say: what to say when the text on screen doesn't work by ear (addresses side by side, a number in a button).
      text = el.dataset.say ?? el.textContent ?? '';
    }
    text = forSpeech(text);
    if (text) units.push({ el, text });
  }
  return units;
}
