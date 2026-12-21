import { useState } from 'preact/hooks';
import { FIRST_RUN, MISSIONS_BY_ID } from '../content/missions';
import { ROOMS } from '../content/rooms';
import type { Block, Mission, Platform, Step } from '../content/types';
import { NUMBERS } from '../content/numbers';
import { today, update, useAppState } from '../storage';
import { PLATFORM_NAMES, usePlatform } from '../platform';
import { Blocks } from '../components/Blocks';
import { BackLink } from '../components/BottomNav';
import { Icon } from '../components/Icon';

type Phase = 'intro' | 'steps' | 'done';

export function MissionScreen({ id }: { id: string }) {
  const s = useAppState();
  const mission: Mission | undefined = MISSIONS_BY_ID[id];
  const saved = s.progress[id];
  const [phase, setPhase] = useState<Phase>(saved !== undefined && !s.done[id] ? 'steps' : 'intro');
  const [index, setIndex] = useState<number>(saved ?? 0);

  if (!mission) {
    return (
      <main class="screen">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Deze stap bestaat niet (meer)</h1>
      </main>
    );
  }

  const goToStep = (i: number) => {
    setIndex(i);
    update((st) => ({ ...st, progress: { ...st.progress, [id]: i } }));
    window.scrollTo(0, 0);
  };

  const finish = () => {
    update((st) => {
      const progress = { ...st.progress };
      delete progress[id];
      return { ...st, done: { ...st.done, [id]: today() }, progress };
    });
    setPhase('done');
    window.scrollTo(0, 0);
  };

  if (phase === 'intro') return <Intro mission={mission} onStart={() => { setPhase('steps'); goToStep(index); }} />;
  if (phase === 'done') return <Done mission={mission} />;

  const step = mission.steps[index];
  const isLast = index === mission.steps.length - 1;
  return (
    <StepView
      key={index}
      mission={mission}
      step={step}
      index={index}
      onBack={() => (index === 0 ? setPhase('intro') : goToStep(index - 1))}
      onNext={() => (isLast ? finish() : goToStep(index + 1))}
      isLast={isLast}
    />
  );
}

function roomName(mission: Mission): string {
  return (ROOMS.find((r) => r.id === mission.room)?.name ?? '').replace('­', '');
}

function Intro({ mission, onStart }: { mission: Mission; onStart: () => void }) {
  return (
    <main class="screen">
      <BackLink href="#/" label="Uw huis" />
      <span class="chip busy big">
        {roomName(mission)} {'·'} ongeveer {mission.minutes} minuten
      </span>
      <h1 class="h1 large">{mission.title}</h1>

      <section class="card">
        <h2 class="h3">Waarom?</h2>
        {mission.why.map((t) => (
          <p class="body" key={t}>{t}</p>
        ))}
      </section>

      {mission.changes && (
        <section class="card">
          <h2 class="h3">Wat verandert er voor u?</h2>
          {mission.changes.map((t) => (
            <p class="body" key={t}>{t}</p>
          ))}
        </section>
      )}

      <section>
        <h2 class="h3">Wat hebt u nodig?</h2>
        <ul class="needs">
          {mission.needs.map((n) => (
            <li key={n}>
              <Icon name="check" size={22} strokeWidth={2.2} />
              {n}
            </li>
          ))}
        </ul>
      </section>

      {mission.checkedOn === null && (
        <p class="beta-note">Proefversie: deze uitleg is nog niet op elk toestel getest.</p>
      )}

      <div class="actions">
        <button type="button" class="btn primary" onClick={onStart}>
          Ik begin
          <Icon name="arrowRight" size={22} strokeWidth={2.2} />
        </button>
        <a class="btn secondary" href="#/">Liever later</a>
      </div>
    </main>
  );
}

function platformBlocks(step: Step, platform: Platform): { heading?: string; blocks: Block[] }[] {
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
  step: Step;
  index: number;
  isLast: boolean;
  onBack: () => void;
  onNext: () => void;
}) {
  const { mission, step, index, isLast, onBack, onNext } = props;
  const platform = usePlatform();
  const [stuck, setStuck] = useState(false);
  const total = mission.steps.length;
  const hasVariants = Boolean(step.ios || step.android);

  return (
    <main class="screen">
      <button type="button" class="back" onClick={onBack}>
        <Icon name="arrowLeft" size={22} strokeWidth={2.2} />
        Vorige
      </button>

      <div class="progress" aria-hidden="true">
        {mission.steps.map((_, i) => (
          <span key={i} class={i <= index ? 'on' : ''} />
        ))}
      </div>
      <div class="muted strong">
        Stap {index + 1} van {total} {'·'} {mission.title}
      </div>

      <h1 class="h1">{step.title}</h1>

      {hasVariants && <PlatformSwitch platform={platform} />}

      <Blocks blocks={step.blocks} />
      {platformBlocks(step, platform).map((part, i) => (
        <div key={i} class="variant">
          {part.heading && <h2 class="h3">{part.heading}</h2>}
          <Blocks blocks={part.blocks} />
        </div>
      ))}

      {stuck && <StuckPanel onSkip={onNext} onClose={() => setStuck(false)} />}

      <div class="actions">
        <button type="button" class="btn primary" onClick={onNext}>
          <Icon name="check" size={22} strokeWidth={2.4} />
          {isLast ? 'Gelukt, klaar' : 'Gelukt, volgende'}
        </button>
        <div class="two-buttons">
          <button type="button" class="btn secondary" onClick={() => setStuck(true)}>Ik zit vast</button>
          <a class="btn secondary quiet" href="#/">Later</a>
        </div>
      </div>
    </main>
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

function StuckPanel({ onSkip, onClose }: { onSkip: () => void; onClose: () => void }) {
  return (
    <section class="card stuck" role="region" aria-label="Hulp">
      <h2 class="h3">Geen probleem. Hoe wilt u verder?</h2>
      <ul class="stuck-list">
        <li>
          <Icon name="person" />
          <span>
            <strong>Vraag het aan iemand die u vertrouwt.</strong> Toon hen dit scherm.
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
            <strong>Ziet uw scherm er anders uit?</strong> Sla deze stap over en kom later terug.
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

function Done({ mission }: { mission: Mission }) {
  const s = useAppState();
  const next = FIRST_RUN.map((id) => MISSIONS_BY_ID[id]).find((m) => m && !s.done[m.id]);
  return (
    <main class="screen center">
      <div class="done-mark" aria-hidden="true">
        <Icon name="check" size={44} strokeWidth={3} />
      </div>
      <div class="eyebrow good">Goed gedaan!</div>
      <h1 class="h1 large">{mission.doneTitle}</h1>
      <section class="card left">
        <h2 class="h3">Hoe gaat het voortaan?</h2>
        {mission.doneText.map((t) => (
          <p class="body" key={t}>{t}</p>
        ))}
      </section>
      <div class="actions">
        {next ? (
          <>
            <p class="muted">Volgende stap: {next.title.charAt(0).toLowerCase() + next.title.slice(1)}</p>
            <a class="btn primary" href={`#/missie/${next.id}`}>
              Volgende stap
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          </>
        ) : null}
        <a class={`btn ${next ? 'secondary' : 'primary'}`} href="#/">Terug naar uw huis</a>
      </div>
    </main>
  );
}
