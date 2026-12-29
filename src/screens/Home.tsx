import { ROOMS } from '../content/rooms';
import { FIRST_RUN, firstRunDone, MISSIONS, MISSIONS_BY_ID, nextMission } from '../content/missions';
import type { Room } from '../content/types';
import { isSettled, today, update, useAppState, type AppState } from '../storage';
import { hasStarted, offerIcon } from '../install';
import { usePlatform } from '../platform';
import { checkupStatus, longDate, nextCheckup } from '../checkup';
import { CHECK_QUESTIONS } from '../content/checkup';
import { learnedCount, practiceStatus, testStatus } from '../practice';
import { TOPICS } from '../content/topics';
import { almostLabel } from '../skipped';
import { choiceFor, stepsFor } from '../helper';
import { Icon } from '../components/Icon';
import { BottomNav } from '../components/BottomNav';

type RoomStatus = 'done' | 'busy' | 'todo' | 'soon';

export const STATUS_LABEL: Record<RoomStatus, string> = {
  done: 'In orde',
  busy: 'Bezig',
  todo: 'Nog niet',
  soon: 'Binnenkort',
};

export function roomStatus(room: Room, s: AppState): RoomStatus {
  const missions = MISSIONS.filter((m) => m.room === room.id);
  if (missions.length === 0) return 'soon';
  const done = missions.filter((m) => isSettled(s, m.id)).length;
  if (done === missions.length) return 'done';
  if (done > 0 || missions.some((m) => s.progress[m.id] !== undefined)) return 'busy';
  return 'todo';
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Goedemorgen';
  if (h < 18) return 'Goedemiddag';
  return 'Goedenavond';
}

export function Home() {
  const s = useAppState();
  // What they were doing comes first, also when it isn't the next one in the order (Robbe, 29 December 2026: gone after a restart).
  const busy = s.progress[s.current] !== undefined ? MISSIONS_BY_ID[s.current] : undefined;
  const busySteps = busy ? stepsFor(busy, choiceFor(s, busy)).length : 0;
  const next = nextMission(s);
  // First count only the missions that matter most. "3 van 42" would only discourage people.
  const mostDone = firstRunDone(s);
  const counted = mostDone ? MISSIONS.map((m) => m.id) : FIRST_RUN;
  const doneCount = counted.filter((id) => isSettled(s, id)).length;
  const check = checkupStatus(s, today());
  const open = s.checkup.todo.length;
  const platform = usePlatform();
  // On top right after the introduction. Who has started already, sees the next step first.
  const iconFirst = !hasStarted(s);
  const iconCard = offerIcon(s, platform) && (
    <section class="card">
      <h2 class="h3">Zet De Huisbewaarder op uw {platform === 'ios' ? 'beginscherm' : 'startscherm'}</h2>
      <p class="body">
        Dan opent u de app met één tik.
        {platform === 'ios' && ' Uw voortgang blijft zo ook beter bewaard. Doe het best nu, voor uw eerste opdracht.'}
      </p>
      <div class="two-buttons">
        <a class="btn secondary" href="#/startscherm">
          Toon hoe
        </a>
        <button type="button" class="btn secondary" onClick={() => update((st) => ({ ...st, homeIcon: 'no' }))}>
          Nee, bedankt
        </button>
      </div>
    </section>
  );

  return (
    <>
      <main class="screen with-nav">
        <header class="topbar">
          <div>
            <div class="brand">De Huisbewaarder</div>
            <h1 class="h1">{greeting()}</h1>
          </div>
          <div class="topbar-buttons">
            <a class="icon-btn" href="#/tekst" aria-label="Tekst groter of kleiner maken">
              <span class="growing-a" aria-hidden="true">
                <span>A</span>
                <span>A</span>
                <span>A</span>
              </span>
              Tekst
            </a>
            <a class="icon-btn" href="#/over" aria-label="Menu: over De Huisbewaarder en instellingen">
              <Icon name="menu" />
              Menu
            </a>
          </div>
        </header>

        <a class="search-entry" href="#/zoeken">
          <Icon name="search" size={24} strokeWidth={2.2} />
          <span>Waar zoekt u hulp bij?</span>
        </a>

        {iconFirst && iconCard}

        {busy && (
          <section class="card next-step">
            <div class="eyebrow">U was hiermee bezig</div>
            <div class="next-title">{busy.title}</div>
            <div class="muted">
              Stap {Math.min(s.progress[busy.id] + 1, busySteps)} van {busySteps}
            </div>
            <a class="btn primary" href={`#/missie/${busy.id}`}>
              Verder
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          </section>
        )}

        {(check === 'due' || check === 'busy') && (
          <section class="card next-step">
            <div class="eyebrow">Jaarlijkse controle</div>
            <div class="next-title">Klopt alles nog?</div>
            <div class="muted">{CHECK_QUESTIONS.length} korte vragen {'·'} ongeveer 5 minuten</div>
            <a class="btn primary" href="#/controle">
              {check === 'busy' ? 'Verder' : 'Begin'}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          </section>
        )}
        {check === 'todo' && (
          <section class="card next-step">
            <div class="eyebrow">Na uw jaarlijkse controle</div>
            <div class="next-title">{open === 1 ? 'Nog één ding om na te kijken' : `Nog ${open} dingen om na te kijken`}</div>
            <a class="btn primary" href="#/controle/klaar">
              Toon de lijst
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          </section>
        )}

        {next && next.id === busy?.id ? null : next ? (
          <section class="card next-step">
            {mostDone && <p class="body">Het belangrijkste is klaar. Hebt u zin in meer?</p>}
            <div class="eyebrow">Uw volgende opdracht</div>
            <div class="next-title">{next.title}</div>
            <div class="muted">
              {ROOMS.find((r) => r.id === next.room)?.name.replace('­', '')} {'·'} {almostLabel(s, next).toLowerCase() || `ongeveer ${next.minutes} minuten`}
            </div>
            <a class={`btn ${busy ? 'secondary' : 'primary'}`} href={`#/missie/${next.id}`}>
              {s.progress[next.id] !== undefined ? 'Verder' : 'Begin'}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          </section>
        ) : check === 'new' || check === 'planned' ? (
          <section class="card next-step">
            <div class="eyebrow good">Uw hele huis is in orde</div>
            <div class="next-title">Goed gedaan.</div>
            <p class="body">Kijk elk jaar na of alles nog klopt. Uw volgende controle: {longDate(nextCheckup(s, today()))}.</p>
            <a class="btn secondary" href="#/controle">Zet een herinnering</a>
          </section>
        ) : null}

        {!iconFirst && iconCard}

        <section class="house">
          <div class={mostDone ? 'row-between' : undefined}>
            <h2 class="h2">Uw digitale huis</h2>
            {mostDone ? (
              <span class="muted small">
                {doneCount} van {counted.length} klaar
              </span>
            ) : (
              <a class="count-link" href="#/belangrijkste">
                {doneCount} van de {counted.length} belangrijkste klaar
                <Icon name="arrowRight" size={18} strokeWidth={2.4} />
              </a>
            )}
          </div>
          <svg class="roof" aria-hidden="true" viewBox="0 0 350 18" preserveAspectRatio="none">
            <path d="M6 17L175 2L344 17" />
          </svg>
          <div class="rooms">
            {ROOMS.map((room) => {
              const status = roomStatus(room, s);
              const inner = (
                <>
                  <Icon name={room.icon} size={26} strokeWidth={1.6} />
                  <span class="room-name">{room.name}</span>
                  <span class={`chip ${status}`}>{STATUS_LABEL[status]}</span>
                </>
              );
              return status === 'soon' ? (
                <div key={room.id} class="room soon" aria-label={`${room.name.replace('\u00ad', '')}: binnenkort`}>
                  {inner}
                </div>
              ) : (
                <a key={room.id} class={`room ${status}`} href={`#/kamer/${room.id}`}>
                  {inner}
                </a>
              );
            })}
          </div>
          <a class={`room wide ${practiceStatus(s)}`} href="#/oefenen">
            <Icon name="practice" size={26} strokeWidth={1.6} />
            <span class="wide-text">
              <span class="room-name">Oefenhoek</span>
              <span class="muted small">
                {practiceStatus(s) === 'todo'
                  ? 'Leer oplichting herkennen, en test uzelf'
                  : `Leren: ${learnedCount(s.practice)} van ${TOPICS.length} · Oefenen: ${{ done: 'klaar', busy: 'bezig', todo: 'nog niet' }[testStatus(s.practice)]}`}
              </span>
            </span>
            <span class={`chip ${practiceStatus(s)}`}>{STATUS_LABEL[practiceStatus(s)]}</span>
          </a>
          <a class="handoff-link" href="#/overzicht">
            <Icon name="printer" size={20} />
            Overzicht van alle opdrachten
          </a>
          <a class="handoff-link" href="#/controle">
            <Icon name="clock" size={20} />
            Jaarlijkse controle: klopt alles nog?
          </a>
          <a class="handoff-link" href="#/vraaghulp">
            <Icon name="person" size={20} />
            Vraag hulp aan iemand die u vertrouwt
          </a>
        </section>

      </main>
      <BottomNav />
    </>
  );
}
