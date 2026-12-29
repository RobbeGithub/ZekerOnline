import type { Mission } from '../content/types';
import { useAppState } from '../storage';
import { shortDate } from '../format';
import { almostLabel } from '../skipped';
import { Icon } from './Icon';

/** One mission in a list, with how far the person is. `nr`: its place in the order of the most important ones. */
export function MissionRow({ mission: m, nr }: { mission: Mission; nr?: number }) {
  const s = useAppState();
  const done = s.done[m.id];
  const notNeeded = s.notNeeded[m.id];
  const busy = s.progress[m.id] !== undefined;
  const label = done
    ? `Klaar op ${shortDate(done)}`
    : notNeeded
      ? 'Niet nodig voor u'
      : busy
        ? almostLabel(s, m) || 'Bezig'
        : nr
          ? `Nog niet · ongeveer ${m.minutes} minuten`
          : `Ongeveer ${m.minutes} minuten`;
  const chip = done || notNeeded ? 'done' : busy ? 'busy' : 'todo';
  return (
    <a class="choice mission-row" href={`#/missie/${m.id}`}>
      <span>
        {nr ? `${nr}. ${m.title}` : m.title}
        <span class={`chip ${chip}`}>{label}</span>
      </span>
      <Icon name={done || notNeeded ? 'check' : 'arrowRight'} size={22} strokeWidth={2.2} />
    </a>
  );
}
