import { useAppState } from '../storage';
import { hasData, moveLater, moveNow, NEW_ADDRESS, NEW_HOME } from '../moving';
import { longDate } from '../checkup';
import { BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

/** On the old address, instead of the home screen, as soon as the new address works (see moving.ts). */
export function Moving() {
  const s = useAppState();
  const data = hasData(s);

  return (
    <>
      <main class="screen with-nav">
        {s.movedOn && <div class="eyebrow">De Huisbewaarder, vroeger ZekerOnline</div>}
        <h1 class="h1">{s.movedOn ? 'U bent al verhuisd' : 'We zijn verhuisd'}</h1>

        {s.movedOn ? (
          <>
            <p class="body">
              Op {longDate(s.movedOn)} nam u uw gegevens mee naar <strong>{NEW_ADDRESS}</strong>. Gebruik voortaan dat adres. Het oude icoon van
              ZekerOnline mag u van uw startscherm halen.
            </p>
            <a class="btn primary" href={NEW_HOME}>
              Open {NEW_ADDRESS}
              <Icon name="arrowRight" size={22} strokeWidth={2.2} />
            </a>
            <p class="body">Staan uw voortgang en uw noodkaart daar niet? Neem ze dan nog eens mee.</p>
            <button type="button" class="btn secondary" onClick={moveNow}>
              Neem mijn gegevens nog eens mee
            </button>
          </>
        ) : (
          <>
            <p class="body">
              ZekerOnline heet nu De Huisbewaarder, en woont op een eigen adres: <strong>{NEW_ADDRESS}</strong>. Het is dezelfde app, en ze blijft gratis.
              Op het oude adres komen er geen verbeteringen meer bij.
            </p>
            {data ? (
              <>
                <h2 class="h3">Zo verhuist u mee</h2>
                <ol class="bullets numbered">
                  <li>Tik hieronder op ‘Verhuis mee’.</li>
                  <li>Het nieuwe adres gaat open. Kijk of bovenaan {NEW_ADDRESS} staat.</li>
                  <li>Tik daar op ‘Overzetten’. Dan staan uw voortgang en uw noodkaart er ook.</li>
                </ol>
                <div class="note tip">
                  <Icon name="lock" size={22} />
                  <span>Uw gegevens blijven op dit toestel. Wij krijgen ze niet te zien.</span>
                </div>
                <button type="button" class="btn primary" onClick={moveNow}>
                  Verhuis mee
                  <Icon name="arrowRight" size={22} strokeWidth={2.2} />
                </button>
              </>
            ) : (
              <a class="btn primary" href={NEW_HOME}>
                Open {NEW_ADDRESS}
                <Icon name="arrowRight" size={22} strokeWidth={2.2} />
              </a>
            )}
            <button type="button" class="btn secondary" onClick={moveLater}>
              Later
            </button>
          </>
        )}
      </main>
      <BottomNav />
    </>
  );
}
