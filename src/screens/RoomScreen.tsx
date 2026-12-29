import { ROOMS } from '../content/rooms';
import { MISSIONS } from '../content/missions';
import { useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { roomStatus, STATUS_LABEL } from './Home';
import { MissionRow } from '../components/MissionRow';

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
          <h1 class="h1">{room.name.replace('\u00ad', '')}</h1>
        </div>
        <p class="body">{room.why}</p>
        <span class={`chip big ${status}`}>{STATUS_LABEL[status]}</span>

        <div class="choice-list">
          {missions.map((m) => (
            <MissionRow key={m.id} mission={m} />
          ))}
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
