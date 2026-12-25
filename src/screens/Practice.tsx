import { useEffect, useRef, useState } from 'preact/hooks';
import { LEVEL_NAMES, PRACTICE, type PracticeQuestion } from '../content/practice';
import { TOPICS, TOPICS_BY_ID } from '../content/topics';
import { currentRound, learnedCount, learnStatus, newRound, optionsFor, PER_LEVEL, position, practiceStatus, rightAnswer, ROUND_SIZE, testStatus, topicsToReview, withPractice } from '../practice';
import { today, update, useAppState } from '../storage';
import { STATUS_LABEL } from './Home';
import { BackLink, BottomNav } from '../components/BottomNav';
import { GlossaryScope, GText } from '../components/Glossary';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';

/** #/oefenen: the two parts, and how far you are. #/oefenen/vraag: the questions. "Leren" is in Learn.tsx. */
export function Practice({ step }: { step?: string }) {
  const s = useAppState();
  const round = currentRound(s.practice);
  if (step === 'vraag' && round) return <Play />;
  return <Start />;
}

function begin() {
  update((st) => ({ ...st, practice: newRound(st.practice) }));
  location.hash = '#/oefenen/vraag';
}

function Start() {
  const s = useAppState();
  const p = s.practice;
  const round = currentRound(p);
  const at = round && position(round);
  const busy = at && at.phase !== 'finished';
  const count = learnedCount(p);
  const learn = learnStatus(p);
  const test = testStatus(p);
  /** One filled button: learning first, then the test. */
  const learnFirst = learn !== 'done' && !busy;
  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Oefenhoek</h1>
        <ReadAloud />
        {practiceStatus(s) === 'done' ? (
          <div class="note good">
            <Icon name="check" size={22} />
            <span>In orde. U hebt beide groene vinkjes.</span>
          </div>
        ) : (
          <p class="body">Leer hoe oplichters werken, en test daarna of u ze herkent. Elk deel heeft een eigen groen vinkje.</p>
        )}

        <section class="card practice-part">
          <div class="row-between">
            <h2 class="h2">1. Leren</h2>
            <span class={`chip big ${learn}`}>{STATUS_LABEL[learn]}</span>
          </div>
          <p class="body">
            {TOPICS.length} korte onderwerpen, elk ongeveer een minuut. {count > 0 && count < TOPICS.length ? `U hebt er al ${count} geleerd.` : 'Na elk onderwerp krijgt u één vraag.'}
          </p>
          <a class={`btn ${learnFirst ? 'primary' : 'secondary'}`} href="#/oefenen/leren">
            {learn === 'done' ? 'Bekijk de onderwerpen' : count > 0 ? 'Verder met leren' : 'Begin met leren'}
            <Icon name="arrowRight" size={22} strokeWidth={2.2} />
          </a>
        </section>

        <section class="card practice-part">
          <div class="row-between">
            <h2 class="h2">2. Oefenen</h2>
            <span class={`chip big ${test}`}>{STATUS_LABEL[test]}</span>
          </div>
          <p class="body">
            {ROUND_SIZE} vragen, van makkelijk naar moeilijk. Een fout is niet erg: die vraag komt op het einde terug. Zijn alle vragen juist, dan hebt u uw vinkje.
          </p>
          {busy ? (
            <a class="btn primary" href="#/oefenen/vraag">
              {at.phase === 'first' ? `Verder met vraag ${at.answered + 1}` : `Verder: nog ${at.left} ${at.left === 1 ? 'vraag' : 'vragen'}`}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          ) : (
            <button type="button" class={`btn ${learnFirst ? 'secondary' : 'primary'}`} onClick={begin}>
              {p.rounds > 0 ? 'Begin een nieuwe ronde' : 'Begin met oefenen'}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </button>
          )}
        </section>

        <div class="note tip">
          <Icon name="info" size={22} />
          <span>Alles hier is een voorbeeld. U kunt niets fout doen, en er wordt niets verstuurd of betaald.</span>
        </div>
        <p class="muted">
          {learn !== 'done' && 'Eerst leren is een goed idee, maar het hoeft niet. '}U mag altijd stoppen: De Huisbewaarder onthoudt waar u was. Er zijn {PRACTICE.length} vragen. In een nieuwe ronde krijgt u eerst vragen die u nog niet had.
        </p>
      </main>
      <BottomNav />
    </>
  );
}

function Play() {
  const s = useAppState();
  const p = s.practice;
  const round = currentRound(p)!;
  const at = position(round);
  /** The question on screen stays there after the answer, until the person goes on. */
  const [open, setOpen] = useState<{ q: PracticeQuestion; again: boolean; number: number; left: number } | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  /** The short stop after each level, and before the missed questions. */
  const [pause, setPause] = useState(false);

  const now = open ?? (at.question && { q: at.question, again: at.phase === 'again', number: at.answered + 1, left: at.left });

  const go = () => window.scrollTo(0, 0);
  const pick = (option: string) => {
    if (!now || picked) return;
    setOpen(now);
    setPicked(option);
    update((st) => ({ ...st, practice: withPractice(st.practice, now.q.id, option === rightAnswer(now.q), today()) }));
  };
  const next = () => {
    const wasFirst = open && !open.again;
    setOpen(null);
    setPicked(null);
    setPause(Boolean(wasFirst && at.phase !== 'finished' && at.answered % PER_LEVEL === 0));
    go();
  };

  if (!now) return <Finished />;
  if (pause) return <Pause onNext={() => { setPause(false); go(); }} />;
  return (
    <Question
      key={`${now.q.id}-${now.again}-${now.left}`}
      q={now.q}
      again={now.again}
      number={now.number}
      left={now.left}
      options={optionsFor(now.q, `${p.rounds}-${now.again ? now.left : 0}`)}
      picked={picked}
      onPick={pick}
      onNext={next}
    />
  );
}

function LevelBar({ answered }: { answered: number }) {
  return (
    <div class="progress" aria-hidden="true">
      {Array.from({ length: ROUND_SIZE / PER_LEVEL }, (_, i) => (
        <span key={i} class="part">
          <span class="fill" style={{ width: `${Math.max(0, Math.min(1, (answered - i * PER_LEVEL) / PER_LEVEL)) * 100}%` }} />
        </span>
      ))}
    </div>
  );
}

function Question(props: {
  q: PracticeQuestion;
  again: boolean;
  number: number;
  left: number;
  options: string[];
  picked: string | null;
  onPick: (option: string) => void;
  onNext: () => void;
}) {
  const { q, again, number, left, options, picked, onPick, onNext } = props;
  const answer = rightAnswer(q);
  const right = picked === answer;
  const result = useRef<HTMLDivElement>(null);
  const question = q.question ?? 'Echt, of oplichting?';

  // Bring the explanation into view, and let a screen reader start there.
  useEffect(() => {
    if (!picked) return;
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: 'nearest' });
  }, [picked]);

  return (
    <GlossaryScope>
      <main class="screen">
        <BackLink href="#/oefenen" label="Stoppen" />
        <LevelBar answered={again ? ROUND_SIZE : number - 1 + (picked ? 1 : 0)} />
        <div class="muted strong" data-read>
          {again
            ? `Nog eens proberen · nog ${left} ${left === 1 ? 'vraag' : 'vragen'}`
            : `Vraag ${number} van ${ROUND_SIZE} · niveau ${q.level}: ${LEVEL_NAMES[q.level].toLowerCase()}`}
        </div>
        <ReadAloud />

        {q.message && (
          <div class="bubble" data-say={`${q.from}: ${q.message}`}>
            <div class="bubble-from">{q.from}</div>
            <div>{q.message}</div>
          </div>
        )}
        {q.story && <p class="body">{q.story}</p>}

        <h1 class="h1" data-say={`${question} U kunt kiezen: ${options.join('; of: ')}.`}>
          {question}
        </h1>
        <div class={q.answer ? 'real-or-scam' : 'choice-list'}>
          {options.map((o) => {
            const state = !picked ? '' : o === answer ? ' is-right' : o === picked ? ' is-wrong' : ' is-other';
            return (
              <button type="button" key={o} class={`${q.answer ? 'btn secondary' : 'choice'}${state}`} aria-pressed={picked ? o === picked : undefined} disabled={Boolean(picked)} onClick={() => onPick(o)}>
                <span>{o}</span>
                {picked && o === answer && <Icon name="check" size={22} strokeWidth={2.6} />}
              </button>
            );
          })}
        </div>

        {picked && (
          <>
            <div ref={result} tabIndex={-1} class={`note ${right ? 'good' : 'warn'} practice-result`} role="status">
              <Icon name={right ? 'check' : 'info'} size={22} />
              <span>
                <Explanation q={q} picked={picked} right={right} />
              </span>
            </div>
            {!right && <p class="muted">Deze vraag komt straks terug.</p>}
            <button type="button" class="btn primary" onClick={onNext}>
              Verder
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </button>
          </>
        )}
      </main>
    </GlossaryScope>
  );
}

function Explanation({ q, picked, right }: { q: PracticeQuestion; picked: string; right: boolean }) {
  if (q.answer) {
    return (
      <>
        <strong>{right ? 'Goed gezien. ' : 'Niet helemaal. '}</strong>
        {q.answer === 'scam' ? 'Dit is oplichting. ' : 'Dit is waarschijnlijk echt. '}
        <GText text={q.why} />
      </>
    );
  }
  const reason = q.wrong?.find((w) => w.text === picked)?.why;
  return (
    <>
      <strong>{right ? 'Juist. ' : 'Niet helemaal. '}</strong>
      {!right && reason && (
        <>
          <GText text={reason} />{' '}
        </>
      )}
      <GText text={q.why} />
    </>
  );
}

function Pause({ onNext }: { onNext: () => void }) {
  const round = currentRound(useAppState().practice)!;
  const at = position(round);
  const level = at.answered / PER_LEVEL;
  const right = round.ids.slice((level - 1) * PER_LEVEL, level * PER_LEVEL).filter((id) => round.first[id]).length;
  const again = at.phase === 'again';
  return (
    <main class="screen">
      <LevelBar answered={at.answered} />
      <div class="eyebrow good">Niveau {level} van {ROUND_SIZE / PER_LEVEL} klaar</div>
      <h1 class="h1">{right === PER_LEVEL ? 'Alle vijf juist!' : right === 0 ? 'Een moeilijke reeks. Goed dat u oefent.' : `${right} van de ${PER_LEVEL} meteen juist`}</h1>
      <ReadAloud />
      <p class="body">
        {again
          ? `U hebt alle ${ROUND_SIZE} vragen gehad. Nu ${at.left === 1 ? 'komt de vraag terug die u fout had' : `komen de ${at.left} vragen terug die u fout had`}. ${at.left === 1 ? 'Is die juist' : 'Zijn die juist'}, dan krijgt u uw groene vinkje.`
          : 'De volgende vijf vragen zijn iets moeilijker. U mag ook even stoppen: De Huisbewaarder onthoudt waar u was.'}
      </p>
      <div class="actions">
        <button type="button" class="btn primary" onClick={onNext}>
          {again ? 'Probeer ze opnieuw' : `Naar niveau ${level + 1}`}
          <Icon name="arrowRight" size={22} strokeWidth={2.2} />
        </button>
        <a class="btn secondary quiet" href="#/">
          Later verder
        </a>
      </div>
    </main>
  );
}

function Finished() {
  const s = useAppState();
  const round = currentRound(s.practice)!;
  const right = round.ids.filter((id) => round.first[id]).length;
  const review = topicsToReview(round).map((id) => TOPICS_BY_ID[id]);
  const learned = learnStatus(s.practice) === 'done';
  return (
    <main class="screen center">
      <div class="done-mark" aria-hidden="true">
        <Icon name="check" size={44} strokeWidth={3} />
      </div>
      <div class="eyebrow good">Goed gedaan!</div>
      <h1 class="h1 large">Alle {ROUND_SIZE} vragen zijn juist</h1>
      <ReadAloud />
      <p class="body">
        {right === ROUND_SIZE ? 'En dat van de eerste keer.' : `${right} vragen had u meteen juist, de rest bij een nieuwe poging.`} Dat is uw groene vinkje van ‘Oefenen’.
      </p>
      {review.length > 0 && (
        <section class="card left">
          <h2 class="h3">Hier leest u er meer over</h2>
          <p class="body">{review.length === 1 ? 'Dit onderwerp gaat over de vragen die u eerst fout had.' : 'Deze onderwerpen gaan over de vragen die u eerst fout had.'}</p>
          <div class="choice-list">
            {review.map((t) => (
              <a key={t.id} class="choice" href={`#/oefenen/leren/${t.id}`}>
                <span>
                  {t.title}
                  {s.practice.learned[t.id] && <span class="choice-hint">Dit onderwerp leerde u al</span>}
                </span>
                <Icon name="arrowRight" size={22} strokeWidth={2.2} />
              </a>
            ))}
          </div>
        </section>
      )}
      <div class="actions">
        <a class="btn primary" href="#/">
          Terug naar uw huis
        </a>
        {!learned && (
          <a class="btn secondary" href="#/oefenen/leren">
            Verder met leren
          </a>
        )}
        <button type="button" class="btn secondary" onClick={() => { begin(); window.scrollTo(0, 0); }}>
          Nog een ronde
        </button>
      </div>
    </main>
  );
}
