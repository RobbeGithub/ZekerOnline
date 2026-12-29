import { useState } from 'preact/hooks';
import type { Block } from '../content/types';
import { CARD_NUMBERS, NUMBERS } from '../content/numbers';
import { Icon } from './Icon';
import { useAppState } from '../storage';
import { withBank } from '../mybank';
import { BankApp, BankCall, CardForm, ContactsButton } from './BankBlocks';
import { SystemCheck } from './SystemCheck';
import { GText } from './Glossary';
import { MenuPath } from './MenuPath';

/** `helping`: on a helper's phone. The bank on that phone isn't the bank of the person who needs help. */
export function Blocks({ blocks, helping }: { blocks: Block[]; helping?: boolean }) {
  const { card } = useAppState();
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={withBank(b, helping ? null : card)} />
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p class="body"><GText text={block.text} /></p>;
    case 'path':
      // One tap per line: easier to follow, and long Dutch words can never run off the screen.
      return (
        <>
          <ol class="path" aria-label="Tik achtereenvolgens op">
            {block.items.map((item, i) => (
              <li key={i}>
                <span class="path-mark" aria-hidden="true">{i === 0 ? '•' : '↓'}</span>
                <strong>{item}</strong>
              </li>
            ))}
          </ol>
          {block.drawn && <MenuPath items={block.items} options={block.drawn === true ? undefined : block.drawn} />}
        </>
      );
    case 'tip':
      return (
        <div class="note tip">
          <Icon name="info" size={22} />
          <span><GText text={block.text} /></span>
        </div>
      );
    case 'warn':
      return (
        <div class="note warn">
          <Icon name="alert" size={22} />
          <span><GText text={block.text} /></span>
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
      return block.ordered ? (
        <ol class="bullets numbered">
          {block.items.map((item) => (
            <li key={item}><GText text={item} /></li>
          ))}
        </ol>
      ) : (
        <ul class="bullets">
          {block.items.map((item) => (
            <li key={item}><GText text={item} /></li>
          ))}
        </ul>
      );
    case 'letter':
      return <Letter title={block.title} text={block.text} />;
    case 'contacts':
      return <ContactsButton />;
    case 'bank-app':
      return <BankApp />;
    case 'bank-call':
      return <BankCall />;
    case 'system-check':
      return <SystemCheck />;
    case 'ok':
      return (
        <div class="note good">
          <Icon name="check" size={22} />
          <span>
            <strong>Gelukt als:</strong> <GText text={block.text} />
          </span>
        </div>
      );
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
            <GText text={explain} />
          </span>
        </div>
      )}
    </div>
  );
}

export function NumberList() {
  const items = CARD_NUMBERS;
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
