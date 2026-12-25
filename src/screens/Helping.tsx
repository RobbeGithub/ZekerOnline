import { useEffect, useRef } from 'preact/hooks';
import { helpHash, parseHelp, stepsFor } from '../helper';
import type { Platform } from '../content/types';
import { PLATFORM_NAMES } from '../platform';
import { Icon } from '../components/Icon';
import { GlossaryScope } from '../components/Glossary';
import { HelperBlocks } from '../components/HelperBlocks';
import { platformBlocks } from './MissionScreen';

/** After the first screen, go straight to the step: the advice above it has been read. */
let opened = false;

/**
 * What the helper sees after opening the link. Runs on the helper's own phone, so it changes nothing there:
 * the phone type and the choice live in the address, not in the helper's own settings.
 */
export function Helping({ id, step, platform, choice }: { id?: string; step?: string; platform?: string; choice?: string }) {
  const t = parseHelp(id, step, platform, choice);
  const frame = useRef<HTMLElement>(null);
  useEffect(() => {
    if (opened) frame.current?.scrollIntoView({ block: 'start' });
    opened = true;
  }, []);

  if (!t) {
    return (
      <main class="screen">
        <div class="eyebrow">U helpt iemand</div>
        <h1 class="h1">{id ? 'Deze stap vinden we niet' : 'Zo helpt u iemand met De Huis­bewaarder'}</h1>
        <p class="body">
          {id
            ? 'Misschien is de uitleg intussen veranderd. Bel de persoon die u wilt helpen, en vraag welke opdracht en welke stap er op het scherm staan.'
            : 'De Huisbewaarder is een gratis app die mensen stap voor stap helpt om veiliger online te zijn. Iemand kan u een link sturen naar de stap waar hij of zij vastzit. U ziet dan dezelfde uitleg.'}
        </p>
        <CallFirst />
        <Tips />
        <Footer />
      </main>
    );
  }

  const { mission, index } = t;
  const steps = stepsFor(mission, t.choice);
  const current = steps[index];
  const chosen = mission.choose?.options.find((o) => o.id === t.choice);
  const to = (change: Partial<typeof t>) => helpHash({ ...t, ...change });
  const phones: Platform[] = ['ios', 'android'];

  return (
    <GlossaryScope>
      <main class="screen">
        <div class="eyebrow">U helpt iemand</div>
        <h1 class="h1">Iemand vraagt uw hulp bij De Huis­bewaarder</h1>
        <p class="body">Hieronder ziet u dezelfde uitleg als de persoon die u de link stuurde.</p>
        <CallFirst />

        <section ref={frame} class="helper-frame" aria-label="Wat die persoon ziet">
          <div class="muted strong">
            Stap {index + 1} van {steps.length} {'·'} {mission.title}
          </div>
          <h2 class="h2">{current.title}</h2>

          {mission.choose && (
            <div class="switch" role="group" aria-label={mission.choose.question}>
              <span class="muted small">{chosen ? 'Uitleg voor:' : `Vraag eerst: ‘${mission.choose.question}’`}</span>
              {mission.choose.options.map((o) => (
                <a key={o.id} class={`switch-link${o.id === t.choice ? ' on' : ''}`} aria-current={o.id === t.choice ? 'true' : undefined} href={to({ choice: o.id, index: o.id === t.choice ? index : 0 })}>
                  {o.label}
                </a>
              ))}
            </div>
          )}
          {(current.ios || current.android) && (
            <div class="switch" role="group" aria-label="Welke gsm heeft die persoon?">
              <span class="muted small">Die persoon heeft een:</span>
              {phones.map((p) => (
                <a key={p} class={`switch-link${t.platform === p ? ' on' : ''}`} aria-current={t.platform === p ? 'true' : undefined} href={to({ platform: p })}>
                  {PLATFORM_NAMES[p]}
                </a>
              ))}
            </div>
          )}

          <HelperBlocks blocks={current.blocks} />
          {t.choice && current.byChoice?.[t.choice] && <HelperBlocks blocks={current.byChoice[t.choice]} />}
          {platformBlocks(current, t.platform).map((part, i) => (
            <div key={i} class="variant">
              {part.heading && <h3 class="h3">{part.heading}</h3>}
              <HelperBlocks blocks={part.blocks} />
            </div>
          ))}
        </section>

        <div class="two-buttons">
          {index > 0 && (
            <a class="btn secondary" href={to({ index: index - 1 })}>
              Vorige stap
            </a>
          )}
          {index < steps.length - 1 && (
            <a class="btn secondary" href={to({ index: index + 1 })}>
              Volgende stap
            </a>
          )}
        </div>
        {index === steps.length - 1 && <p class="muted">Dit is de laatste stap van deze opdracht.</p>}
        <Tips />
        <Footer />
      </main>
    </GlossaryScope>
  );
}

function CallFirst() {
  return (
    <div class="note warn">
      <Icon name="phone" size={22} />
      <span>
        <strong>Bel die persoon eerst zelf</strong>, op het nummer dat u al had. Dan weet u zeker dat het bericht echt is. Laat die persoon zelf
        tikken, en vraag nooit naar een wachtwoord of code.
      </span>
    </div>
  );
}

function Tips() {
  return (
    <section class="card">
      <h2 class="h3">Zo helpt u veilig</h2>
      <ul class="bullets">
        <li>Vraag telkens: ‘Wat zie je nu op je scherm?’ Zeg daarna pas waar die persoon moet tikken.</li>
        <li>Is er een wachtwoord of code nodig? Die persoon typt ze zelf in, en leest ze niet voor. Ook niet aan u.</li>
        <li>Neem de gsm niet over met een app zoals AnyDesk of TeamViewer. Zo leert die persoon dat dat normaal is, en oplichters vragen precies hetzelfde.</li>
        <li>Lukt het niet aan de telefoon? Spreek af en doe het samen.</li>
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <>
      <p class="muted">Wat u hier bekijkt, verandert niets op uw toestel, en ook niets op de gsm van die persoon.</p>
      <a class="handoff-link" href="#/uitleg">
        <Icon name="info" size={20} />
        Wat is De Huisbewaarder?
      </a>
    </>
  );
}
