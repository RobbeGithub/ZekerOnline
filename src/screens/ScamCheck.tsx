import { useState } from 'preact/hooks';
import { NUMBERS } from '../content/numbers';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

interface Question {
  text: string;
  /** A "yes" here on its own is enough to call it very likely a scam. */
  strong: boolean;
}

const QUESTIONS: Question[] = [
  { text: 'Vraagt iemand om geld, een code, of om iets te bevestigen in itsme of uw bankapp?', strong: true },
  { text: 'Staat er een link in, of vraagt men een app te installeren?', strong: true },
  { text: 'Doet iemand zich voor als familie, met een nieuw nummer?', strong: true },
  { text: 'Is er haast of dreiging? Bijvoorbeeld “vandaag nog” of “uw rekening wordt geblokkeerd”.', strong: false },
  { text: 'Kwam het onverwacht, van iemand die u niet verwachtte?', strong: false },
];

type Answer = 'ja' | 'nee' | undefined;

export function ScamCheck() {
  const [answers, setAnswers] = useState<Answer[]>(QUESTIONS.map(() => undefined));
  const allAnswered = answers.every((a) => a !== undefined);
  const strong = QUESTIONS.some((q, i) => q.strong && answers[i] === 'ja');
  const weak = QUESTIONS.some((q, i) => !q.strong && answers[i] === 'ja');

  const set = (i: number, a: Answer) => setAnswers((prev) => prev.map((x, j) => (j === i ? a : x)));

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Is dit oplichting?</h1>
        <p class="body">Twijfelt u over een bericht, e-mail of telefoontje? Beantwoord deze vijf vragen.</p>

        <ol class="questions">
          {QUESTIONS.map((q, i) => (
            <li key={i} class="card">
              <p class="body strong">{q.text}</p>
              <div class="two-buttons" role="group" aria-label={`Vraag ${i + 1}`}>
                <button type="button" class={`btn secondary ${answers[i] === 'ja' ? 'selected' : ''}`} aria-pressed={answers[i] === 'ja'} onClick={() => set(i, 'ja')}>Ja</button>
                <button type="button" class={`btn secondary ${answers[i] === 'nee' ? 'selected' : ''}`} aria-pressed={answers[i] === 'nee'} onClick={() => set(i, 'nee')}>Nee</button>
              </div>
            </li>
          ))}
        </ol>

        {allAnswered && (
          <section class={`card result ${strong ? 'bad' : weak ? 'careful' : 'calm'}`} role="status">
            <h2 class="h2">
              {strong ? 'Dit lijkt sterk op oplichting' : weak ? 'Wees voorzichtig' : 'Geen bekende alarmsignalen'}
            </h2>
            {strong && (
              <>
                <p class="body">Antwoord niet, klik op niets en geef niets door.</p>
                <p class="body">Twijfelt u toch? Bel de organisatie zelf, via een nummer dat u zelf opzoekt.</p>
              </>
            )}
            {!strong && weak && (
              <p class="body">Er is druk of het kwam onverwacht. Doe niets meteen. Bel de organisatie zelf, via een nummer dat u zelf opzoekt.</p>
            )}
            {!strong && !weak && (
              <p class="body">Toch een vreemd gevoel? Vertrouw daarop. Bel de organisatie zelf, of vraag het aan iemand die u vertrouwt.</p>
            )}
            <a class="btn secondary" href={`mailto:${NUMBERS.safeonweb.mail}`}>
              <Icon name="mail" size={22} />
              Stuur door naar Safeonweb
            </a>
            <p class="muted small">Of stuur het bericht zelf door naar {NUMBERS.safeonweb.value}.</p>
          </section>
        )}

        <section class="card">
          <h2 class="h3">Al iets gedaan?</h2>
          <p class="body">Geld overgeschreven, een code gegeven of op een link gedrukt?</p>
          <a class="btn primary" href="#/hulp">Er ging iets mis</a>
        </section>
      </main>
      <BottomNav />
    </>
  );
}
