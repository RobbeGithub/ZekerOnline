import { useState } from 'preact/hooks';
import { MISSIONS_BY_ID, nextMission } from '../content/missions';
import { ROOMS } from '../content/rooms';
import type { Block, Mission, Platform, Step } from '../content/types';
import { NUMBERS } from '../content/numbers';
import { sourceLines } from '../content/sources';
import { today, update, useAppState } from '../storage';
import { withoutTodo } from '../checkup';
import { stepsFor } from '../helper';
import { PLATFORM_NAMES, usePlatform } from '../platform';
import { Blocks } from '../components/Blocks';
import { BackLink } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { StepFeedback } from '../components/StepFeedback';
import { GlossaryScope, GText } from '../components/Glossary';
import { ReadAloud } from '../components/ReadAloud';

type Phase = 'intro' | 'choose' | 'steps' | 'done';

export function MissionScreen({ id }: { id: string }) {
  const s = useAppState();
  const mission: Mission | undefined = MISSIONS_BY_ID[id];
  const saved = s.progress[id];
  const [phase, setPhase] = useState<Phase>(saved !== undefined && !s.done[id] ? 'steps' : 'intro');
  const [index, setIndex] = useState<number>(saved ?? 0);
  /** This mission was on the list of the yearly check-up: go back there afterwards. */
  const [fromCheckup] = useState<boolean>(s.checkup.todo.includes(id));

  if (!mission) {
    return (
      <main class="screen">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Deze stap bestaat niet (meer)</h1>
      </main>
    );
  }

  const choice = s.choices[id];
  const steps = stepsFor(mission, choice);

  const goToStep = (i: number) => {
    setIndex(i);
    update((st) => ({ ...st, progress: { ...st.progress, [id]: i } }));
    window.scrollTo(0, 0);
  };

  const finish = () => {
    update((st) => {
      const progress = { ...st.progress };
      delete progress[id];
      const notNeeded = { ...st.notNeeded };
      delete notNeeded[id];
      return withoutTodo({ ...st, done: { ...st.done, [id]: today() }, progress, notNeeded }, id);
    });
    setPhase('done');
    window.scrollTo(0, 0);
  };

  const markNotNeeded = () => {
    update((st) => {
      const progress = { ...st.progress };
      delete progress[id];
      return withoutTodo({ ...st, notNeeded: { ...st.notNeeded, [id]: today() }, progress }, id);
    });
    location.hash = fromCheckup ? '#/controle/klaar' : `#/kamer/${mission.room}`;
  };

  const start = () => {
    if (mission.choose && !choice) {
      setPhase('choose');
      window.scrollTo(0, 0);
    } else {
      setPhase('steps');
      goToStep(Math.min(index, steps.length - 1));
    }
  };

  if (phase === 'intro') return <Intro mission={mission} onStart={start} onNotUsed={markNotNeeded} />;
  if (phase === 'choose' && mission.choose) {
    return (
      <ChooseView
        mission={mission}
        current={choice}
        onBack={() => setPhase('intro')}
        onChoose={(optionId) => {
          update((st) => ({ ...st, choices: { ...st.choices, [id]: optionId } }));
          setPhase('steps');
          goToStep(0);
        }}
      />
    );
  }
  if (phase === 'done') return <Done mission={mission} fromCheckup={fromCheckup} />;

  const safeIndex = Math.min(index, steps.length - 1);
  const step = steps[safeIndex];
  const isLast = safeIndex === steps.length - 1;
  const chosen = mission.choose?.options.find((o) => o.id === choice);
  return (
    <StepView
      key={`${safeIndex}-${choice ?? ''}`}
      mission={mission}
      steps={steps}
      step={step}
      index={safeIndex}
      choice={choice}
      choiceLabel={chosen?.label}
      onChangeChoice={() => setPhase('choose')}
      onBack={() => (safeIndex === 0 ? setPhase(mission.choose ? 'choose' : 'intro') : goToStep(safeIndex - 1))}
      onNext={() => (isLast ? finish() : goToStep(safeIndex + 1))}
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

      {mission.checkedOn === null && (
        <p class="beta-note">Proefversie: deze uitleg is nog niet op elk toestel getest.</p>
      )}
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

      <div class="actions">
        <button type="button" class="btn primary" onClick={onNext}>
          <Icon name="check" size={22} strokeWidth={2.4} />
          {isLast ? 'Gelukt, klaar' : 'Gelukt, volgende'}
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

function Done({ mission, fromCheckup }: { mission: Mission; fromCheckup: boolean }) {
  const s = useAppState();
  const next = fromCheckup ? undefined : nextMission(s);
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
        {fromCheckup && (
          <a class="btn primary" href="#/controle/klaar">
            Terug naar uw jaarlijkse controle
          </a>
        )}
        <a class={`btn ${next || fromCheckup ? 'secondary' : 'primary'}`} href={`#/kamer/${mission.room}`}>
          Terug naar {roomName(mission)}
        </a>
      </div>
    </main>
    </GlossaryScope>
  );
}
