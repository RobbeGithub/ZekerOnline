import { NUMBERS } from '../content/numbers';
import { usePlatform } from '../platform';
import { BackLink } from '../components/BottomNav';
import { Icon } from '../components/Icon';

/**
 * A discreet page for people who fear that a partner or relative is watching them.
 * Nothing about this page is stored: no progress, no "done", nothing in the app's state.
 */
export function Watched() {
  const platform = usePlatform();
  const leave = () => {
    // replace(), so the back button does not return here.
    location.replace('https://www.meteo.be/nl');
  };
  return (
    <main class="screen">
      <div class="row-between">
        <BackLink href="#/kamer/bureau" label="Bureau" />
        <button type="button" class="btn secondary quiet small-btn" onClick={leave}>
          Snel weg
        </button>
      </div>

      <h1 class="h1">Houdt iemand u in de gaten?</h1>
      <p class="body">
        Leest iemand uit uw omgeving uw berichten, volgt hij of zij waar u bent, of moet u uw codes afgeven? Dat is niet normaal, en u
        staat er niet alleen voor.
      </p>

      <div class="note danger">
        <Icon name="alert" size={22} />
        <span>
          In gevaar? Bel <a href={`tel:${NUMBERS.emergency.tel}`}>112</a>.
        </span>
      </div>

      <section class="card">
        <h2 class="h3">Eerst: praat met iemand</h2>
        <p class="body">
          Bel <a href={`tel:${NUMBERS.helpline1712.tel}`}>1712</a>. Dat is gratis en anoniem. Ze helpen u bedenken wat veilig is voor
          u.
        </p>
        <div class="note warn">
          <Icon name="alert" size={22} />
          <span>
            Als u iets uitzet, kan de ander dat merken. Dat kan gevaarlijk zijn. Bespreek daarom eerst wat u wilt doen. Bel liever met
            de telefoon van iemand die u vertrouwt.
          </span>
        </div>
      </section>

      <section class="card">
        <h2 class="h3">Wat u kunt nakijken, als het veilig is</h2>
        <ul class="bullets">
          <li>Met wie deelt uw gsm uw locatie?</li>
          <li>Staan er apps op uw gsm die u niet zelf hebt geïnstalleerd?</li>
          <li>Kent iemand anders de code van uw gsm, of het wachtwoord van uw e-mail?</li>
          <li>Is er een toestel van iemand anders aangemeld op uw account?</li>
        </ul>
        {platform !== 'android' && (
          <p class="body">
            <strong>Op een iPhone:</strong> Instellingen › Privacy en beveiliging › Veiligheidscontrole. Daar ziet u in één keer met wie
            u iets deelt. Er is ook een knop om snel weg te gaan.
          </p>
        )}
        {platform !== 'ios' && (
          <p class="body">
            <strong>Op een Android-gsm:</strong> kijk in Google Maps bij ‘Locatie delen’, en in Instellingen › Apps naar apps die u niet
            kent. Zoek in Instellingen naar ‘Veiligheidscontrole’: op sommige gsm’s bestaat die ook.
          </p>
        )}
      </section>

      <p class="beta-note">Deze pagina wordt niet bewaard in De Huisbewaarder. Ze staat niet bij uw voortgang.</p>
    </main>
  );
}
