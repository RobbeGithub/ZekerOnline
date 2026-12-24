import { TOPICS, TOPICS_BY_ID, type Topic } from '../content/topics';
import { optionsFor } from '../practice';
import { appAddress, todayShort } from '../format';
import { NUMBERS } from '../content/numbers';
import { BackLink } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { PaperLink, PaperTerms, PaperTermList, PrintHelp, PText, termsIn } from './PrintMission';

/** "Leren" on paper. #/afdrukken/leren: all topics. #/afdrukken/leren/<id>: one topic. */
export function PrintTopics({ id }: { id?: string }) {
  const one = id && Object.prototype.hasOwnProperty.call(TOPICS_BY_ID, id) ? TOPICS_BY_ID[id] : undefined;
  const topics = one ? [one] : TOPICS;
  const iosHomeScreen = (navigator as Navigator & { standalone?: boolean }).standalone === true;

  return (
    <main class="screen print-screen">
      <div class="no-print print-controls">
        <BackLink href={one ? `#/oefenen/leren/${one.id}` : '#/oefenen/leren'} label={one ? 'Terug naar het onderwerp' : 'Alle onderwerpen'} />
        <div class="muted strong">Oefenhoek</div>
        <h1 class="h1">Op papier leren</h1>
        <p class="body">
          {one
            ? `U krijgt het onderwerp ‘${one.title}’ op papier, met de vraag. Het antwoord staat achteraan.`
            : `U krijgt alle ${TOPICS.length} onderwerpen op papier, elk met een vraag. De antwoorden staan achteraan. Dat zijn ongeveer 12 bladzijden.`}
        </p>
        <button type="button" class="btn primary" onClick={() => window.print()}>
          <Icon name="printer" size={22} />
          Afdrukken
        </button>
        <PrintHelp iosHomeScreen={iosHomeScreen} />
        <h2 class="h3">Zo ziet het blad eruit</h2>
      </div>
      <PaperTopics topics={topics} single={Boolean(one)} />
    </main>
  );
}

function PaperTopics({ topics, single }: { topics: Topic[]; single: boolean }) {
  const terms = termsIn(topics.flatMap((t) => [t.title, t.how, ...t.signs, ...t.todo, t.know ?? '']));
  return (
    <PaperTerms.Provider value={new Set()}>
      <article class="paper" aria-label="Voorbeeld van het afgedrukte blad">
        <header class="paper-head">
          <div class="paper-brand">De Huisbewaarder · Oefenhoek</div>
          <h1 class="paper-title">{single ? topics[0].title : 'Zo werken oplichters'}</h1>
          <div class="paper-meta">
            Afgedrukt op {todayShort()}
            {!single && ` · ${topics.length} onderwerpen`}
          </div>
          {terms.length > 0 && <div class="paper-meta">Onderstreepte woorden worden achteraan uitgelegd.</div>}
        </header>

        {topics.map((t, i) => (
          <section class={single ? 'paper-part paper-topic' : 'paper-step paper-topic'} key={t.id}>
            {!single && (
              <h2 class="paper-h2 paper-step-title">
                <span class="paper-box" aria-hidden="true" />
                <span>
                  {i + 1}. {t.title}
                </span>
              </h2>
            )}
            <p>
              <PText text={t.how} />
            </p>
            <h3 class="paper-h3">Zo herkent u het</h3>
            <ul>
              {t.signs.map((x) => (
                <li key={x}>
                  <PText text={x} />
                </li>
              ))}
            </ul>
            <h3 class="paper-h3">Dit doet u</h3>
            <ul>
              {t.todo.map((x) => (
                <li key={x}>
                  <PText text={x} />
                </li>
              ))}
            </ul>
            {t.know && (
              <p class="paper-note">
                <PText text={t.know} />
              </p>
            )}
            {/* Numbers are already in the text above; what remains are screens of the app and websites. */}
            {t.links?.filter((l) => !l.href.startsWith('tel:')).map((l) => <PaperLink key={l.href} label={l.label} href={l.href} />)}
            <TopicQuestion topic={t} />
          </section>
        ))}

        <PaperTermList terms={terms} />

        <section class="paper-section">
          <h2 class="paper-h2">{single ? 'Het antwoord' : 'De antwoorden'}</h2>
          {topics.map((t, i) => (
            <p key={t.id}>
              <strong>
                {!single && `${i + 1}. `}
                {t.question.right}.
              </strong>{' '}
              {t.question.why}
            </p>
          ))}
        </section>

        <footer class="paper-foot">
          <p>
            Ging er iets mis met uw bank of kaart? Bel <strong>{NUMBERS.fraudstop.value}</strong> (Fraudstop), dag en nacht.
          </p>
          <p>
            Hulp nodig met uw gsm of computer? Bel gratis <strong>{NUMBERS.digibank.value}</strong> en vraag naar een digibank in uw buurt.
          </p>
          <p class="paper-small">Juist geantwoord? Tik het antwoord ook aan in De Huisbewaarder: dan krijgt het onderwerp daar een vinkje. De Huisbewaarder · {appAddress()}</p>
        </footer>
      </article>
    </PaperTerms.Provider>
  );
}

function TopicQuestion({ topic: t }: { topic: Topic }) {
  const q = t.question;
  return (
    <div class="paper-example paper-question">
      <h3 class="paper-h3">Eén vraag</h3>
      {q.message && (
        <div class="paper-bubble">
          <strong>{q.from}</strong>
          <p>{q.message}</p>
        </div>
      )}
      {q.story && <p>{q.story}</p>}
      <p>
        <strong>{q.question}</strong>
      </p>
      <ul class="paper-options">
        {optionsFor({ id: t.id, right: q.right, wrong: q.wrong }, 'leren').map((o) => (
          <li key={o}>
            <span class="paper-box" aria-hidden="true" />
            <span>{o}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
