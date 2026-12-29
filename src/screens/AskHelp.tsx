import { useState } from 'preact/hooks';
import { NUMBERS } from '../content/numbers';
import { MISSIONS_BY_ID } from '../content/missions';
import { choiceFor, helperTel, mailLink, messageText, parseHelp, progressMessage, smsLink, stepMessage, whatsappLink } from '../helper';
import { detectPlatform, usePlatform } from '../platform';
import { useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';

/**
 * Ask someone you trust for help: with one step (from "Ik zit vast"), or with the next mission.
 * De Huisbewaarder sends nothing: it opens the person's own app with a text that they send themselves.
 */
export function AskHelp({ id, step }: { id?: string; step?: string }) {
  const s = useAppState();
  const platform = usePlatform();
  const [copied, setCopied] = useState<'yes' | 'no' | null>(null);

  const mission = id ? MISSIONS_BY_ID[id] : undefined;
  const found = parseHelp(id, step, undefined, mission && choiceFor(s, mission));
  const target = found && { ...found, platform };
  const base = `${location.origin}${location.pathname}`;
  const message = target ? stepMessage(target, base) : progressMessage(s, platform, base);
  const text = messageText(message);

  const name = s.card.helperName.trim();
  const tel = helperTel(s.card.helperPhone);
  const device = detectPlatform();
  const canShare = typeof navigator.share === 'function';

  const share = async () => {
    try {
      await navigator.share({ text });
    } catch {
      /* closed without sending */
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied('yes');
    } catch {
      setCopied('no');
    }
  };

  return (
    <>
      <main class="screen with-nav">
        <BackLink href={target ? `#/missie/${target.mission.id}` : '#/'} label={target ? 'Terug naar de opdracht' : 'Uw huis'} />
        <h1 class="h1">Vraag hulp aan {name || 'iemand die u vertrouwt'}</h1>
        <ReadAloud />
        <p class="body">
          U stuurt een bericht met een link. {name || 'Die persoon'} ziet dan dezelfde uitleg als u, en kan u bellen om te helpen.
        </p>
        <div class="note warn">
          <Icon name="alert" size={22} />
          <span>
            Vraag hulp aan iemand die u goed kent. Belt er net iemand die zegt dat hij u wil helpen? Hang op, en stuur hem niets.
          </span>
        </div>
        {target?.mission.id === 'locatie' && (
          <div class="note warn">
            <Icon name="alert" size={22} />
            <span>
              Denkt u dat iemand uit uw omgeving u in de gaten houdt? Verstuur dan geen bericht vanaf deze gsm. Bel gratis en anoniem{' '}
              <a href={`tel:${NUMBERS.helpline1712.tel}`}>{NUMBERS.helpline1712.value}</a>, liefst met een andere telefoon.
            </span>
          </div>
        )}

        <h2 class="h3">1. Verstuur het bericht</h2>
        <p class="body">Kies hoe u het verstuurt. Het bericht staat dan klaar. Het vertrekt pas als u zelf op ‘verzenden’ tikt.</p>
        <div class="actions">
          {device !== 'other' && (
            <a class="btn primary" href={smsLink(tel, text, device === 'ios')}>
              <Icon name="mail" size={22} />
              {tel && name ? `Sms naar ${name}` : 'Met een sms'}
            </a>
          )}
          <a class="btn secondary" href={whatsappLink(tel, text)} target="_blank" rel="noopener noreferrer">
            Met WhatsApp
          </a>
          {device === 'other' && (
            <a class="btn secondary" href={mailLink(text)}>
              Met een e-mail
            </a>
          )}
          {canShare && (
            <button type="button" class="btn secondary" onClick={share}>
              Met een andere app
            </button>
          )}
          <button type="button" class="btn secondary quiet" onClick={copy}>
            Kopieer het bericht
          </button>
        </div>
        {copied === 'yes' && <p class="muted" role="status">Gekopieerd. Plak het in een nieuw bericht.</p>}
        {copied === 'no' && <p class="muted" role="status">Kopiëren lukt hier niet. Kies een andere manier.</p>}

        <h2 class="h3">2. Bel elkaar</h2>
        <p class="body">Bellen helpt het best: u tikt zelf, en de ander zegt wat u moet doen. Geef nooit een wachtwoord of code door, ook niet aan familie.</p>
        {tel && (
          <a class="btn secondary" href={`tel:${tel}`}>
            <Icon name="phone" size={22} />
            Bel {name || 'uw vertrouwenspersoon'}
          </a>
        )}
        {!name && !tel && (
          <a class="handoff-link" href="#/missie/noodkaart">
            <Icon name="card" size={20} />
            Zet de naam en het nummer van die persoon op uw noodkaart
          </a>
        )}

        <h2 class="h3">Dit staat in het bericht</h2>
        <div class="message-preview" data-read data-say={`${message.before} Dan volgt de link. ${message.after}`}>
          {message.before}
          {'\n\n'}
          <span class="link-text">{message.url}</span>
          {'\n\n'}
          {message.after}
        </div>
        <p class="muted">Van uw noodkaart staat er niets in. U kunt het bericht nog veranderen voor u het verstuurt.</p>
      </main>
      <BottomNav />
    </>
  );
}
