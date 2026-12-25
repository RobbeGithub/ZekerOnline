import { useState } from 'preact/hooks';
import { AlreadyDone, CheckYourself, Page } from '../components/ScamParts';

interface Question {
  text: string;
  /** A "yes" here on its own is enough to call it very likely a scam. */
  strong: boolean;
}

const QUESTIONS: Question[] = [
  { text: 'Vraagt iemand om geld, een code, of om iets te bevestigen in itsme of uw bankapp?', strong: true },
  { text: 'Staat er een link in, of vraagt men een app te installeren?', strong: true },
  { text: 'Doet iemand zich voor als familie, met een nieuw nummer?', strong: true },
  { text: 'Moet het snel gaan, of dreigt iemand met iets? Bijvoorbeeld “vandaag nog” of “uw rekening wordt geblokkeerd”.', strong: false },
  { text: 'Kwam het onverwacht, van iemand die u niet verwachtte?', strong: false },
];

type Answer = 'ja' | 'nee' | undefined;

/**
 * The typical signs of a scam, as five yes-or-no questions with a result.
 * At the bottom of the start screen, and on a screen of its own for a sender that isn't in our list.
 */
export function QuestionList() {
  const [answers, setAnswers] = useState<Answer[]>(QUESTIONS.map(() => undefined));
  const allAnswered = answers.every((a) => a !== undefined);
  const strong = QUESTIONS.some((q, i) => q.strong && answers[i] === 'ja');
  const weak = QUESTIONS.some((q, i) => !q.strong && answers[i] === 'ja');

  const set = (i: number, a: Answer) => setAnswers((prev) => prev.map((x, j) => (j === i ? a : x)));

  return (
    <>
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
        <>
          <section class={`card result ${strong ? 'bad' : weak ? 'careful' : 'calm'}`} role="status">
            <h2 class="h2">
              {strong ? 'Dit lijkt sterk op oplichting' : weak ? 'Wees voorzichtig' : 'Geen bekende alarmsignalen'}
            </h2>
            {strong && <p class="body">Antwoord niet, tik op niets en geef niets door.</p>}
            {!strong && weak && <p class="body">Iemand zet u onder druk, of u verwachtte dit bericht of telefoontje niet. Doe niets meteen.</p>}
            {!strong && !weak && (
              <p class="body">Dat betekent niet dat het echt is. Hebt u toch een vreemd gevoel? Vertrouw daarop, en vraag het aan iemand die u vertrouwt.</p>
            )}
          </section>
          {(strong || weak) && <CheckYourself />}
        </>
      )}
    </>
  );
}

export function ScamQuestions() {
  return (
    <Page back="#/oplichting" backLabel="Terug">
      <h1 class="h1">Vijf vragen over een bericht of telefoontje</h1>
      <p class="body">Antwoord met ja of nee. Daarna leest u hoe verdacht het is.</p>
      <QuestionList />
      <AlreadyDone />
    </Page>
  );
}
