import { useEffect, useState } from 'preact/hooks';
import { APP_VERSION, FEEDBACK_EMAIL, FEEDBACK_GITHUB, SHOW_FEEDBACK } from '../config';
import { deviceSummary } from '../device';
import { Icon } from './Icon';

interface Props {
  missionId: string;
  missionTitle: string;
  stepNumber: number;
  stepTotal: number;
  stepTitle: string;
  /** e.g. 'Gmail' or 'Windows', when the mission asked for a choice */
  choiceLabel?: string;
  /** 'iPhone' or 'Android-gsm': the explanation that was shown */
  platformLabel?: string;
}

/**
 * "Klopt deze stap niet met uw scherm?" A ready-made report the tester sends themselves.
 * Nothing leaves the phone unless the tester picks an app in the share menu, mails it or opens GitHub.
 */
export function StepFeedback(p: Props) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [device, setDevice] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open && !device) deviceSummary().then(setDevice);
  }, [open, device]);

  if (!SHOW_FEEDBACK) return null;

  const stepLine = `Stap ${p.stepNumber} van ${p.stepTotal}: ${p.stepTitle}`;
  const lines = [
    'ZekerOnline: uitleg klopt niet met mijn scherm',
    `Opdracht: ${p.missionTitle} (${p.missionId})`,
    stepLine,
    p.choiceLabel ? `Keuze: ${p.choiceLabel}` : '',
    p.platformLabel ? `Uitleg voor: ${p.platformLabel}` : '',
    `Toestel: ${device || '…'}`,
    `Versie ZekerOnline: ${APP_VERSION}`,
    '',
    `Wat ik anders zie: ${note.trim() || '(nog niets ingevuld)'}`,
  ].filter((l, i) => l !== '' || i === 7);
  const text = lines.join('\n');

  const githubUrl = (() => {
    const q = new URLSearchParams({
      template: 'uitleg-klopt-niet.yml',
      title: `[Uitleg] ${p.missionTitle}, stap ${p.stepNumber}`,
      missie: 'Iets anders',
      stap: `${stepLine} (${p.missionId})`,
      toestel: device,
      wat: `${note.trim()}\n\n---\n${text}`,
    });
    return `${FEEDBACK_GITHUB}?${q.toString()}`;
  })();

  const share = async () => {
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> };
    if (nav.share) {
      try {
        await nav.share({ title: 'ZekerOnline: uitleg klopt niet', text });
        return;
      } catch (e) {
        if ((e as DOMException).name === 'AbortError') return;
      }
    }
    await copy();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      /* the text is visible on screen; people can select it */
    }
  };

  if (!open) {
    return (
      <button type="button" class="feedback-toggle" onClick={() => setOpen(true)}>
        Klopt deze stap niet met uw scherm? Meld het.
      </button>
    );
  }

  return (
    <section class="card feedback" aria-label="Meld een probleem met deze stap">
      <h2 class="h3">Meld het aan de makers</h2>
      <label class="small-label" for="fb-note">
        Wat ziet u anders? Bijvoorbeeld: welke woorden staan er op uw scherm? (mag leeg blijven)
      </label>
      <textarea id="fb-note" class="feedback-note" rows={3} value={note} onInput={(e) => setNote((e.target as HTMLTextAreaElement).value)} />
      <p class="small-label">Dit wordt verstuurd, en niets anders:</p>
      <pre class="feedback-preview">{text}</pre>
      <div class="note warn">
        <Icon name="alert" size={22} />
        <span>Zet er nooit een wachtwoord, code of bankgegeven in. Er gaat niets vanzelf weg: u kiest zelf hoe u het verstuurt.</span>
      </div>
      <p class="muted small">Tip: maak ook een schermafbeelding van uw scherm, en stuur die mee.</p>
      <button type="button" class="btn primary" onClick={share}>
        Versturen via WhatsApp, mail of sms
      </button>
      {FEEDBACK_EMAIL && (
        <a class="btn secondary" href={`mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent('ZekerOnline: uitleg klopt niet')}&body=${encodeURIComponent(text)}`}>
          Versturen per mail
        </a>
      )}
      <button type="button" class="btn secondary" onClick={copy}>
        {copied ? 'Gekopieerd' : 'Kopieer de tekst'}
      </button>
      <a class="btn secondary quiet" href={githubUrl} target="_blank" rel="noopener">
        Melden op GitHub (voor wie een account heeft)
      </a>
      <button type="button" class="feedback-toggle" onClick={() => setOpen(false)}>
        Sluiten
      </button>
    </section>
  );
}
