import { FIRST_RUN, MISSIONS_BY_ID } from '../content/missions';
import { isSettled, useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { MissionRow } from '../components/MissionRow';

/** #/belangrijkste, until they're all done (then Milestone.tsx): which ones "3 van de 13 belangrijkste" on the first screen are (Robbe, 29 December 2026). */
export function Important() {
  const s = useAppState();
  const done = FIRST_RUN.filter((id) => isSettled(s, id)).length;
  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">De {FIRST_RUN.length} belangrijkste opdrachten</h1>
        <p class="body">
          {done === 0 ? 'Doe ze liefst in deze volgorde.' : `U hebt er al ${done} klaar. Doe ze liefst in deze volgorde.`}
        </p>
        <div class="choice-list">
          {FIRST_RUN.map((id, i) => (
            <MissionRow key={id} mission={MISSIONS_BY_ID[id]} nr={i + 1} />
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
