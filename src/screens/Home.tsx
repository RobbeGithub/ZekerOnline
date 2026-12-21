import { ROOMS } from '../content/rooms';
import { FIRST_RUN, MISSIONS, MISSIONS_BY_ID } from '../content/missions';
import type { Room } from '../content/types';
import { useAppState, type AppState } from '../storage';
import { Icon } from '../components/Icon';
import { BottomNav } from '../components/BottomNav';

type RoomStatus = 'done' | 'busy' | 'todo' | 'soon';

const STATUS_LABEL: Record<RoomStatus, string> = {
  done: 'In orde',
  busy: 'Bezig',
  todo: 'Nog niet',
  soon: 'Binnenkort',
};

function roomStatus(room: Room, s: AppState): RoomStatus {
  const missions = MISSIONS.filter((m) => m.room === room.id);
  if (missions.length === 0) return 'soon';
  const done = missions.filter((m) => s.done[m.id]).length;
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
  const next = FIRST_RUN.map((id) => MISSIONS_BY_ID[id]).find((m) => m && !s.done[m.id]);
  const doneCount = MISSIONS.filter((m) => s.done[m.id]).length;

  return (
    <>
      <main class="screen with-nav">
        <header class="topbar">
          <div>
            <div class="brand">ZekerOnline</div>
            <h1 class="h1">{greeting()}</h1>
          </div>
          <a class="icon-btn" href="#/over" aria-label="Over ZekerOnline en instellingen">
            <Icon name="menu" />
          </a>
        </header>

        {next ? (
          <section class="card next-step">
            <div class="eyebrow">Uw volgende stap</div>
            <div class="next-title">{next.title}</div>
            <div class="muted">
              {ROOMS.find((r) => r.id === next.room)?.name.replace('­', '')} {'·'} ongeveer {next.minutes} minuten
            </div>
            <a class="btn primary" href={`#/missie/${next.id}`}>
              {s.progress[next.id] !== undefined ? 'Verder' : 'Begin'}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
          </section>
        ) : (
          <section class="card next-step">
            <div class="eyebrow good">Alles van deze versie is klaar</div>
            <div class="next-title">Goed gedaan.</div>
            <p class="body">Nieuwe stappen komen eraan. Kijk af en toe eens terug.</p>
          </section>
        )}

        <section class="house">
          <div class="row-between">
            <h2 class="h2">Uw digitale huis</h2>
            <span class="muted small">
              {doneCount} van {MISSIONS.length} klaar
            </span>
          </div>
          <svg class="roof" aria-hidden="true" viewBox="0 0 350 18" preserveAspectRatio="none">
            <path d="M6 17L175 2L344 17" />
          </svg>
          <div class="rooms">
            {ROOMS.map((room) => {
              const status = roomStatus(room, s);
              const missions = MISSIONS.filter((m) => m.room === room.id);
              const target = missions.find((m) => !s.done[m.id]) ?? missions[0];
              const inner = (
                <>
                  <Icon name={room.icon} size={26} strokeWidth={1.6} />
                  <span class="room-name">{room.name}</span>
                  <span class={`chip ${status}`}>{STATUS_LABEL[status]}</span>
                </>
              );
              return status === 'soon' ? (
                <div key={room.id} class="room soon" aria-label={`${room.name.replace('­', '')}: binnenkort`}>
                  {inner}
                </div>
              ) : (
                <a key={room.id} class={`room ${status}`} href={`#/missie/${target.id}`}>
                  {inner}
                </a>
              );
            })}
          </div>
        </section>

        <p class="beta-note">
          Proefversie. De uitleg is nog niet op elk toestel getest. Twijfelt u? Vraag het aan iemand die u vertrouwt.
        </p>
      </main>
      <BottomNav />
    </>
  );
}
