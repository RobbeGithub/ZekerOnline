import { useRef, useState } from 'preact/hooks';
import { analyse, type Analysis } from '../scam';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';
import { AlreadyDone, CheckYourself, Choice, Page } from '../components/ScamParts';

const TITLES = {
  bad: 'Dit lijkt sterk op oplichting',
  careful: 'Wees voorzichtig',
  none: 'We herkennen hier niets in',
} as const;

/**
 * Paste a message, a link or a phone number. The text lives in this component only:
 * it's never stored, never sent, never put in the address bar, and gone when the person leaves the screen.
 */
export function ScamPaste() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<Analysis | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const outcome = useRef<HTMLElement>(null);
  const canPaste = typeof navigator !== 'undefined' && Boolean(navigator.clipboard?.readText);

  const look = (t: string) => {
    if (!t.trim()) {
      setHint('Er staat nog niets in het vak. Plak eerst het bericht of het nummer.');
      setResult(null);
      return;
    }
    setHint(null);
    setResult(analyse(t));
    box.current?.blur();
    requestAnimationFrame(() => outcome.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  };

  const paste = async () => {
    try {
      const t = await navigator.clipboard.readText();
      if (!t.trim()) {
        setHint('Uw gsm heeft niets om te plakken. Kopieer eerst het bericht.');
        return;
      }
      setText(t);
      look(t);
    } catch {
      setHint('De knop werkt niet op uw toestel. Houd uw vinger in het vak hieronder en tik dan op ‘Plakken’.');
      box.current?.focus();
    }
  };

  const clear = () => {
    setText('');
    setResult(null);
    setHint(null);
  };

  const main = result?.findings.filter((f) => f.kind !== 'signal') ?? [];
  const words = result?.findings.filter((f) => f.kind === 'signal') ?? [];
  const onlyNumber = Boolean(result?.findings.length) && Boolean(result?.findings.every((f) => f.kind.startsWith('number')));

  return (
    <Page back="#/oplichting" backLabel="Terug">
      <h1 class="h1">Plak het bericht of het nummer</h1>
      {result && <ReadAloud />}
      {!result && (
        <>
          <section class="card">
            <h2 class="h3">Zo kopieert u een bericht</h2>
            <ol class="bullets numbered">
              <li>Houd uw vinger op het bericht, naast de link. Niet op de link zelf.</li>
              <li>Tik op ‘Kopiëren’.</li>
              <li>Kom terug naar De Huisbewaarder en tik op ‘Plakken’.</li>
            </ol>
            <p class="body">Lukt het niet? Ga terug en kies ‘Een bericht’. Dan hoeft u niets te kopiëren.</p>
          </section>
          <div class="note tip">
            <Icon name="info" size={22} />
            <span>Wat u plakt, blijft op uw gsm. De Huisbewaarder bewaart het niet en stuurt het nergens naartoe.</span>
          </div>
        </>
      )}

      {canPaste && !result && (
        <button type="button" class="btn primary" onClick={paste}>
          Plakken
        </button>
      )}
      {hint && <p class="feedback-hint" role="status">{hint}</p>}
      <label class="field">
        <span class="field-label">Bericht, link of telefoonnummer</span>
        <textarea
          ref={box}
          class="feedback-note paste-box"
          rows={result ? 3 : 5}
          value={text}
          autocomplete="off"
          spellcheck={false}
          onInput={(e) => {
            setText((e.target as HTMLTextAreaElement).value);
            setResult(null);
          }}
        />
      </label>
      <div class="actions">
        {!result && (
          <button type="button" class={`btn ${canPaste ? 'secondary' : 'primary'}`} onClick={() => look(text)}>
            Kijk na
          </button>
        )}
        {(text || result) && (
          <button type="button" class="btn secondary quiet" onClick={clear}>
            Wissen en iets anders plakken
          </button>
        )}
      </div>

      {result && (
        <>
          <section ref={outcome} class={`card result ${result.level === 'none' ? 'calm' : result.level}`} role="status">
            <h2 class="h2">{TITLES[result.level]}</h2>
            {result.level === 'bad' && <p class="body">Tik op niets, antwoord niet en geef niets door.</p>}
            {result.level === 'careful' && <p class="body">Doe niets meteen. Lees eerst wat ons opvalt.</p>}
            {result.level === 'none' && (
              <p class="body">
                Dat betekent niet dat het bericht echt is. De Huisbewaarder kent niet elke truc. Vraagt iemand geld, een code of een app? Dan is het bijna zeker oplichting.
              </p>
            )}
          </section>

          {(main.length > 0 || words.length > 0) && <h2 class="h2">Wat ons opvalt</h2>}
          {main.map((f) => (
            <section key={f.title} class={`card finding ${f.level}`}>
              <h3 class="h3" data-read>{f.title}</h3>
              <p class="body">{f.text}</p>
            </section>
          ))}
          {words.length > 0 && (
            <section class="card">
              {words.map((f) => (
                <div key={f.title} class="finding-word">
                  <h3 class="h3" data-read>{f.title}</h3>
                  <p class="body">{f.text}</p>
                </div>
              ))}
            </section>
          )}

          {result.level === 'none' ? (
            <div class="choice-list">
              <Choice href="#/oplichting/bericht" label="Kies zelf van wie het bericht lijkt te komen" hint="U ziet dan het echte adres" />
              <Choice href="#/oplichting/vragen" label="Beantwoord vijf korte vragen" />
            </div>
          ) : onlyNumber ? (
            <Choice href="#/oplichting/telefoon" label="Belde iemand u op? Kijk dan hier wat u doet" />
          ) : (
            <CheckYourself sender={result.sender} family={result.family} />
          )}
          {result.sender && !result.family && (
            <a class="choice quiet" href={`#/oplichting/bericht/${result.sender.id}`}>
              <span>Meer over berichten van {result.sender.name}</span>
              <Icon name="arrowRight" size={22} />
            </a>
          )}
        </>
      )}
      <AlreadyDone />
    </Page>
  );
}
