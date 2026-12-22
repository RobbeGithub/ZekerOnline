import { useEffect, useState } from 'preact/hooks';
import { APP_VERSION, FEEDBACK_EMAIL, FEEDBACK_ENDPOINT, SHOW_FEEDBACK } from '../config';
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
  /** 'iPhone' or 'Android-gsm': the phone type chosen in the app */
  platformLabel?: string;
}

const REASONS = ['Mijn scherm ziet er anders uit', 'Ik vind een knop of menu niet', 'Ik begrijp de uitleg niet', 'Iets anders'];

type Status = 'closed' | 'open' | 'sending' | 'sent' | 'failed';

/**
 * "Klopt iets niet, of is het onduidelijk?" One tap sends a short report by email to the makers.
 * Only what the person writes, plus which step and what kind of device. Never anything from the emergency card.
 */
export function StepFeedback(p: Props) {
  const [status, setStatus] = useState<Status>('closed');
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [who, setWho] = useState('');
  const [device, setDevice] = useState('');
  const [hint, setHint] = useState('');

  useEffect(() => {
    if (status === 'open' && !device) deviceSummary().then(setDevice);
  }, [status, device]);

  if (!SHOW_FEEDBACK) return null;

  const fields: [string, string][] = [
    ['Wat loopt er mis', reason || '(niet gekozen)'],
    ['Toelichting', note.trim() || '(niets geschreven)'],
    ['Opdracht', `${p.missionTitle} (${p.missionId})`],
    ['Stap', `${p.stepNumber} van ${p.stepTotal}: ${p.stepTitle}`],
    ...(p.choiceLabel ? ([['Keuze', p.choiceLabel]] as [string, string][]) : []),
    ...(p.platformLabel ? ([['Uitleg voor', p.platformLabel]] as [string, string][]) : []),
    ['Toestel', device || 'onbekend'],
    ['Versie ZekerOnline', APP_VERSION],
    ['Van', who.trim() || '(niet ingevuld)'],
  ];
  const plain = fields.map(([k, v]) => `${k}: ${v}`).join('\n');
  const subject = `ZekerOnline melding: ${p.missionTitle}, stap ${p.stepNumber}`;

  const send = async () => {
    if (!reason && !note.trim()) {
      setHint('Kies eerst wat er misloopt, of schrijf iets.');
      return;
    }
    setHint('');
    setStatus('sending');
    const body: Record<string, string> = { _subject: subject, _template: 'table', _captcha: 'false', _honey: '' };
    for (const [k, v] of fields) body[k] = v;
    const mail = who.match(/[^\s<>(),;]+@[^\s<>(),;]+\.[a-z]{2,}/i);
    if (mail) body._replyto = mail[0];
    try {
      const res = await fetch(FEEDBACK_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      setStatus(res.ok && String(data.success) === 'true' ? 'sent' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'closed') {
    return (
      <button type="button" class="feedback-toggle" onClick={() => setStatus('open')}>
        Klopt iets niet, of is het onduidelijk? Laat het ons weten.
      </button>
    );
  }

  if (status === 'sent') {
    return (
      <section class="card feedback" aria-live="polite">
        <div class="note good">
          <Icon name="check" size={22} />
          <span>Bedankt! Uw melding is verstuurd. U kunt gewoon verder met de opdracht.</span>
        </div>
        <button type="button" class="feedback-toggle" onClick={() => setStatus('closed')}>
          Sluiten
        </button>
      </section>
    );
  }

  return (
    <section class="card feedback" aria-label="Laat ons weten wat er misloopt">
      <h2 class="h3">Wat loopt er mis bij deze stap?</h2>
      <div class="choice-list" role="radiogroup" aria-label="Wat loopt er mis?">
        {REASONS.map((r) => (
          <button
            type="button"
            key={r}
            role="radio"
            aria-checked={reason === r}
            class={`choice small-choice${reason === r ? ' selected' : ''}`}
            onClick={() => { setReason(r); setHint(''); }}
          >
            <span>{r}</span>
            {reason === r && <Icon name="check" size={22} strokeWidth={2.4} />}
          </button>
        ))}
      </div>

      <label class="small-label" for="fb-note">
        <strong>Vertel er iets meer over</strong> (mag leeg blijven)
        <span class="muted small block">Bijvoorbeeld: welke woorden ziet u op uw scherm?</span>
      </label>
      <textarea id="fb-note" class="feedback-note" rows={3} value={note} onInput={(e) => setNote((e.target as HTMLTextAreaElement).value)} />

      <label class="small-label" for="fb-who">
        <strong>Uw naam of e-mailadres</strong> (mag leeg blijven)
        <span class="muted small block">Dan kunnen we u iets terugvragen.</span>
      </label>
      <input id="fb-who" class="feedback-note" type="text" autocomplete="off" value={who} onInput={(e) => setWho((e.target as HTMLInputElement).value)} />

      <div class="note tip">
        <Icon name="info" size={22} />
        <span>Schrijf hier nooit een wachtwoord, code of bankgegeven.</span>
      </div>

      <details class="feedback-details">
        <summary>Wat sturen we mee?</summary>
        <p class="small-label">
          Welke opdracht en stap dit is, en welk soort toestel, systeem en browser u gebruikt. Niets van uw noodkaart. Uw melding gaat per
          e-mail naar de makers van ZekerOnline, via de gratis doorstuurdienst FormSubmit.
        </p>
        <pre class="feedback-preview">{plain}</pre>
      </details>

      {hint && <p class="feedback-hint" role="alert">{hint}</p>}

      {status === 'failed' && (
        <div class="note warn" role="alert">
          <Icon name="alert" size={22} />
          <span>Uw melding is niet verstuurd. Heeft u internet? Probeer het nog eens.</span>
        </div>
      )}

      <button type="button" class="btn primary" onClick={send} disabled={status === 'sending'}>
        {status === 'sending' ? 'Bezig met versturen…' : status === 'failed' ? 'Probeer opnieuw' : 'Verstuur'}
      </button>
      {status === 'failed' && (
        <a class="btn secondary" href={`mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plain)}`}>
          Verstuur met uw mailapp
        </a>
      )}
      <button type="button" class="feedback-toggle" onClick={() => setStatus('closed')}>
        Annuleren
      </button>
    </section>
  );
}
