import { useState } from 'preact/hooks';
import { ask, hasStarted, openedAsApp, useCanAsk } from '../install';
import { useAppState } from '../storage';
import { usePlatform } from '../platform';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

/** "Zet De Huisbewaarder op uw startscherm" (#/startscherm). See install.ts. */
export function Install() {
  const s = useAppState();
  const platform = usePlatform();
  const canAsk = useCanAsk();
  const [answer, setAnswer] = useState<'yes' | 'no' | null>(null);
  const ios = platform === 'ios';
  const screenName = ios ? 'beginscherm' : 'startscherm';

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Zet De Huis­bewaarder op uw {screenName}</h1>

        {openedAsApp() ? (
          <div class="note good">
            <Icon name="check" size={22} />
            <span>Dat is al gebeurd: u opende De Huisbewaarder met het icoon.</span>
          </div>
        ) : answer === 'yes' ? (
          <>
            <Done screenName={screenName} />
            <p class="body">Het kan even duren voor het icoon er staat. Open De Huisbewaarder voortaan daarmee.</p>
            <a class="btn primary" href="#/">
              Naar uw huis
            </a>
          </>
        ) : (
          <>
            <p class="body">Dan opent u De Huisbewaarder met één tik op een icoon, zoals een gewone app. Het is gratis.</p>

            {ios && hasStarted(s) && (
              <div class="note warn">
                <Icon name="alert" size={22} />
                <span>
                  U bent hier al begonnen. Op een iPhone begint het icoon met een leeg huis: uw voortgang en uw noodkaart komen niet mee.
                </span>
              </div>
            )}
            {ios && hasStarted(s) && (
              <section class="card">
                <h2 class="h3">Wat doet u dan het best?</h2>
                <p class="body">
                  <strong>Deed u nog maar weinig opdrachten?</strong> Begin opnieuw met het icoon. Safari kan uw voortgang wissen als u De Huisbewaarder een
                  week niet opent. Bij het icoon gebeurt dat niet.
                </p>
                <p class="body">
                  <strong>Deed u er al veel?</strong> Blijf De Huisbewaarder dan in Safari gebruiken, minstens één keer per week. Druk ook uw noodkaart af.
                </p>
              </section>
            )}

            {canAsk && !ios ? (
              <section class="card">
                <p class="body">Tik op de knop. Uw toestel vraagt dan of u De Huisbewaarder wilt installeren. Tik op ‘Installeren’.</p>
                <button type="button" class="btn primary" onClick={() => ask().then((yes) => setAnswer(yes ? 'yes' : 'no'))}>
                  Zet op mijn {screenName}
                </button>
              </section>
            ) : (
              <>
                {answer === 'no' && <p class="body strong">Het icoon is er niet gekomen. Wilt u het toch? Dan kan het ook zo:</p>}
                {ios ? <StepsIphone /> : platform === 'android' ? <StepsAndroid /> : <StepsComputer />}
                {platform !== 'other' && <Done screenName={screenName} />}
              </>
            )}

            <section class="card">
              <h2 class="h3">Apps haalt u toch alleen uit de winkel?</h2>
              <p class="body">
                Ja, en dat blijft zo. De Huisbewaarder is geen gewone app, maar een website met een eigen icoon. Die kan niet aan uw foto’s, uw contacten of
                uw andere apps.
              </p>
              <p class="body">Vraagt een website die u niet kent om iets te installeren? Doe het niet.</p>
            </section>

            <p class="muted small">
              Wilt u het icoon later weg hebben? Houd het ingedrukt, en kies om het te verwijderen.
              {ios && ' Op een iPhone is uw voortgang in De Huisbewaarder dan ook weg.'}
            </p>
          </>
        )}
      </main>
      <BottomNav />
    </>
  );
}

function Done({ screenName }: { screenName: string }) {
  return (
    <div class="note good">
      <Icon name="check" size={22} />
      <span>
        <strong>Gelukt als:</strong> u op uw {screenName} een blauw icoon met een huisje ziet, met ‘Huisbewaarder’ eronder.
      </span>
    </div>
  );
}

/** Words of Chrome: Google's own Dutch help page (web apps), December 2026. Other browsers and older versions differ. */
function StepsAndroid() {
  return (
    <section class="card">
      <h2 class="h3">Zo doet u het</h2>
      <ol class="bullets numbered">
        <li>Tik in uw browser op de drie puntjes (⋮) of de drie streepjes (☰).</li>
        <li>Zoek een regel met ‘installeren’ of ‘startscherm’, bijvoorbeeld ‘Installeren en snelkoppeling maken’ of ‘Toevoegen aan startscherm’. Tik erop.</li>
        <li>Tik op ‘Installeren’ of ‘Toevoegen’.</li>
      </ol>
      <p class="body">Lukt ‘Installeren’ niet? Kies dan de andere mogelijkheid, bijvoorbeeld ‘Snelle link maken’. Ook dan krijgt u een icoon.</p>
      <p class="muted small">Vindt u die regel niet? Open dehuisbewaarder.be dan in Chrome, en probeer het daar.</p>
    </section>
  );
}

/** Words: Apple's own Dutch iPhone guide ("Een website in een app veranderen in Safari"), December 2026. */
function StepsIphone() {
  return (
    <section class="card">
      <h2 class="h3">Zo doet u het</h2>
      <ol class="bullets numbered">
        <li>Open dehuisbewaarder.be in Safari.</li>
        <li>Tik op de deelknop: een vierkantje met een pijl naar boven. Ziet u die niet? Tik dan eerst op de menuknop van Safari, en daarna op ‘Deel’.</li>
        <li>Schuif naar beneden, en tik op ‘Zet op beginscherm’. Ziet u dat niet? Tik dan eerst op ‘Toon meer’.</li>
        <li>Zet ‘Open als webapp’ aan, als u dat ziet.</li>
        <li>Tik op ‘Voeg toe’.</li>
      </ol>
      <p class="body">Gebruik daarna altijd het icoon, en niet meer Safari. Anders staat uw voortgang op twee plaatsen. En Safari kan uw voortgang wissen als u een week niet langskomt.</p>
    </section>
  );
}

function StepsComputer() {
  return (
    <section class="card">
      <h2 class="h3">Dit is voor uw gsm of tablet</h2>
      <p class="body">Open dehuisbewaarder.be op uw gsm, en tik daar op ‘Menu’ en op ‘Zet op uw startscherm’.</p>
      <p class="body">Op een computer maakt u beter een bladwijzer: druk samen op Ctrl en D. Op een Mac: Command en D.</p>
    </section>
  );
}
