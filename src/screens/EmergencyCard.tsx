import { CARD_NUMBERS, NUMBERS } from '../content/numbers';
import { bankById } from '../content/banks';
import { useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { ContactsButton } from '../components/BankBlocks';
import { Icon } from '../components/Icon';

export function EmergencyCard() {
  const { card, platform, choices } = useAppState();
  const key = choices['itsme'];
  const bank = bankById(card.bankId);
  const bankName = bank?.name ?? card.bankName;
  const bankPhone = bank?.fraud ?? card.bankPhone;
  const hasOwn = Boolean(bankName || bankPhone || card.helperName || card.helperPhone);
  const [fraudstop, ...rest] = CARD_NUMBERS;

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
              <dt>{fraudstop.label}: fraude met bank of kaart (dag en nacht)</dt>
              <dd>{fraudstop.value}</dd>
              <dd class="small-dd">Vanuit het buitenland: <span class="nowrap">{fraudstop.abroad}</span></dd>
            </div>
            {(bankName || bankPhone) && (
              <div>
                <dt>Mijn bank{bankName ? `: ${bankName}` : ''} (fraudelijn)</dt>
                {bankPhone ? <dd>{bankPhone}</dd> : <dd class="small-dd">Nummer: zie achterkant van uw bankkaart</dd>}
                {bank?.outside && <dd class="small-dd">Buiten de kantooruren: {bank.outside}</dd>}
                {bank?.outsideFraudstop && <dd class="small-dd">Buiten de kantooruren: Fraudstop</dd>}
              </div>
            )}
            {(card.helperName || card.helperPhone) && (
              <div>
                <dt>Iemand die ik vertrouw{card.helperName ? `: ${card.helperName}` : ''}</dt>
                {card.helperPhone ? <dd>{card.helperPhone}</dd> : <dd class="small-dd">Nummer nog niet ingevuld</dd>}
              </div>
            )}
            {rest.map((n) => (
              <div key={n.value}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
                {'abroad' in n && <dd class="small-dd">Vanuit het buitenland: <span class="nowrap">{n.abroad}</span></dd>}
              </div>
            ))}
            <div>
              <dt>Gsm kwijt of gestolen?</dt>
              {platform !== 'android' && <dd class="small-dd">iPhone zoeken: icloud.com/find</dd>}
              {platform !== 'ios' && <dd class="small-dd">Android zoeken: google.com/android/find</dd>}
              {key !== 'mygov' && key !== 'geen' && <dd class="small-dd">itsme blokkeren: my.itsme.be/nl/block</dd>}
              {(key === 'mygov' || key === 'beide') && <dd class="small-dd">MyGov.be uitzetten: mygov.be</dd>}
              <dd class="small-dd">Simkaart blokkeren: bel uw provider</dd>
            </div>
            <div>
              <dt>Verdacht bericht? Stuur door naar</dt>
              <dd class="small-dd">{NUMBERS.safeonweb.value}</dd>
            </div>
          </dl>
          <p class="rules">Nooit een code, nooit geld, nooit een app. Twijfel? Haak in en bel zelf terug.</p>
        </article>

        <div class="actions no-print">
          <button type="button" class="btn primary" onClick={() => window.print()}>
            <Icon name="printer" size={22} />
            Afdrukken
          </button>
          <ContactsButton />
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
