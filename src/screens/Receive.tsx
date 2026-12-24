import { useEffect, useState } from 'preact/hooks';
import { MISSIONS, MISSIONS_BY_ID } from '../content/missions';
import { TOPICS } from '../content/topics';
import { bankById, OTHER_BANK } from '../content/banks';
import { merge, unpack, type TransferData, type UnpackResult } from '../transfer';
import { update, useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { NEW_ADDRESS } from '../moving';

/** The receiving side: shows what will change, and only saves after "Overzetten". */
export function Receive({ payload }: { payload?: string }) {
  const s = useAppState();
  const [result, setResult] = useState<UnpackResult | null>(null);
  const [saved, setSaved] = useState<TransferData | null>(null);

  useEffect(() => {
    if (payload) unpack(payload).then(setResult);
    else setResult({ ok: false, reason: 'broken' });
  }, [payload]);

  // Remove the data from the address bar and this history entry, whatever the person decides.
  const forgetUrl = () => history.replaceState(null, '', `${location.pathname}#/ontvang`);

  if (saved) {
    const go = saved.go && MISSIONS_BY_ID[saved.go.id];
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
    return (
      <>
        <main class="screen with-nav">
          <div class="note good">
            <Icon name="check" size={22} />
            <span>{saved.move ? `Klaar, u bent verhuisd. Uw voortgang en noodkaart staan nu op ${NEW_ADDRESS}.` : 'Klaar. Uw voortgang en noodkaart staan nu ook op dit toestel.'}</span>
          </div>
          {saved.move && !ios && <NewIcon />}
          {!saved.move && (
            <div class="note tip">
              <Icon name="info" size={22} />
              <span>
                Gebruikt u De Huisbewaarder op dit toestel meestal in een andere browser, bijvoorbeeld Brave of Samsung Internet? Daar staan de
                gegevens nog niet. Gebruik De Huisbewaarder dan voortaan in deze browser, of scan de code opnieuw en open de link in die andere
                browser.
              </span>
            </div>
          )}
          {ios && (
            <div class="note tip">
              <Icon name="info" size={22} />
              <span>
                Opent u De Huisbewaarder op dit toestel met een icoon op het beginscherm? Op een iPhone of iPad ziet dat icoon deze gegevens niet.
                Gebruik De Huisbewaarder dan hier in Safari.
              </span>
            </div>
          )}
          {go ? (
            <a class="btn primary" href={`#/missie/${go.id}`}>
              Open ‘{go.title}’
            </a>
          ) : (
            <a class="btn primary" href="#/">
              Naar uw huis
            </a>
          )}
        </main>
        <BottomNav />
      </>
    );
  }

  if (!result) return <main class="screen"><p class="body">Even geduld…</p></main>;

  if (!result.ok) {
    return (
      <>
        <main class="screen with-nav">
          <BackLink href="#/" label="Uw huis" />
          <h1 class="h1">Deze code werkt niet {result.reason === 'expired' ? 'meer' : ''}</h1>
          <p class="body">
            {result.reason === 'expired'
              ? 'Een code werkt maar een half uur. Maak op uw andere toestel een nieuwe code: tik op het startscherm op ‘Menu’ en ga naar ‘Naar een ander toestel’.'
              : 'De code is niet volledig of niet van De Huisbewaarder. Maak op uw andere toestel een nieuwe code: tik op het startscherm op ‘Menu’ en ga naar ‘Naar een ander toestel’.'}
          </p>
        </main>
        <BottomNav />
      </>
    );
  }

  const d = result.data;
  const doneCount = MISSIONS.filter((m) => d.done[m.id] || d.notNeeded[m.id]).length;
  const bank = d.card?.bankId && d.card.bankId !== OTHER_BANK ? bankById(d.card.bankId) : undefined;
  const replacesCard =
    d.card && (s.card.bankId || s.card.helperName || s.card.helperPhone) && JSON.stringify(s.card) !== JSON.stringify({ ...s.card, ...d.card });
  const go = d.go && MISSIONS_BY_ID[d.go.id];

  const accept = () => {
    update((st) => merge(st, d));
    forgetUrl();
    setSaved(d);
    window.scrollTo(0, 0);
  };
  const decline = () => {
    forgetUrl();
    location.hash = '#/';
  };

  return (
    <>
      <main class="screen with-nav">
        <h1 class="h1">{d.move ? 'Uw gegevens meenemen naar het nieuwe adres?' : 'Gegevens overzetten naar dit toestel?'}</h1>
        <div class="note warn">
          <Icon name="alert" size={22} />
          <span>
            {d.move
              ? 'Tikte u net zelf op ‘Verhuis mee’? Zo niet: tik op ‘Niet overzetten’. De Huisbewaarder stuurt u nooit een link om te verhuizen via een bericht of mail.'
              : 'Kwam deze code van uw eigen gsm, die naast u ligt? Zo niet: tik op ‘Niet overzetten’. De Huisbewaarder stuurt u nooit zo’n code via een bericht of mail.'}
          </span>
        </div>

        <section class="card left">
          <h2 class="h3">{d.move ? 'Dit gaat mee' : 'Dit komt op dit toestel'}</h2>
          <ul class="bullets">
            <li>{doneCount} van {MISSIONS.length} opdrachten klaar of niet nodig.</li>
            {d.learned.length > 0 && <li>{d.learned.length} van {TOPICS.length} onderwerpen geleerd in de oefenhoek.</li>}
            {d.practice && <li>Uw groene vinkje van ‘Oefenen’ in de oefenhoek.</li>}
            {go && <li>De opdracht ‘{go.title}’ gaat open bij stap {d.go!.step + 1}.</li>}
            {d.card ? (
              <>
                {bank && <li>Uw bank: {bank.name}. Fraudelijn {bank.fraud}.</li>}
                {d.card.bankId === OTHER_BANK && (
                  <li>
                    Uw bank: {d.card.bankName || '(geen naam)'}
                    {d.card.bankPhone && <>. Nummer <strong>{d.card.bankPhone}</strong>: kijk na of dit het nummer op uw bankkaart is.</>}
                  </li>
                )}
                {(d.card.helperName || d.card.helperPhone) && (
                  <li>
                    Uw vertrouwenspersoon: {d.card.helperName} {d.card.helperPhone && <strong>{d.card.helperPhone}</strong>}
                  </li>
                )}
              </>
            ) : (
              <li>Geen noodkaart.</li>
            )}
          </ul>
          {replacesCard && <p class="body">De noodkaart die hier al stond, wordt vervangen.</p>}
        </section>

        <button type="button" class="btn primary" onClick={accept}>
          Overzetten
        </button>
        <button type="button" class="btn secondary" onClick={decline}>
          Niet overzetten
        </button>
      </main>
      <BottomNav />
    </>
  );
}

/** After moving on an Android phone: the old icon still opens the old address. */
function NewIcon() {
  return (
    <section class="card">
      <h2 class="h3">Zet het nieuwe icoon op uw startscherm</h2>
      <ol class="bullets numbered">
        <li>Tik in uw browser op de drie puntjes: ⋮</li>
        <li>Tik op ‘Toevoegen aan startscherm’ of ‘App installeren’.</li>
        <li>Haal daarna het oude icoon van ZekerOnline weg: houd het ingedrukt, en kies om het te verwijderen.</li>
      </ol>
    </section>
  );
}
