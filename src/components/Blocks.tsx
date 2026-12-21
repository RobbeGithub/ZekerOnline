import { useState } from 'preact/hooks';
import type { Block } from '../content/types';
import { NUMBERS } from '../content/numbers';
import { update, useAppState, type CardData } from '../storage';
import { Icon } from './Icon';

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p class="body">{block.text}</p>;
    case 'path':
      return (
        <p class="path">
          {block.items.map((item, i) => (
            <span key={i}>
              {i > 0 && <span class="path-sep" aria-hidden="true">{'›'}</span>}
              <strong>{item}</strong>
            </span>
          ))}
        </p>
      );
    case 'tip':
      return (
        <div class="note tip">
          <Icon name="info" size={22} />
          <span>{block.text}</span>
        </div>
      );
    case 'warn':
      return (
        <div class="note warn">
          <Icon name="alert" size={22} />
          <span>{block.text}</span>
        </div>
      );
    case 'example':
      return <Example {...block} />;
    case 'numbers':
      return <NumberList />;
    case 'card-form':
      return <CardForm />;
    case 'link': {
      const external = /^https?:/.test(block.href);
      return (
        <a class="btn secondary" href={block.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {block.label}
        </a>
      );
    }
    case 'list':
      return (
        <ul class="bullets">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'letter':
      return <Letter title={block.title} text={block.text} />;
  }
}

function Letter({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied('yes');
    } catch {
      setCopied('no');
    }
  };
  return (
    <div class="letter">
      <div class="h3">{title}</div>
      <pre class="letter-text">{text}</pre>
      <button type="button" class="btn secondary" onClick={copy}>
        Kopieer deze brief
      </button>
      {copied === 'yes' && <p class="muted" role="status">Gekopieerd. Plak de brief in een nieuwe e-mail.</p>}
      {copied === 'no' && <p class="muted" role="status">Kopiëren lukt hier niet. Houd uw vinger op de tekst om hem te selecteren.</p>}
    </div>
  );
}

function Example({ from, message, answer, explain }: { from: string; message: string; answer: 'scam' | 'real'; explain: string }) {
  const [guess, setGuess] = useState<'scam' | 'real' | null>(null);
  const right = guess === answer;
  return (
    <div class="example">
      <div class="bubble">
        <div class="bubble-from">{from}</div>
        <div>{message}</div>
      </div>
      {guess === null ? (
        <div class="two-buttons">
          <button type="button" class="btn secondary" onClick={() => setGuess('real')}>Echt</button>
          <button type="button" class="btn secondary" onClick={() => setGuess('scam')}>Oplichting</button>
        </div>
      ) : (
        <div class={`note ${right ? 'good' : 'warn'}`} role="status">
          <Icon name={right ? 'check' : 'info'} size={22} />
          <span>
            <strong>{right ? 'Goed gezien. ' : 'Bijna. '}</strong>
            {answer === 'scam' ? 'Dit is oplichting. ' : 'Dit is waarschijnlijk echt. '}
            {explain}
          </span>
        </div>
      )}
    </div>
  );
}

export function NumberList() {
  const items = [NUMBERS.fraudstop, NUMBERS.emergency, NUMBERS.police, NUMBERS.docstop, NUMBERS.digibank];
  return (
    <ul class="numbers">
      {items.map((n) => (
        <li key={n.value}>
          <a class="number" href={`tel:${n.tel}`}>
            <span class="number-label">{n.label}</span>
            <span class="number-value">{n.value}</span>
          </a>
          <span class="number-note">{n.note}</span>
        </li>
      ))}
      <li>
        <a class="number" href={`mailto:${NUMBERS.safeonweb.mail}`}>
          <span class="number-label">{NUMBERS.safeonweb.label}</span>
          <span class="number-value small">{NUMBERS.safeonweb.value}</span>
        </a>
        <span class="number-note">{NUMBERS.safeonweb.note}</span>
      </li>
    </ul>
  );
}

const FIELDS: { key: keyof CardData; label: string; hint?: string; type: 'text' | 'tel' }[] = [
  { key: 'bankName', label: 'Naam van uw bank', type: 'text' },
  { key: 'bankPhone', label: 'Fraudenummer van uw bank', hint: 'Staat op de achterkant van uw bankkaart of op de website van uw bank.', type: 'tel' },
  { key: 'helperName', label: 'Iemand die u vertrouwt', hint: 'Bijvoorbeeld uw dochter, zoon of buur.', type: 'text' },
  { key: 'helperPhone', label: 'Telefoonnummer van die persoon', type: 'tel' },
];

function CardForm() {
  const s = useAppState();
  return (
    <div class="form">
      {FIELDS.map((f) => (
        <label key={f.key} class="field">
          <span class="field-label">{f.label}</span>
          {f.hint && <span class="field-hint">{f.hint}</span>}
          <input
            type={f.type}
            inputMode={f.type === 'tel' ? 'tel' : 'text'}
            autocomplete="off"
            value={s.card[f.key]}
            onInput={(e) => {
              const value = (e.currentTarget as HTMLInputElement).value;
              update((st) => ({ ...st, card: { ...st.card, [f.key]: value } }));
            }}
          />
        </label>
      ))}
    </div>
  );
}
