import { CARD_NUMBERS, NUMBERS } from '../content/numbers';
import { bankById } from '../content/banks';
import { MISSIONS_BY_ID } from '../content/missions';
import { useAppState } from '../storage';
import { ownProvider } from '../mybank';
import { BackLink, BottomNav } from '../components/BottomNav';
import { ContactsButton } from '../components/BankBlocks';
import { Icon } from '../components/Icon';

export function EmergencyCard() {
  const { card, platform, choices, progress, done } = useAppState();
  const key = choices['itsme'];
  const bank = bankById(card.bankId);
  const bankName = bank?.name ?? card.bankName;
  const bankPhone = bank?.fraud ?? card.bankPhone;
  const hasOwn = Boolean(bankName || bankPhone || card.helperName || card.helperPhone || card.providerId);
  const provider = ownProvider(card);
  const [fraudstop, ...rest] = CARD_NUMBERS;
  /** Halfway through the task that makes this card, at the step that sends people here: go back to it. */
  const fromTask = !done.noodkaart && progress.noodkaart === MISSIONS_BY_ID.noodkaart.steps.length - 1;

  return (
    <>
      <main class="screen with-nav">
        <div class="no-print">
          {fromTask ? <BackLink href="#/missie/noodkaart" label="Terug naar de opdracht" /> : <BackLink href="#/" label="Uw huis" />}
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
                <dt>Mijn bank{bankName ? `: ${bankName}` : ''}{bank && ' (fraudelijn)'}</dt>
                {bankPhone ? <dd>{bankPhone}</dd> : <dd class="small-dd">Nummer nog niet ingevuld</dd>}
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
            <div>
              <dt>Mijn provider{provider ? `: ${provider.name}` : ''} (simkaart blokkeren{provider?.always && ', dag en nacht'})</dt>
              {/* Nothing filled in: a line to write on. */}
              {provider?.phone ? <dd>{provider.phone}</dd> : <dd class="write-line"><span class="no-print">Nog niet ingevuld</span></dd>}
              {provider?.abroad && <dd class="small-dd">Vanuit het buitenland: <span class="nowrap">{provider.abroad}</span></dd>}
            </div>
            {rest.map((n) => (
              <div key={n.value}>
                <dt>{n.label}{n === NUMBERS.docstop && ': identiteitskaart kwijt of gestolen'}</dt>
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
            </div>
            <div>
              <dt>Verdacht bericht? Stuur door naar</dt>
              <dd class="small-dd">{NUMBERS.safeonweb.value}</dd>
            </div>
          </dl>
          <p class="rules">Nooit een code, nooit geld, nooit een app. Twijfel? Hang op, en bel zelf een nummer van deze kaart.</p>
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
