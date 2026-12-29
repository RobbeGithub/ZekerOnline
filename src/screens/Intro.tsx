import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { update, useAppState } from '../storage';
import { PLATFORM_NAMES, usePlatform } from '../platform';
import type { IconName, Platform, RoomId } from '../content/types';
import { ROOMS } from '../content/rooms';
import { CaretakerHouse } from '../components/CaretakerHouse';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';
import { TextSizeChoice } from '../components/TextSize';

/**
 * First-visit introduction: six short screens, one idea each (#/welkom, #/welkom/2 … 6, so the phone's own back button works).
 * Nothing moves on by itself: the person taps "Verder". The drawings move once, and not at all when the phone asks for less motion.
 * The longer explanation is on #/uitleg (HowItWorks).
 */
const SCREENS = [Caretaker, House, SmallSteps, Help, Never, YourPhone];

export function Intro({ step }: { step?: string }) {
  const { seenIntro } = useAppState();
  const heading = useRef<HTMLDivElement>(null);
  const last = SCREENS.length;
  const n = Math.min(last, Math.max(1, Math.floor(Number(step)) || 1));
  const Content = SCREENS[n - 1];

  // A screen reader starts at the title of the new screen, not at the button that is gone.
  useEffect(() => {
    if (n > 1) heading.current?.querySelector('h1')?.focus({ preventScroll: true });
  }, []);

  const finish = () => {
    update((st) => ({ ...st, seenIntro: true }));
    location.hash = '#/';
    window.scrollTo(0, 0);
  };

  return (
    <main class="screen intro">
      <div class="topbar">
        <ReadAloud />
        {n < last && <a class="intro-skip" href={`#/welkom/${last}`}>Overslaan</a>}
      </div>
      <div class="intro-count">
        <div class="progress" aria-hidden="true">
          {SCREENS.map((_, i) => <span key={i} class={i < n ? 'on' : ''} />)}
        </div>
        <span class="eyebrow">{n} van {last}</span>
      </div>
      <div class="intro-content" ref={heading}>
        <Content />
      </div>
      <div class="intro-nav">
        {n > 1 && <a class="btn secondary" href={n === 2 ? '#/welkom' : `#/welkom/${n - 1}`}>Terug</a>}
        {n < last ? (
          <a class="btn primary" href={`#/welkom/${n + 1}`}>
            Verder
            <Icon name="arrowRight" size={22} strokeWidth={2.2} />
          </a>
        ) : (
          <button type="button" class="btn primary" onClick={finish}>{seenIntro ? 'Klaar' : 'Begin'}</button>
        )}
      </div>
    </main>
  );
}

function Title({ children }: { children: ComponentChildren }) {
  return <h1 class="h1" tabIndex={-1}>{children}</h1>;
}

function Caretaker() {
  return (
    <>
      <CaretakerHouse />
      <Title>Welkom bij <span class="keep">De Huis­bewaarder</span></Title>
      <p class="body">Een huisbewaarder zorgt voor een huis. Hij houdt dieven buiten, en helpt als er iets misgaat.</p>
      <p class="body">Deze app doet dat samen met u, voor alles wat u online hebt.</p>
      <section class="intro-size">
        <h2 class="h3">Hoe groot wilt u de tekst?</h2>
        <TextSizeChoice />
      </section>
    </>
  );
}

/** All nine rooms, in the order of the home screen, in a few words each: the room's own page says more. */
const PLACES: Record<RoomId, string> = {
  voordeur: 'uw e-mail',
  ramen: 'gsm en computer',
  kluis: 'uw geld',
  brievenbus: 'uw berichten',
  woonkamer: 'sociale media',
  bureau: 'AI-apps en foto’s',
  gemeentehuis: 'itsme en overheid',
  zolder: 'oude accounts',
  noodkit: 'als het misgaat',
};

function House() {
  return (
    <>
      <Title>Uw digitale huis</Title>
      <p class="body">Alles wat u online hebt, is samen één huis. Net als een echt huis heeft het kamers.</p>
      <div class="intro-house">
        <svg viewBox="0 0 320 44" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="160,2 318,43 2,43" />
        </svg>
        <ul>
          {ROOMS.map((r, i) => {
            const name = r.id === 'brievenbus' ? 'Brievenbus' : r.name.replace('\u00ad', '');
            return (
              <li key={r.id} class="appear" style={{ animationDelay: `${0.3 + i * 0.25}s` }} data-read data-say={`${name}: ${PLACES[r.id]}.`}>
                <Icon name={r.icon} size={24} />
                <div>
                  <span>{name}</span>
                  <strong>{PLACES[r.id]}</strong>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <p class="body">De voordeur telt het meest: wie daar binnenraakt, raakt bijna overal binnen.</p>
    </>
  );
}

function SmallSteps() {
  return (
    <>
      <Title>In kleine stappen</Title>
      <div class="card" aria-hidden="true">
        <strong class="intro-example">Een opdracht</strong>
        {[1, 2, 3].map((k) => (
          <div key={k} class="intro-step">
            <span>Stap {k}</span>
            <span class={`chip big done appear later-${k}`}>Gelukt</span>
          </div>
        ))}
      </div>
      <p class="body">In elke kamer staan korte opdrachten. De meeste duren 10 tot 15 minuten.</p>
      <p class="body">Op het eerste scherm van de app staat altijd uw volgende opdracht. We beginnen met een noodkaart. Dan hebt u hulp bij de hand als er iets misgaat.</p>
      <p class="body">Stoppen mag altijd. De Huisbewaarder onthoudt waar u was.</p>
    </>
  );
}

const BUTTONS: { icon: IconName; tone: string; name: string; when: string }[] = [
  { icon: 'shield', tone: 'ic-blue', name: 'Is dit oplichting?', when: 'Kreeg u een vreemd bericht of telefoontje?' },
  { icon: 'alert', tone: 'ic-orange', name: 'Er ging iets mis', when: 'Tikte u toch op iets, betaalde u, of gaf u een code?' },
  { icon: 'card', tone: 'ic-blue', name: 'Noodkaart', when: 'Alle belangrijke nummers bij elkaar.' },
];

function Help() {
  return (
    <>
      <Title>Hulp staat onderaan</Title>
      <p class="body">Deze drie knoppen vindt u onderaan het eerste scherm:</p>
      <ul class="intro-list">
        {BUTTONS.map((b, i) => (
          <li key={b.name} class={`appear later-${i + 1}`} data-read data-say={`${b.name} ${b.when}`}>
            <Icon name={b.icon} size={30} class={b.tone} />
            <span>
              <strong>{b.name}</strong>
              {b.when}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

const NEVER = ['Uw wachtwoord of een code vragen', 'U opbellen of u een bericht sturen', 'Geld vragen of reclame tonen', 'Uw gegevens verzamelen'];

function Never() {
  return (
    <>
      <Title>Dit doen we nooit</Title>
      <ul class="intro-list">
        {NEVER.map((t, i) => (
          <li key={t} class={`appear later-${i + 1}`} data-read>
            <Icon name="cross" size={26} strokeWidth={3} class="ic-red" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <p class="body">Wat u invult, blijft op deze gsm.</p>
      <p class="body strong">Vraagt iemand ‘namens De Huisbewaarder’ toch een code? Dan is het oplichting.</p>
    </>
  );
}

function YourPhone() {
  const platform = usePlatform();
  const options: Platform[] = ['ios', 'android'];
  return (
    <>
      <Title>Welke gsm hebt u?</Title>
      <p class="body">Dan ziet u de uitleg die bij uw gsm past.</p>
      <div class="choice-list" role="group" aria-label="Welke gsm hebt u?">
        {options.map((p) => (
          <button
            type="button"
            key={p}
            class={`choice ${platform === p ? 'selected' : ''}`}
            aria-pressed={platform === p}
            onClick={() => update((st) => ({ ...st, platform: p }))}
          >
            <span>{PLATFORM_NAMES[p]}</span>
            {platform === p && <Icon name="check" size={24} strokeWidth={2.6} />}
          </button>
        ))}
      </div>
      <div class="note tip">
        <Icon name="person" size={22} />
        <span>Tip: doe het samen met iemand die u vertrouwt. Dat is gezelliger, en twee weten meer dan één.</span>
      </div>
    </>
  );
}
