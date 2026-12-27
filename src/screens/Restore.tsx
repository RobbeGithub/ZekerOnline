import { useRef, useState } from 'preact/hooks';
import { codeLength, hasCard, readCode, restore, type ReadResult } from '../backup';
import { longDate } from '../checkup';
import { MISSIONS } from '../content/missions';
import { openedAsApp } from '../install';
import { TOPICS } from '../content/topics';
import { update, useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

const LENGTH = codeLength();

/** "Haal uw voortgang terug" (#/terug, or #/terug/<code> from the QR code on paper). See backup.ts. */
export function Restore({ code }: { code?: string }) {
  const s = useAppState();
  const [text, setText] = useState('');
  const [result, setResult] = useState<ReadResult | null>(() => (code ? readCode(code) : null));
  const [hint, setHint] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);
  const canPaste = Boolean(navigator.clipboard?.readText);

  const look = (typed: string) => {
    setHint(null);
    setResult(readCode(typed));
    window.scrollTo(0, 0);
  };
  const paste = async () => {
    try {
      const t = await navigator.clipboard.readText();
      setText(t);
      look(t);
    } catch {
      setHint('De knop werkt niet op uw toestel. Houd uw vinger in het vak hieronder, en tik dan op ‘Plakken’.');
      box.current?.focus();
    }
  };

  if (saved)
    return (
      <>
        <main class="screen with-nav">
          <h1 class="h1">Uw voortgang is terug</h1>
          <div class="note good">
            <Icon name="check" size={22} />
            <span>Uw vinkjes staan weer in uw huis.</span>
          </div>
          {!hasCard(s) && <p class="body">Uw noodkaart stond niet in de code. Vul die nu opnieuw in: dat is uw volgende stap.</p>}
          <a class="btn primary" href="#/">
            Naar uw huis
          </a>
        </main>
        <BottomNav />
      </>
    );

  if (result?.ok) {
    const d = result.data;
    const count = MISSIONS.filter((m) => d.done[m.id] || d.notNeeded[m.id]).length;
    return (
      <>
        <main class="screen with-nav">
          <h1 class="h1">Is dit uw voortgang?</h1>
          <section class="card left">
            <h2 class="h3">Uw huis op {longDate(result.day)}</h2>
            <ul class="bullets">
              <li>
                {count} van {MISSIONS.length} opdrachten klaar of niet nodig.
              </li>
              {d.learned.length > 0 && (
                <li>
                  {d.learned.length} van {TOPICS.length} onderwerpen geleerd in de oefenhoek.
                </li>
              )}
              {d.practice && <li>Uw groene vinkje van ‘Oefenen’ in de oefenhoek.</li>}
            </ul>
            <p class="body">Wat u op dit toestel al deed, blijft staan.{!hasCard(s) && ' Uw noodkaart zit niet in de code. Die vult u daarna opnieuw in.'}</p>
          </section>
          {code && !openedAsApp() && (
            <div class="note tip">
              <Icon name="info" size={22} />
              <span>Opent u De Huisbewaarder meestal met een icoon, of in een andere browser? Typ de code dan daar over.</span>
            </div>
          )}
          <button
            type="button"
            class="btn primary"
            onClick={() => {
              update((st) => restore(st, d));
              setSaved(true);
              window.scrollTo(0, 0);
            }}
          >
            Zet mijn vinkjes terug
          </button>
          <a class="btn secondary" href="#/">
            Niet terugzetten
          </a>
        </main>
        <BottomNav />
      </>
    );
  }

  const problem = result && {
    empty: 'Er staat nog niets in het vak.',
    short: `U hebt er ${result.got} van de ${LENGTH}. Er ontbreekt dus nog iets. Kijk elk groepje van vier na.`,
    long: `U hebt er ${result.got}, en het zijn er ${LENGTH}. Er staat dus iets te veel. Kijk elk groepje van vier na.`,
    wrong: 'Deze code klopt niet. Kijk elk groepje van vier na. Let op de 8 en de B, de 5 en de S, en de 2 en de Z.',
  }[result.reason];

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Haal uw voortgang terug</h1>
        <p class="body">
          Hebt u uw overzicht afgedrukt, of de code overgeschreven? Typ de {LENGTH} letters en cijfers hier over. Kleine letters mogen ook, en de spaties
          hoeven niet.
        </p>
        {(hint || problem) && (
          <div class="note warn" role="alert">
            <Icon name="alert" size={22} />
            <span>{hint ?? problem}</span>
          </div>
        )}
        <label class="field">
          <span class="field-label">De code van uw overzicht</span>
          <textarea
            ref={box}
            class="letter-text paste-box backup-input"
            rows={3}
            value={text}
            autocapitalize="characters"
            autocomplete="off"
            autocorrect="off"
            spellcheck={false}
            onInput={(e) => setText((e.target as HTMLTextAreaElement).value)}
          />
        </label>
        <button type="button" class="btn primary" onClick={() => look(text)}>
          Kijk de code na
        </button>
        {canPaste && (
          <button type="button" class="btn secondary" onClick={paste}>
            Plak de code
          </button>
        )}
        <div class="note tip">
          <Icon name="info" size={22} />
          <span>
            In deze code zitten alleen uw vinkjes. Vul hier nooit een code van uw bank, van itsme of uit een sms in: daar vraagt De Huisbewaarder niet naar.
          </span>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
