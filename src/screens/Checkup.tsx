import { CHECK_QUESTIONS, type CheckQuestion } from '../content/checkup';
import { MISSIONS_BY_ID } from '../content/missions';
import { bankById } from '../content/banks';
import { answeredCount, checkupStatus, longDate, nextCheckup, withAnswer } from '../checkup';
import { today, update, useAppState, type CheckAnswer } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';
import { Reminder } from '../components/Reminder';
import { GlossaryScope, GText } from '../components/Glossary';
import { stepsFor } from '../helper';

/**
 * The yearly check-up: #/controle (start), #/controle/1 to /8 (one question per screen), #/controle/klaar (the list and the reminder).
 * Answers are saved after every question, so people can stop, look something up, and go on later.
 */
const TOTAL = CHECK_QUESTIONS.length;

export function Checkup({ step }: { step?: string }) {
  const s = useAppState();
  const n = Number(step);
  if (step === 'klaar' && answeredCount(s) === TOTAL) return <Result />;
  if (Number.isInteger(n) && n >= 1 && n <= TOTAL) return <Question index={n - 1} />;
  return <Start />;
}

function Start() {
  const s = useAppState();
  const status = checkupStatus(s, today());
  const answered = answeredCount(s);
  const firstOpen = CHECK_QUESTIONS.findIndex((q) => !s.checkup.answers[q.id]);
  const begin = () => {
    update((st) => ({ ...st, checkup: { ...st.checkup, answers: {} } }));
    location.hash = '#/controle/1';
  };
  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <div class="eyebrow">Jaarlijkse controle</div>
        <h1 class="h1">Klopt alles nog?</h1>
        <ReadAloud />
        <p class="body">
          Kijk één keer per jaar na of uw huis nog in orde is. Een gsm krijgt op een dag geen updates meer, een nummer verandert, een oud toestel blijft
          aangemeld. Dat merkt u niet vanzelf.
        </p>
        <p class="body">
          Het zijn {TOTAL} korte vragen, samen ongeveer 5 minuten. Weet u een antwoord niet? Geen probleem: kies ‘Ik weet het niet’. Op het einde ziet u wat u
          nog kunt nakijken.
        </p>
        {status === 'busy' ? (
          <div class="actions">
            <a class="btn primary" href={`#/controle/${firstOpen + 1}`}>
              Verder met vraag {firstOpen + 1}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
            <button type="button" class="btn secondary quiet" onClick={begin}>Opnieuw beginnen</button>
          </div>
        ) : (
          <div class="actions">
            {status === 'todo' && answered === TOTAL && (
              <a class="btn primary" href="#/controle/klaar">
                Toon wat u nog moet nakijken
              </a>
            )}
            <button type="button" class={`btn ${status === 'todo' && answered === TOTAL ? 'secondary' : 'primary'}`} onClick={begin}>
              {s.checkup.last ? 'Begin een nieuwe controle' : 'Begin'}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </button>
          </div>
        )}
        {s.checkup.last && <p class="muted">Uw laatste controle: {longDate(s.checkup.last)}.</p>}
        {(status === 'planned' || (status === 'new' && Object.keys(s.done).length > 0)) && (
          <>
            {status === 'new' && <p class="body">Bent u nog maar pas begonnen met De Huisbewaarder? Dan hoeft u nu niets na te kijken. Zet alvast een herinnering.</p>}
            <Reminder date={nextCheckup(s, today())} />
          </>
        )}
      </main>
      <BottomNav />
    </>
  );
}

const ANSWERS: [CheckAnswer, string][] = [
  ['ja', 'Ja'],
  ['nee', 'Nee'],
  ['weetniet', 'Ik weet het niet'],
];

function Question({ index }: { index: number }) {
  const s = useAppState();
  const q = CHECK_QUESTIONS[index];
  const current = s.checkup.answers[q.id];
  const choose = (a: CheckAnswer) => {
    update((st) => withAnswer(st, q.id, a, today()));
    location.hash = index === TOTAL - 1 ? '#/controle/klaar' : `#/controle/${index + 2}`;
  };
  return (
    <GlossaryScope>
      <main class="screen">
        <BackLink href={index === 0 ? '#/controle' : `#/controle/${index}`} label="Vorige" />
        <div class="progress" aria-hidden="true">
          {CHECK_QUESTIONS.map((x, i) => (
            <span key={x.id} class={i <= index ? 'on' : ''} />
          ))}
        </div>
        <div class="muted strong" data-read>
          Vraag {index + 1} van {TOTAL} {'·'} Jaarlijkse controle
        </div>
        <h1 class="h1">{q.question}</h1>
        <ReadAloud />
        <p class="body"><GText text={q.text} /></p>
        {q.id === 'kaart' && <OwnCard />}
        <div class="choice-list" role="group" aria-label={q.question}>
          {ANSWERS.map(([id, label]) => (
            <button type="button" key={id} class={`choice ${current === id ? 'selected' : ''}`} aria-pressed={current === id} onClick={() => choose(id)}>
              <span>{label}</span>
              <Icon name={current === id ? 'check' : 'arrowRight'} size={22} strokeWidth={2.2} />
            </button>
          ))}
        </div>
        <a class="handoff-link" href="#/">Later verder. De Huisbewaarder onthoudt uw antwoorden</a>
      </main>
    </GlossaryScope>
  );
}

/** What is on the card now, so nobody has to look it up. Never read aloud. */
function OwnCard() {
  const { card } = useAppState();
  const bank = bankById(card.bankId);
  const bankName = bank?.name ?? card.bankName;
  const bankPhone = bank?.fraud ?? card.bankPhone;
  const empty = !bankName && !bankPhone && !card.helperName && !card.helperPhone;
  return (
    <section class="card" data-noread>
      <h2 class="h3">Dit staat nu op uw kaart</h2>
      {empty ? (
        <p class="body">U hebt nog geen bank en geen vertrouwenspersoon ingevuld. Kies dan ‘Nee’.</p>
      ) : (
        <ul class="bullets">
          <li>Uw bank: {bankName || bankPhone ? `${bankName} ${bankPhone}`.trim() : 'niet ingevuld'}</li>
          <li>Iemand die u vertrouwt: {card.helperName || card.helperPhone ? `${card.helperName} ${card.helperPhone}`.trim() : 'niet ingevuld'}</li>
        </ul>
      )}
    </section>
  );
}

function Result() {
  const s = useAppState();
  const open = CHECK_QUESTIONS.filter((q) => s.checkup.todo.includes(q.mission));
  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <div class="eyebrow good">Controle klaar</div>
        <h1 class="h1">
          {open.length === 0 ? 'Alles is nagekeken' : open.length === 1 ? 'Eén ding om na te kijken' : `${open.length} dingen om na te kijken`}
        </h1>
        <ReadAloud />
        {open.length === 0 ? (
          <p class="body">Goed gedaan. Volgens uw antwoorden klopt alles nog. Volgend jaar kijkt u het opnieuw na.</p>
        ) : (
          <>
            <p class="body">Kies waar u mee begint. U hoeft niet alles vandaag te doen: De Huisbewaarder onthoudt uw lijst.</p>
            <div class="choice-list">
              {open.map((q) => (
                <TodoLink key={q.id} q={q} />
              ))}
            </div>
          </>
        )}
        <Reminder date={nextCheckup(s, today())} />
        <section class="card">
          <h2 class="h3">Druk uw overzicht opnieuw af</h2>
          <p class="body">Op dat blad staat een code om uw voortgang terug te halen. Op een blad van vorig jaar ontbreekt wat u daarna deed.</p>
          <a class="btn secondary" href="#/overzicht">Toon mijn overzicht</a>
        </section>
        <a class="btn secondary" href="#/">Terug naar uw huis</a>
      </main>
      <BottomNav />
    </>
  );
}

function TodoLink({ q }: { q: CheckQuestion }) {
  const mission = MISSIONS_BY_ID[q.mission];
  // Did the person finish this mission before? Then start at the step that matters. Otherwise from the beginning.
  const open = () =>
    update((st) => {
      if (!q.step || !st.done[q.mission]) return st;
      const at = stepsFor(mission, st.choices[q.mission]).findIndex((x) => x.title === q.step);
      return at > 0 ? { ...st, progress: { ...st.progress, [q.mission]: at } } : st;
    });
  return (
    <a class="choice" href={`#/missie/${q.mission}`} onClick={open}>
      <span>
        <span data-read>{q.fix}</span>
        <span class="choice-hint">Opdracht: {mission.title}</span>
      </span>
      <Icon name="arrowRight" size={22} strokeWidth={2.2} />
    </a>
  );
}
