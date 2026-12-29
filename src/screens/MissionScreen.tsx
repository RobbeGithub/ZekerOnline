import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { FIRST_RUN, firstRunDone, MISSIONS_BY_ID, nextMission } from '../content/missions';
import { CHECK_QUESTIONS } from '../content/checkup';
import { ROOMS } from '../content/rooms';
import type { Block, Mission, Platform, Skip, Step } from '../content/types';
import { NUMBERS } from '../content/numbers';
import { sourceLines } from '../content/sources';
import { getState, today, update, useAppState, type AppState } from '../storage';
import { hasBank } from '../mybank';
import { withoutTodo } from '../checkup';
import { choiceFor, stepsFor } from '../helper';
import { isAlmost, skippedSteps, withoutSkipped, withSkipped } from '../skipped';
import { PLATFORM_NAMES, usePlatform } from '../platform';
import { Blocks } from '../components/Blocks';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { StepFeedback } from '../components/StepFeedback';
import { GlossaryScope, GText } from '../components/Glossary';
import { ReadAloud } from '../components/ReadAloud';

/** What the screen shows: the first page, the question, a step (from 0), the steps that were skipped, or the last page. */
type View = 'intro' | 'choose' | 'almost' | 'done' | number;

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
  // "Verder" on the first screen, also for a skipped step or a finished mission that someone does again.
  if (s.current === id && s.progress[id] !== undefined) return s.progress[id];
  if (MISSIONS_BY_ID[id] && isAlmost(s, MISSIONS_BY_ID[id])) return typeof e?.view === 'number' ? e.view : 'almost';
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
  /** Been at the end already: only skipped steps are left. */
  const atEnd = useRef(Boolean(s.skipped[id]?.end));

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
    if (typeof v === 'number' && !(how === 'back' && getState().done[id])) update((st) => ({ ...st, progress: { ...st.progress, [id]: v }, current: single ? st.current : id }));
    // Back to the list of skipped steps: they only looked at one, so the first screen doesn't offer it.
    if (v === 'almost' && getState().current === id) update((st) => withoutCurrent(st, id));
    setView(v);
    window.scrollTo(0, 0);
  };

  useLayoutEffect(() => {
    writeEntry(view, 'replace');
    // Opened on a step, from a room for example: that's the one they are doing now. Only write when it changes: opening a mission
    // must not put back older data (walk.py, 29 December 2026).
    if (mission && typeof view === 'number' && !single && !s.done[id] && s.current !== id) update((st) => ({ ...st, current: id }));
    // Every step starts at the top, also after going back. New entries take this over, so give it back when leaving.
    history.scrollRestoration = 'manual';
    return () => {
      history.scrollRestoration = 'auto';
    };
  }, []);
  useEffect(() => {
    const onPop = () => {
      const e = entryOf(id);
      // The same page: only the explanation of a word was closed (Glossary.tsx).
      if (e && e.view !== view) show(e.view, 'back');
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
      return withoutTodo({ ...withoutCurrent(withoutSkipped(st, id), id), done: { ...st.done, [id]: today() }, progress, notNeeded }, id);
    });
    if (single) location.hash = '#/controle/klaar';
    else show('done');
  };

  /** After a step, or after skipping one: the next one, what is left of the skipped ones, or the last page. */
  const goOn = (from: number, over = 1) => {
    if (single) return finish();
    const now = getState();
    const left = skippedSteps(now, mission);
    if (!atEnd.current && from + over < steps.length) return show(from + over);
    atEnd.current = true;
    if (left.length === 0) return finish();
    update((st) => ({ ...withoutCurrent(st, id), progress: { ...st.progress, [id]: left[0] }, skipped: { ...st.skipped, [id]: { ...st.skipped[id], end: true } } }));
    show('almost');
  };

  const stepDone = () => {
    update((st) => withoutSkipped(st, id, [steps[index].title]));
    goOn(index);
  };

  /** `later`: the person still has to do it, so the mission stays open until then. A step to read is never owed. */
  const skip = (over: number, later: boolean) => {
    const titles = steps.slice(index, index + over).filter((x) => !x.readOnly).map((x) => x.title);
    // From the yearly check-up: it stays on that list.
    if (single && later) return void (location.hash = '#/controle/klaar');
    update((st) => (later && titles.length ? withSkipped(st, id, titles) : withoutSkipped(st, id, titles)));
    goOn(index, over);
  };

  const markNotNeeded = () => {
    update((st) => {
      const progress = { ...st.progress };
      delete progress[id];
      return withoutTodo({ ...withoutCurrent(withoutSkipped(st, id), id), notNeeded: { ...st.notNeeded, [id]: today() }, progress }, id);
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
  const left = skippedSteps(s, mission);
  if (view === 'almost' && left.length > 0) return <Almost mission={mission} steps={steps} left={left} fromCheckup={fromCheckup} onOpen={(i) => show(i)} onNotNeeded={finish} />;
  // Going back to the list of skipped steps when they are done by now: the last page.
  if (view === 'done' || view === 'almost') return <Done mission={mission} fromCheckup={fromCheckup} milestone={!hadFirstRun && !fromCheckup && firstRunDone(s)} />;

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
      onNext={stepDone}
      onSkip={skip}
      isLast={isLast || atEnd.current}
    />
  );
}

/** Finished, or "Later": the first screen doesn't offer it as the one they were doing any more. */
function withoutCurrent(s: AppState, id: string): AppState {
  return s.current === id ? { ...s, current: '' } : s;
}

function roomName(mission: Mission): string {
  return (ROOMS.find((r) => r.id === mission.room)?.name ?? '').replace('\u00ad', '');
}

function Intro({ mission, onStart, onNotUsed }: { mission: Mission; onStart: () => void; onNotUsed: () => void }) {
  return (
    <GlossaryScope>
    <main class="screen with-nav">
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
        <a class="btn secondary quiet" href={`#/kamer/${mission.room}`} onClick={() => update((st) => withoutCurrent(st, mission.id))}>Liever later</a>
      </div>

      <PrintLink id={mission.id} />
    </main>
    <BottomNav />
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
  onSkip: (over: number, later: boolean) => void;
}) {
  const { mission, steps, step, index, choice, choiceLabel, isLast, onChangeChoice, onBack, onNext, onSkip } = props;
  const platform = usePlatform();
  /** The box "Ik zit vast": how many steps its button skips, or 0 when it's closed. `help`: opened by a button such as "Ik ken de pincode niet". */
  const [stuck, setStuck] = useState<{ over: number; help: boolean } | null>(null);
  const total = steps.length;
  const hasVariants = Boolean(step.ios || step.android);
  const choiceBlocks = choice && step.byChoice ? step.byChoice[choice] : undefined;
  const { card } = useAppState();
  const noBank = step.blocks.some((b) => b.type === 'card-form') && !hasBank(card);
  /** Asked once whether the person really wants to go on without a bank. */
  const [asked, setAsked] = useState(false);
  const goOn = () => (noBank && !asked ? setAsked(true) : onNext());
  const skips = (step.skips ?? []).filter((k) => (!k.on || platform === 'other' || k.on === platform) && (!k.only || (choice !== undefined && k.only.includes(choice))));
  const skipBy = (k: Skip) => (k.help ? setStuck({ over: k.steps ?? 1, help: true }) : onSkip(k.steps ?? 1, Boolean(k.later)));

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
          <span class="muted small">U koos: {choiceLabel}</span>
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

      {stuck && <StuckPanel askHref={`#/vraaghulp/${mission.id}/${index + 1}`} help={stuck.help} over={stuck.over} onSkip={() => onSkip(stuck.over, true)} onClose={() => setStuck(null)} />}

      {noBank && asked && <NoBankPanel phoneOnly={card.bankId !== ''} onGoOn={() => onSkip(1, true)} onClose={() => setAsked(false)} />}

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
        {skips.map((k) => (
          <button type="button" key={k.label ?? ''} class="btn secondary" onClick={() => skipBy(k)}>{k.label ?? 'Stap overslaan'}</button>
        ))}
        <div class="two-buttons">
          <button type="button" class="btn secondary" onClick={() => setStuck({ over: 1, help: false })}>Ik zit vast</button>
          <a class="btn secondary quiet" href={`#/kamer/${mission.room}`} onClick={() => update((st) => withoutCurrent(st, mission.id))}>Later</a>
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

function StuckPanel(props: { askHref: string; help: boolean; over: number; onSkip: () => void; onClose: () => void }) {
  const { askHref, help, over, onSkip, onClose } = props;
  const helper = useAppState().card.helperName.trim();
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!help) return;
    panel.current?.scrollIntoView({ block: 'center' });
    panel.current?.focus({ preventScroll: true });
  }, [help]);
  return (
    <section class="card stuck" role="region" aria-label="Hulp" tabIndex={-1} ref={panel}>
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
        {!help && (
          <li>
            <Icon name="arrowRight" />
            <span>
              <strong>Ziet uw scherm er anders uit?</strong> Zoek naar een woord dat erop lijkt. Er gaat niets stuk als u alleen kijkt. Lukt het niet? Sla deze
              stap dan over, en kom later terug.
            </span>
          </li>
        )}
      </ul>
      <div class="two-buttons">
        <button type="button" class="btn secondary" onClick={onSkip}>{over > 1 ? `Sla ${over} stappen over` : 'Stap overslaan'}</button>
        <button type="button" class="btn secondary quiet" onClick={onClose}>Sluiten</button>
      </div>
    </section>
  );
}

/** The end of the mission, but a step was skipped. Never a dead end: "Niet nodig voor mij" finishes it anyway. */
function Almost(props: { mission: Mission; steps: Step[]; left: number[]; fromCheckup: boolean; onOpen: (i: number) => void; onNotNeeded: () => void }) {
  const { mission, steps, left, fromCheckup, onOpen, onNotNeeded } = props;
  const s = useAppState();
  const one = left.length === 1;
  const other = nextMission(s);
  const next = fromCheckup || !other || other.id === mission.id || isAlmost(s, other) ? undefined : other;
  /** All the important ones have been offered: without this, the same kind of page would follow, about another mission. */
  const seenAll = !next && !fromCheckup && FIRST_RUN.includes(mission.id) && !firstRunDone(s);
  return (
    <>
    <main class="screen with-nav">
      <BackLink href={fromCheckup ? '#/controle/klaar' : `#/kamer/${mission.room}`} label={fromCheckup ? 'Jaarlijkse controle' : roomName(mission)} />
      <div class="muted strong">{mission.title}</div>
      <h1 class="h1 large">Bijna klaar</h1>
      <ReadAloud />
      {seenAll && <p class="body">U hebt nu alle belangrijke opdrachten gezien.</p>}
      <p class="body">{one ? 'Deze stap sloeg u over:' : 'Deze stappen sloeg u over:'}</p>
      <div class="choice-list">
        {left.map((i) => (
          <button type="button" key={i} class="choice" onClick={() => onOpen(i)}>
            <span data-read>
              {steps[i].title}
              <span class="choice-hint">Doe die stap nu</span>
            </span>
            <Icon name="arrowRight" size={22} strokeWidth={2.2} />
          </button>
        ))}
      </div>
      <p class="body">Lukt het nu niet? Dat geeft niet. De Huisbewaarder onthoudt {one ? 'deze stap' : 'deze stappen'}. U vindt ze terug in de kamer ‘{roomName(mission)}’.</p>
      <div class="actions">
        {next ? (
          <a class="btn secondary" href={`#/missie/${next.id}`}>
            Later. Ga naar de volgende opdracht
          </a>
        ) : (
          <a class="btn secondary" href={fromCheckup ? '#/controle/klaar' : '#/'}>Later</a>
        )}
        <button type="button" class="btn secondary quiet" onClick={onNotNeeded}>{one ? 'Deze stap is niet nodig voor mij' : 'Deze stappen zijn niet nodig voor mij'}</button>
      </div>
    </main>
    <BottomNav />
    </>
  );
}

function Done({ mission, fromCheckup, milestone }: { mission: Mission; fromCheckup: boolean; milestone: boolean }) {
  const s = useAppState();
  const next = fromCheckup || milestone ? undefined : nextMission(s);
  return (
    <GlossaryScope>
    <main class="screen center with-nav">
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
              Volgende opdracht: <strong>{next.title}</strong>
            </p>
            <a class="btn primary" href={`#/missie/${next.id}`}>
              Volgende opdracht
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
    <BottomNav />
    </GlossaryScope>
  );
}
