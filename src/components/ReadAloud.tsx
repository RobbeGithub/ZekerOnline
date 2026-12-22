import { useEffect, useRef, useState } from 'preact/hooks';
import { collectUnits, pickVoice, speechSupported, whenVoicesReady } from '../speech';
import { useAppState } from '../storage';
import { Icon } from './Icon';

/**
 * "Lees voor": reads the screen it sits on, part by part, and marks the part being read.
 * Hidden when the device has no Dutch voice.
 */
export function ReadAloud({ label = 'Lees voor' }: { label?: string }) {
  const { readRate } = useAppState();
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [reading, setReading] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const current = useRef<HTMLElement | null>(null);
  // Each start gets a number; events from an earlier, cancelled reading are ignored.
  const session = useRef(0);

  useEffect(() => whenVoicesReady(() => setVoice(pickVoice())), []);

  const mark = (el: HTMLElement | null) => {
    current.current?.classList.remove('reading');
    current.current = el;
    if (el) {
      el.classList.add('reading');
      const r = el.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight - 120) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  };

  const stop = () => {
    session.current++;
    if (speechSupported()) speechSynthesis.cancel();
    mark(null);
    setReading(false);
  };

  // Stop when the screen changes or this button disappears.
  useEffect(() => {
    window.addEventListener('hashchange', stop);
    return () => {
      window.removeEventListener('hashchange', stop);
      stop();
    };
  }, []);

  if (!speechSupported() || !voice) return null;

  const start = () => {
    const root = button.current?.closest('main') as HTMLElement | null;
    if (!root) return;
    const units = collectUnits(root);
    if (!units.length) return;
    speechSynthesis.cancel();
    const id = ++session.current;
    const mine = () => session.current === id;
    setReading(true);
    units.forEach((u, i) => {
      const utter = new SpeechSynthesisUtterance(u.text);
      utter.voice = voice;
      utter.lang = voice.lang;
      utter.rate = readRate === 'slow' ? 0.75 : 0.95;
      utter.onstart = () => mine() && mark(u.el);
      if (i === units.length - 1) {
        utter.onend = () => {
          if (!mine()) return;
          mark(null);
          setReading(false);
        };
      }
      utter.onerror = () => {
        if (!mine()) return;
        mark(null);
        setReading(false);
      };
      speechSynthesis.speak(utter);
    });
  };

  return (
    <button ref={button} type="button" class={`read-aloud${reading ? ' on' : ''}`} onClick={reading ? stop : start} aria-pressed={reading}>
      <Icon name={reading ? 'stop' : 'speaker'} size={22} strokeWidth={2} />
      {reading ? 'Stop met voorlezen' : label}
    </button>
  );
}
