import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { firstRunDone, MISSIONS_BY_ID, nextMission } from '../content/missions';
import { CHECK_QUESTIONS } from '../content/checkup';
import { ROOMS } from '../content/rooms';
import type { Block, Mission, Platform, Step } from '../content/types';
import { NUMBERS } from '../content/numbers';
import { sourceLines } from '../content/sources';
import { getState, today, update, useAppState } from '../storage';
import { hasBank } from '../mybank';
import { withoutTodo } from '../checkup';
import { choiceFor, stepsFor } from '../helper';
import { PLATFORM_NAMES, usePlatform } from '../platform';
import { Blocks } from '../components/Blocks';
import { BackLink } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { StepFeedback } from '../components/StepFeedback';
import { GlossaryScope, GText } from '../components/Glossary';
import { ReadAloud } from '../components/ReadAloud';

/** What the screen shows: the first page, the question, a step (from 0) or the last page. */
type View = 'intro' | 'choose' | 'done' | number;

/**
 * Every view is an entry in the browser's history, so that the phone's own back button goes to the previous step
 * instead of leaving the mission (found on 29 December 2026). The address stays the same: links and saved progress work as before.
 * `depth`: how many entries of this mission come before this one.
 */
interface Entry {
  mission: string;
  view: View;
  depth: number;
}

function entryOf(id: string): Entry | null {
  const e = history.state as Entry | null;
  return e && typeof e === 'object' && e.mission === id ? e : null;
}

function firstView(id: string): View {
  const s = getState();
  const e = entryOf(id);
  // Back from another screen, in a mission that was finished already.
  if (s.done[id] && e && (e.view === 'done' || typeof e.view === 'number')) return e.view;
  if (s.progress[id] === undefined) return 'intro';
  return !s.done[id] || onlyStep(id) ? s.progress[id] : 'intro';
}

/** From the yearly check-up, someone who did this mission before only looks at one step of it. */
function onlyStep(id: string): boolean {
  const s = getState();
  return Boolean(s.done[id]) && s.checkup.todo.includes(id) && CHECK_QUESTIONS.some((q) => q.mission === id && q.stepOnly);
}

export function MissionScreen({ id }: { id: string }) {
  const s = useAppState();
  const mission: Mission | undefined = MISSIONS_BY_ID[id];
  const [view, setView] = useState<View>(() => firstView(id));
  /** This mission was on the list of the yearly check-up: go back there afterwards. */
  const [fromCheckup] = useState<boolean>(s.checkup.todo.includes(id));
  const [single] = useState<boolean>(() => onlyStep(id));
  const [hadFirstRun] = useState<boolean>(() => firstRunDone(s));

  const choice = mission && choiceFor(s, mission);
  const steps = mission ? stepsFor(mission, choice) : [];

  const writeEntry = (v: View, how: 'push' | 'replace') => {
    const depth = (entryOf(id)?.depth ?? 0) + (how === 'push' ? 1 : 0);
    const entry: Entry = { mission: id, view: v, depth };
    try {
      if (how === 'push') history.pushState(entry, '');
      else history.replaceState(entry, '');
    } catch {
      // Not allowed here (some previews). The buttons on the screen still work.
    }
  };

  /** `push`: a new page. `replace`: instead of this one. `back`: the browser already went there. */
  const show = (v: View, how: 'push' | 'replace' | 'back' = 'push') => {
    if (how !== 'back') writeEntry(v, how);
    // Looking back at a finished mission isn't starting it again.
    if (typeof v === 'number' && !(how === 'back' && getState().done[id])) update((st) => ({ ...st, progress: { ...st.progress, [id]: v } }));
    setView(v);
    window.scrollTo(0, 0);
  };

  useLayoutEffect(() => {
    writeEntry(view, 'replace');
    // Every step starts at the top, also after going back. New entries take this over, so give it back when leaving.
    history.scrollRestoration = 'manual';
    return () => {
      history.scrollRestoration = 'auto';
    };
  }, []);
  useEffect(() => {
    const onPop = () => {
      const e = entryOf(id);
      if (e) show(e.view, 'back');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  });

  if (!mission) {
    return (
      <main class="screen">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Deze stap bestaat niet (meer)</h1>
      </main>
    );
  }

  const index = Math.min(typeof view === 'number' ? view : (s.progress[id] ?? 0), steps.length - 1);

  /** "Vorige" on the screen does the same as the phone's back button, unless the person came straight to this step. */
  const back = () => {
    if ((entryOf(id)?.depth ?? 0) > 0) history.back();
    else show(typeof view !== 'number' ? 'intro' : index > 0 ? index - 1 : mission.choose ? 'choose' : 'intro', 'replace');
  };

  const finish = () => {
    update((st) => {
      const progress = { ...st.progress };
      delete progress[id];
      const notNeeded = { ...st.notNeeded };
      delete notNeeded[id];
      return withoutTodo({ ...st, done: { ...st.done, [id]: today() }, progress, notNeeded }, id);
    });
    if (single) location.hash = '#/controle/klaar';
    else show('done');
  };

  const markNotNeeded = () => {
    update((st) => {
      const progress = { ...st.progress };
      delete progress[id];
      return withoutTodo({ ...st, notNeeded: { ...st.notNeeded, [id]: today() }, progress }, id);
    });
    location.hash = fromCheckup ? '#/controle/klaar' : !hadFirstRun && firstRunDone(getState()) ? '#/belangrijkste' : `#/kamer/${mission.room}`;
  };

  if (view === 'intro') return <Intro mission={mission} onStart={() => show(mission.choose && !choice ? 'choose' : index)} onNotUsed={markNotNeeded} />;
  if (view === 'choose' && mission.choose) {
    return (
      <ChooseView
        mission={mission}
        current={choice}
        onBack={back}
        onChoose={(optionId) => {
          update((st) => ({ ...st, choices: { ...st.choices, [id]: optionId } }));
          show(0);
        }}
      />
    );
  }
  if (view === 'done') return <Done mission={mission} fromCheckup={fromCheckup} milestone={!hadFirstRun && !fromCheckup && firstRunDone(s)} />;

  const step = steps[index];
  const isLast = single || index === steps.length - 1;
  const chosen = mission.choose?.options.find((o) => o.id === choice);
  return (
    <StepView
      key={`${index}-${choice ?? ''}`}
      mission={mission}
      steps={steps}
      step={step}
      index={index}
      choice={choice}
      choiceLabel={chosen?.label}
      onChangeChoice={() => show('choose')}
      onBack={back}
      onNext={() => (isLast ? finish() : show(index + 1))}
      isLast={isLast}
    />
  );
}

function roomName(mission: Mission): string {
  return (ROOMS.find((r) => r.id === mission.room)?.name ?? '').replace('\u00ad', '');
}

function Intro({ mission, onStart, onNotUsed }: { mission: Mission; onStart: () => void; onNotUsed: () => void }) {
  return (
    <GlossaryScope>
    <main class="screen">
      <BackLink href={`#/kamer/${mission.room}`} label={roomName(mission)} />
      <span class="chip busy big">
        {roomName(mission)} {'·'} ongeveer {mission.minutes} minuten
      </span>
      <h1 class="h1 large">{mission.title}</h1>
      <ReadAloud />

      <section class="card">
        <h2 class="h3">Waarom?</h2>
        {mission.why.map((t) => (
          <p class="body" key={t}><GText text={t} /></p>
        ))}
      </section>

      {mission.changes && (
        <section class="card">
          <h2 class="h3">Wat verandert er voor u?</h2>
          {mission.changes.map((t) => (
            <p class="body" key={t}><GText text={t} /></p>
          ))}
        </section>
      )}

      <section>
        <h2 class="h3">Wat hebt u nodig?</h2>
        <ul class="needs">
          {mission.needs.map((n) => (
            <li key={n}>
              <Icon name="check" size={22} strokeWidth={2.2} />
              <span><GText text={n} /></span>
            </li>
          ))}
        </ul>
      </section>

      <Sources lines={sourceLines(mission.id)} />

      <div class="actions">
        <button type="button" class="btn primary" onClick={onStart}>
          Ik begin
          <Icon name="arrowRight" size={22} strokeWidth={2.2} />
        </button>
        {mission.notUsed && (
          <button type="button" class="btn secondary" onClick={onNotUsed}>
            {mission.notUsed}
          </button>
        )}
        <a class="btn secondary quiet" href={`#/kamer/${mission.room}`}>Liever later</a>
      </div>

      <PrintLink id={mission.id} />
    </main>
    </GlossaryScope>
  );
}

function ChooseView(props: { mission: Mission; current?: string; onBack: () => void; onChoose: (id: string) => void }) {
  const { mission, current, onBack, onChoose } = props;
  if (!mission.choose) return null;
  return (
    <main class="screen">
      <button type="button" class="back" onClick={onBack}>
        <Icon name="arrowLeft" size={22} strokeWidth={2.2} />
        Vorige
      </button>
      <div class="muted strong">{mission.title}</div>
      <h1 class="h1">{mission.choose.question}</h1>
      <div class="choice-list">
        {mission.choose.options.map((o) => (
          <button type="button" key={o.id} class={`choice ${current === o.id ? 'selected' : ''}`} onClick={() => onChoose(o.id)}>
            <span>
              {o.label}
              {o.hint && <span class="choice-hint">{o.hint}</span>}
            </span>
            <Icon name="arrowRight" size={22} strokeWidth={2.2} />
          </button>
        ))}
      </div>
    </main>
  );
}

export function platformBlocks(step: Step, platform: Platform): { heading?: string; blocks: Block[] }[] {
  const parts: { heading?: string; blocks: Block[] }[] = [];
  if (platform === 'other') {
    if (step.ios) parts.push({ heading: 'Op een iPhone', blocks: step.ios });
    if (step.android) parts.push({ heading: 'Op een Android-gsm', blocks: step.android });
  } else {
    const own = platform === 'ios' ? step.ios : step.android;
    if (own) parts.push({ blocks: own });
  }
  return parts;
}

function StepView(props: {
  mission: Mission;
  steps: Step[];
  step: Step;
  index: number;
  choice?: string;
  choiceLabel?: string;
  isLast: boolean;
  onChangeChoice: () => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const { mission, steps, step, index, choice, choiceLabel, isLast, onChangeChoice, onBack, onNext } = props;
  const platform = usePlatform();
  const [stuck, setStuck] = useState(false);
  const total = steps.length;
  const hasVariants = Boolean(step.ios || step.android);
  const choiceBlocks = choice && step.byChoice ? step.byChoice[choice] : undefined;
  const { card } = useAppState();
  const noBank = step.blocks.some((b) => b.type === 'card-form') && !hasBank(card);
  /** Asked once whether the person really wants to go on without a bank. */
  const [asked, setAsked] = useState(false);
  const goOn = () => (noBank && !asked ? setAsked(true) : onNext());

  return (
    <GlossaryScope>
    <main class="screen">
      <button type="button" class="back" onClick={onBack}>
        <Icon name="arrowLeft" size={22} strokeWidth={2.2} />
        Vorige
      </button>

      <div class="progress" aria-hidden="true">
        {steps.map((_, i) => (
          <span key={i} class={i <= index ? 'on' : ''} />
        ))}
      </div>
      <div class="muted strong" data-read>
        Stap {index + 1} van {total} {'·'} {mission.title}
      </div>

      <h1 class="h1">{step.title}</h1>
      <ReadAloud />

      {choiceLabel && (step.only || step.notFor || (choice && step.byChoice?.[choice]?.length)) && (
        <div class="switch">
          <span class="muted small">Uitleg voor: {choiceLabel}</span>
          <button type="button" onClick={onChangeChoice}>Andere keuze</button>
        </div>
      )}
      {hasVariants && <PlatformSwitch platform={platform} />}

      <Blocks blocks={step.blocks} />
      {choiceBlocks && <Blocks blocks={choiceBlocks} />}
      {platformBlocks(step, platform).map((part, i) => (
        <div key={i} class="variant">
          {part.heading && <h2 class="h3">{part.heading}</h2>}
          <Blocks blocks={part.blocks} />
        </div>
      ))}

      {stuck && <StuckPanel askHref={`#/vraaghulp/${mission.id}/${index + 1}`} onSkip={onNext} onClose={() => setStuck(false)} />}

      {noBank && asked && <NoBankPanel phoneOnly={card.bankId !== ''} onGoOn={onNext} onClose={() => setAsked(false)} />}

      <div class="actions">
        <button type="button" class="btn primary" onClick={goOn}>
          {step.readOnly && !isLast ? (
            <>
              Verder
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </>
          ) : (
            <>
              <Icon name="check" size={22} strokeWidth={2.4} />
              {step.readOnly ? 'Klaar' : isLast ? 'Gelukt, klaar' : 'Gelukt, volgende'}
            </>
          )}
        </button>
        <div class="two-buttons">
          <button type="button" class="btn secondary" onClick={() => setStuck(true)}>Ik zit vast</button>
          <a class="btn secondary quiet" href={`#/kamer/${mission.room}`}>Later</a>
        </div>
      </div>

      <a class="handoff-link" href={`#/overzetten/naar/${mission.id}/${index}`}>
        <Icon name="laptop" size={20} />
        Lees deze stap op een tablet of tweede gsm
      </a>
      <PrintLink id={mission.id} />

      <StepFeedback
        key={`${mission.id}-${index}`}
        missionId={mission.id}
        missionTitle={mission.title}
        stepNumber={index + 1}
        stepTotal={total}
        stepTitle={step.title}
        choiceLabel={choiceLabel}
        platformLabel={platform ? PLATFORM_NAMES[platform] : undefined}
      />
    </main>
    </GlossaryScope>
  );
}

/** The bank's number is half of the emergency card, so nobody should skip it without noticing. */
function NoBankPanel({ phoneOnly, onGoOn, onClose }: { phoneOnly: boolean; onGoOn: () => void; onClose: () => void }) {
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    panel.current?.scrollIntoView({ block: 'center' });
    panel.current?.focus({ preventScroll: true });
  }, []);
  const choose = () => {
    onClose();
    const field = document.querySelector<HTMLElement>('main .form select');
    field?.scrollIntoView({ block: 'center' });
    field?.focus({ preventScroll: true });
  };
  return (
    <section class="card stuck" role="region" aria-label="Uw bank" tabIndex={-1} ref={panel}>
      <h2 class="h3">{phoneOnly ? 'Er staat nog geen nummer van uw bank. Toch verdergaan?' : 'U koos nog geen bank. Toch verdergaan?'}</h2>
      <p class="body">Dan staat het nummer van uw bank niet op uw noodkaart, en ook niet in uw contacten. U kunt het later nog aanvullen.</p>
      <div class="two-buttons">
        <button type="button" class="btn secondary" onClick={choose}>{phoneOnly ? 'Nummer invullen' : 'Ik kies mijn bank'}</button>
        <button type="button" class="btn secondary quiet" onClick={onGoOn}>Ga toch verder</button>
      </div>
    </section>
  );
}

/** Closed at first: who wants to know can look, the others don't have to read it. */
function Sources({ lines }: { lines: string[] }) {
  if (lines.length === 0) return null;
  return (
    <details class="sources">
      <summary>Waar komt deze uitleg vandaan?</summary>
      {lines.map((x) => (
        <p key={x}>{x}</p>
      ))}
    </details>
  );
}

function PrintLink({ id }: { id: string }) {
  return (
    <a class="handoff-link" href={`#/afdrukken/${id}`}>
      <Icon name="printer" size={20} />
      Liever op papier? Druk de stappen af
    </a>
  );
}

function PlatformSwitch({ platform }: { platform: Platform }) {
  const options: Platform[] = ['ios', 'android'];
  return (
    <div class="switch" role="group" aria-label="Uitleg voor welk toestel?">
      <span class="muted small">Uitleg voor:</span>
      {options.map((p) => (
        <button
          type="button"
          key={p}
          class={platform === p ? 'on' : ''}
          aria-pressed={platform === p}
          onClick={() => update((st) => ({ ...st, platform: p }))}
        >
          {PLATFORM_NAMES[p]}
        </button>
      ))}
    </div>
  );
}

function StuckPanel({ askHref, onSkip, onClose }: { askHref: string; onSkip: () => void; onClose: () => void }) {
  const helper = useAppState().card.helperName.trim();
  return (
    <section class="card stuck" role="region" aria-label="Hulp">
      <h2 class="h3">Geen probleem. Hoe wilt u verder?</h2>
      <ul class="stuck-list">
        <li>
          <Icon name="person" />
          <span>
            <strong>Vraag het aan iemand die u vertrouwt.</strong> Zit die persoon naast u? Toon dan dit scherm. Zit die persoon ergens anders? Stuur
            een bericht. Dan ziet hij of zij dezelfde uitleg als u.
            <a class="btn secondary" href={askHref}>
              {helper ? `Vraag hulp aan ${helper}` : 'Vraag hulp met een bericht'}
            </a>
          </span>
        </li>
        <li>
          <Icon name="phone" />
          <span>
            <strong>Hulp in uw buurt:</strong> bel gratis{' '}
            <a href={`tel:${NUMBERS.digibank.tel}`}>{NUMBERS.digibank.value}</a> en vraag naar een digibank.
          </span>
        </li>
        <li>
          <Icon name="arrowRight" />
          <span>
            <strong>Ziet uw scherm er anders uit?</strong> Zoek in de instellingen naar het vetgedrukte woord, of sla deze stap over en kom later terug.
          </span>
        </li>
      </ul>
      <div class="two-buttons">
        <button type="button" class="btn secondary" onClick={onSkip}>Stap overslaan</button>
        <button type="button" class="btn secondary quiet" onClick={onClose}>Sluiten</button>
      </div>
    </section>
  );
}

function Done({ mission, fromCheckup, milestone }: { mission: Mission; fromCheckup: boolean; milestone: boolean }) {
  const s = useAppState();
  const next = fromCheckup || milestone ? undefined : nextMission(s);
  return (
    <GlossaryScope>
    <main class="screen center">
      <div class="done-mark" aria-hidden="true">
        <Icon name="check" size={44} strokeWidth={3} />
      </div>
      <div class="eyebrow good">Goed gedaan!</div>
      <p class="done-mission">Opdracht klaar: {mission.title}</p>
      <h1 class="h1 large">{mission.doneTitle}</h1>
      <ReadAloud />
      <section class="card left">
        <h2 class="h3">Hoe gaat het voortaan?</h2>
        {mission.doneText.map((t) => (
          <p class="body" key={t}><GText text={t} /></p>
        ))}
      </section>
      <div class="actions">
        {next ? (
          <>
            <p class="muted">
              Volgende stap: <strong>{next.title}</strong>
            </p>
            <a class="btn primary" href={`#/missie/${next.id}`}>
              Volgende stap
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          </>
        ) : null}
        {milestone && (
          <a class="btn primary" href="#/belangrijkste">
            Verder
            <Icon name="arrowRight" size={22} strokeWidth={2.2} />
          </a>
        )}
        {fromCheckup && (
          <a class="btn primary" href="#/controle/klaar">
            Terug naar uw jaarlijkse controle
          </a>
        )}
        <a class={`btn ${next || fromCheckup || milestone ? 'secondary' : 'primary'}`} href={`#/kamer/${mission.room}`}>
          Terug naar {roomName(mission)}
        </a>
      </div>
    </main>
    </GlossaryScope>
  );
}
