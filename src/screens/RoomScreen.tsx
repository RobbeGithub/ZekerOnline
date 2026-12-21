import { ROOMS } from '../content/rooms';
import { MISSIONS } from '../content/missions';
import { useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { roomStatus, STATUS_LABEL } from './Home';

function shortDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${Number(d)}/${Number(m)}/${y}`;
}

export function RoomScreen({ id }: { id: string }) {
  const s = useAppState();
  const room = ROOMS.find((r) => r.id === id);
  if (!room) {
    return (
      <main class="screen">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Deze kamer bestaat niet</h1>
      </main>
    );
  }
  const missions = MISSIONS.filter((m) => m.room === room.id);
  const status = roomStatus(room, s);

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <div class="room-head">
          <Icon name={room.icon} size={34} strokeWidth={1.6} />
          <div>
            <h1 class="h1">{room.name.replace('\u00ad', '')}</h1>
            <div class="muted">{room.about}</div>
          </div>
        </div>
        <span class={`chip big ${status}`}>{STATUS_LABEL[status]}</span>

        <div class="choice-list">
          {missions.map((m) => {
            const done = s.done[m.id];
            const notNeeded = s.notNeeded[m.id];
            const busy = s.progress[m.id] !== undefined;
            const label = done
              ? `Klaar op ${shortDate(done)}`
              : notNeeded
                ? 'Niet nodig voor u'
                : busy
                  ? 'Bezig'
                  : `Ongeveer ${m.minutes} minuten`;
            const chip = done || notNeeded ? 'done' : busy ? 'busy' : 'todo';
            return (
              <a key={m.id} class="choice mission-row" href={`#/missie/${m.id}`}>
                <span>
                  {m.title}
                  <span class={`chip ${chip}`}>{label}</span>
                </span>
                <Icon name={done || notNeeded ? 'check' : 'arrowRight'} size={22} strokeWidth={2.2} />
              </a>
            );
          })}
        </div>

        {room.extras && room.extras.length > 0 && (
          <div class="choice-list">
            {room.extras.map((x) => (
              <a key={x.href} class="choice quiet" href={x.href}>
                <span>{x.label}</span>
                <Icon name="arrowRight" size={22} strokeWidth={2.2} />
              </a>
            ))}
          </div>
        )}

        <p class="beta-note">Wilt u iets opnieuw doen? Tik erop. U kunt elke stap zo vaak doen als u wilt.</p>
      </main>
      <BottomNav />
    </>
  );
}
