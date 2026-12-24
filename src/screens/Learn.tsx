import { useEffect, useRef, useState } from 'preact/hooks';
import { MISSIONS_BY_ID } from '../content/missions';
import { TOPICS, TOPICS_BY_ID, type Topic } from '../content/topics';
import { learnedCount, nextTopic, optionsFor, withLearned } from '../practice';
import { isSettled, today, update, useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { GlossaryScope, GText } from '../components/Glossary';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';

/** "Leren" in the practice corner. #/oefenen/leren: all topics. #/oefenen/leren/<id>: one topic, with a question. */
export function Learn({ id }: { id?: string }) {
  const topic = id && Object.prototype.hasOwnProperty.call(TOPICS_BY_ID, id) ? TOPICS_BY_ID[id] : undefined;
  return topic ? <TopicScreen topic={topic} /> : <TopicList />;
}

function TopicList() {
  const p = useAppState().practice;
  const count = learnedCount(p);
  const next = nextTopic(p);
  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/oefenen" label="Oefenhoek" />
        <h1 class="h1">Leren: zo werken oplichters</h1>
        <ReadAloud />
        {next === null ? (
          <div class="note good">
            <Icon name="check" size={22} />
            <span>In orde. U hebt alle {TOPICS.length} onderwerpen geleerd.</span>
          </div>
        ) : (
          <p class="body">
            Elk onderwerp duurt ongeveer een minuut. Op het einde staat één vraag. Is uw antwoord juist, dan krijgt het onderwerp een vinkje.
          </p>
        )}
        {next !== null && (
          <a class="btn primary" href={`#/oefenen/leren/${next}`}>
            {count === 0 ? 'Begin met het eerste onderwerp' : 'Verder met het volgende onderwerp'}
            <Icon name="arrowRight" size={22} strokeWidth={2.2} />
          </a>
        )}
        {next === null && (
          <a class="btn primary" href="#/oefenen">
            Naar de oefenhoek
            <Icon name="arrowRight" size={22} strokeWidth={2.2} />
          </a>
        )}
        <p class="muted strong">
          {count} van {TOPICS.length} geleerd
        </p>
        <div class="choice-list">
          {TOPICS.map((t) => (
            <a key={t.id} class={`choice topic-row${p.learned[t.id] ? ' learned' : ''}`} href={`#/oefenen/leren/${t.id}`}>
              <span>
                {t.title}
                {p.learned[t.id] && <span class="choice-hint">Geleerd</span>}
              </span>
              <Icon name={p.learned[t.id] ? 'check' : 'arrowRight'} size={22} strokeWidth={p.learned[t.id] ? 2.6 : 2.2} />
            </a>
          ))}
        </div>
        <a class="handoff-link" href="#/afdrukken/leren">
          <Icon name="printer" size={20} />
          Liever op papier? Druk alle onderwerpen af
        </a>
      </main>
      <BottomNav />
    </>
  );
}

function TopicScreen({ topic: t }: { topic: Topic }) {
  const s = useAppState();
  const p = s.practice;
  const q = t.question;
  const options = optionsFor({ id: t.id, right: q.right, wrong: q.wrong }, 'leren');
  /** Wrong answers so far, and the last one tapped. */
  const [tried, setTried] = useState<string[]>([]);
  const [last, setLast] = useState<string | null>(null);
  const solved = last === q.right;
  const result = useRef<HTMLDivElement>(null);
  const next = nextTopic(p, t.id);
  const missions = t.missions.map((id) => MISSIONS_BY_ID[id]).filter(Boolean);

  // Bring the explanation into view, and let a screen reader start there.
  useEffect(() => {
    if (!last) return;
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: 'nearest' });
  }, [last]);

  const pick = (option: string) => {
    if (solved || tried.includes(option)) return;
    setLast(option);
    if (option === q.right) update((st) => ({ ...st, practice: withLearned(st.practice, t.id, today()) }));
    else setTried([...tried, option]);
  };

  return (
    <GlossaryScope>
      <main class="screen with-nav">
        <BackLink href="#/oefenen/leren" label="Alle onderwerpen" />
        <div class="muted strong" data-read>
          Onderwerp {TOPICS.indexOf(t) + 1} van {TOPICS.length}
          {p.learned[t.id] ? ' · geleerd' : ''}
        </div>
        <h1 class="h1">{t.title}</h1>
        <ReadAloud />

        <h2 class="h2">Zo gaat het</h2>
        <p class="body">
          <GText text={t.how} />
        </p>
        <h2 class="h2">Zo herkent u het</h2>
        <ul class="bullets">
          {t.signs.map((x) => (
            <li key={x}>
              <GText text={x} />
            </li>
          ))}
        </ul>
        <h2 class="h2">Dit doet u</h2>
        <ul class="bullets">
          {t.todo.map((x) => (
            <li key={x}>
              <GText text={x} />
            </li>
          ))}
        </ul>
        {t.know && (
          <div class="note tip">
            <Icon name="info" size={22} />
            <span>
              <GText text={t.know} />
            </span>
          </div>
        )}
        {t.links?.map((l) => (
          <a key={l.href} class="btn secondary" href={l.href} {...(/^https?:/.test(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {l.href.startsWith('tel:') && <Icon name="phone" size={22} />}
            {l.label}
          </a>
        ))}

        <section class="card topic-question" aria-label="Eén vraag">
          <div class="eyebrow">Eén vraag</div>
          {q.message && (
            <div class="bubble" data-say={`${q.from}: ${q.message}`}>
              <div class="bubble-from">{q.from}</div>
              <div>{q.message}</div>
            </div>
          )}
          {q.story && <p class="body">{q.story}</p>}
          <h2 class="h2" data-say={`${q.question} U kunt kiezen: ${options.join('; of: ')}.`}>
            {q.question}
          </h2>
          <div class="choice-list">
            {options.map((o) => {
              const state = solved ? (o === q.right ? ' is-right' : tried.includes(o) ? ' is-wrong' : ' is-other') : tried.includes(o) ? ' is-wrong' : '';
              return (
                <button type="button" key={o} class={`choice${state}`} disabled={solved || tried.includes(o)} onClick={() => pick(o)}>
                  <span>{o}</span>
                  {solved && o === q.right && <Icon name="check" size={22} strokeWidth={2.6} />}
                </button>
              );
            })}
          </div>
          {last && (
            <div ref={result} tabIndex={-1} class={`note ${solved ? 'good' : 'warn'} practice-result`} role="status">
              <Icon name={solved ? 'check' : 'info'} size={22} />
              <span>
                <strong>{solved ? 'Juist. ' : 'Niet helemaal. '}</strong>
                <GText text={solved ? q.why : (q.wrong.find((x) => x.text === last)?.why ?? '')} />
                {!solved && ' Kies een ander antwoord.'}
              </span>
            </div>
          )}
        </section>

        {solved && (
          <>
            {next === null && (
              <div class="note good">
                <Icon name="check" size={22} />
                <span>Goed gedaan! U hebt alle {TOPICS.length} onderwerpen geleerd. Dat is uw groene vinkje van ‘Leren’.</span>
              </div>
            )}
            {next === null ? (
              <a class="btn primary" href="#/oefenen">
                Naar de oefenhoek
                <Icon name="arrowRight" size={22} strokeWidth={2.2} />
              </a>
            ) : (
              <a class="btn primary" href={`#/oefenen/leren/${next}`}>
                Volgend onderwerp
                <Icon name="arrowRight" size={22} strokeWidth={2.2} />
              </a>
            )}
          </>
        )}
        {(solved || p.learned[t.id]) && missions.length > 0 && (
          <section class="card">
            <h2 class="h3">Maak het oplichters moeilijker</h2>
            <p class="body">{missions.length === 1 ? 'Deze opdracht helpt daarbij:' : 'Deze opdrachten helpen daarbij:'}</p>
            <div class="choice-list">
              {missions.map((m) => (
                <a key={m.id} class="choice quiet" href={`#/missie/${m.id}`}>
                  <span>
                    {m.title}
                    {isSettled(s, m.id) && <span class="choice-hint">Deze opdracht deed u al</span>}
                  </span>
                  <Icon name="arrowRight" size={22} strokeWidth={2.2} />
                </a>
              ))}
            </div>
          </section>
        )}
        <a class="handoff-link" href={`#/afdrukken/leren/${t.id}`}>
          <Icon name="printer" size={20} />
          Liever op papier? Druk dit onderwerp af
        </a>
      </main>
      <BottomNav />
    </GlossaryScope>
  );
}
