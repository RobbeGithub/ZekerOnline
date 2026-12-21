import { NUMBERS } from '../content/numbers';
import { useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

export function EmergencyCard() {
  const { card } = useAppState();
  const hasOwn = Boolean(card.bankName || card.bankPhone || card.helperName || card.helperPhone);

  return (
    <>
      <main class="screen with-nav">
        <div class="no-print">
          <BackLink href="#/" label="Uw huis" />
        </div>
        <h1 class="h1 no-print">Uw noodkaart</h1>

        <article class="noodkaart">
          <h2 class="h2">Mijn noodkaart</h2>
          <dl>
            <div>
              <dt>Fraude met bank of kaart (dag en nacht)</dt>
              <dd>Fraudstop {NUMBERS.fraudstop.value}</dd>
            </div>
            {(card.bankName || card.bankPhone) && (
              <div>
                <dt>Mijn bank{card.bankName ? `: ${card.bankName}` : ''}</dt>
                {card.bankPhone ? <dd>{card.bankPhone}</dd> : <dd class="small-dd">Nummer: zie achterkant van uw bankkaart</dd>}
              </div>
            )}
            {(card.helperName || card.helperPhone) && (
              <div>
                <dt>Iemand die ik vertrouw{card.helperName ? `: ${card.helperName}` : ''}</dt>
                {card.helperPhone ? <dd>{card.helperPhone}</dd> : <dd class="small-dd">Nummer nog niet ingevuld</dd>}
              </div>
            )}
            <div>
              <dt>In gevaar</dt>
              <dd>112 {'·'} politie dringend 101</dd>
            </div>
            <div>
              <dt>Hulp met gsm of computer (gratis)</dt>
              <dd>1700, vraag naar een digibank</dd>
            </div>
            <div>
              <dt>Verdacht bericht? Stuur door naar</dt>
              <dd class="small-dd">{NUMBERS.safeonweb.value}</dd>
            </div>
          </dl>
          <p class="rules">
            Nooit een code, nooit geld, nooit een app. Twijfel? Haak in en bel zelf terug.
          </p>
        </article>

        <div class="actions no-print">
          <button type="button" class="btn primary" onClick={() => window.print()}>
            <Icon name="printer" size={22} />
            Afdrukken
          </button>
          <a class="btn secondary" href="#/missie/noodkaart">
            {hasOwn ? 'Gegevens aanpassen' : 'Eigen gegevens toevoegen'}
          </a>
        </div>
      </main>
      <div class="no-print">
        <BottomNav />
      </div>
    </>
  );
}
