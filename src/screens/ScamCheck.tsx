import { useRef, useState } from 'preact/hooks';
import { NUMBERS } from '../content/numbers';
import { bankById, toTel, type Bank } from '../content/banks';
import { GROUP_BY_ID, SENDERS, SENDER_BY_ID, SENDER_GROUPS, type Sender } from '../content/senders';
import { useAppState } from '../storage';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';
import { Address, AlreadyDone, CheckYourself, Choice, Page, ReportNumber } from '../components/ScamParts';
import { ScamPaste } from './ScamPaste';
import { QuestionList, ScamQuestions } from './ScamQuestions';

/**
 * "Is dit oplichting?" Tapping comes first: many people can't copy a message, and a long press can open the link.
 *
 *   #/oplichting                     what did you get: a message or a call? (or: paste it). Below that: the five questions
 *   #/oplichting/bericht             who does it seem to come from?
 *   #/oplichting/bericht/banken      which one?
 *   #/oplichting/bericht/kbc         the real address, compare, what to do
 *   #/oplichting/telefoon/...        the same for a call: hang up, and the number to call yourself
 *   #/oplichting/plakken             paste a message, link or number
 *   #/oplichting/vragen              the same five questions on their own, for everything else
 *
 * Rule: whatever the person answers, the advice stays harmless: don't tap the link, open it yourself. Never "safe".
 */
type How = 'bericht' | 'telefoon';

export function ScamCheck({ how, who }: { how?: string; who?: string }) {
  if (how === 'plakken') return <ScamPaste />;
  if (how === 'vragen') return <ScamQuestions />;
  if (how === 'bericht' || how === 'telefoon') {
    if (who === 'familie') return <Family how={how} />;
    if (who === 'anders') return <SomeoneElse how={how} />;
    if (who && GROUP_BY_ID[who]) return <ChooseSender how={how} groupId={who} />;
    if (who && SENDER_BY_ID[who]) return how === 'bericht' ? <Message sender={SENDER_BY_ID[who]} /> : <Call sender={SENDER_BY_ID[who]} />;
    return <ChooseGroup how={how} />;
  }
  return <Start />;
}

/* ---------- 1. A message or a call? ---------- */

function Start() {
  const questions = useRef<HTMLHeadingElement>(null);
  // The questions are further down on this same screen.
  const toQuestions = () => {
    questions.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    questions.current?.focus({ preventScroll: true });
  };
  return (
    <Page back="#/" backLabel="Uw huis">
      <h1 class="h1">Is dit oplichting?</h1>
      <p class="body"><strong>Hebt u iemand aan de lijn? Hang op. Dat mag altijd.</strong></p>
      <p class="body">Kreeg u iets dat u niet vertrouwt? Tik nog nergens op en bel nog niet terug. Kijk het eerst hier na.</p>
      <h2 class="h2">Wat kreeg u?</h2>
      <div class="choice-list">
        <Choice href="#/oplichting/bericht" label="Een bericht" hint="Sms, e-mail of WhatsApp" />
        <Choice href="#/oplichting/telefoon" label="Een telefoontje" hint="Iemand belt u, of heeft u gebeld" />
        <button type="button" class="choice" onClick={toQuestions}>
          <span>
            Iets anders, of ik weet het niet
            <span class="choice-hint">Kijk naar de typische signalen, met vijf vragen</span>
          </span>
          <Icon name="arrowDown" size={22} />
        </button>
      </div>
      <h2 class="h3">Kunt u kopiëren en plakken?</h2>
      <div class="choice-list">
        <Choice href="#/oplichting/plakken" label="Plak het bericht of het telefoonnummer" hint="De Huisbewaarder zegt wat eraan opvalt" quiet />
      </div>
      <AlreadyDone />
      <h2 class="h2 jump-target" ref={questions} tabIndex={-1}>Kijk naar de typische signalen</h2>
      <p class="body">Beantwoord vijf vragen over het bericht of het telefoontje. Daarna leest u hoe verdacht het is.</p>
      <QuestionList />
    </Page>
  );
}

/* ---------- 2. Who does it seem to come from? ---------- */

function ChooseGroup({ how }: { how: How }) {
  return (
    <Page back="#/oplichting" backLabel="Terug">
      <h1 class="h1">{how === 'bericht' ? 'Van wie lijkt het bericht te komen?' : 'Wie zegt de beller te zijn?'}</h1>
      <div class="choice-list">
        {SENDER_GROUPS.slice(0, 3).map((g) => (
          <Choice key={g.id} href={`#/oplichting/${how}/${g.id}`} label={g.label} hint={g.hint} />
        ))}
        <Choice href={`#/oplichting/${how}/itsme`} label="itsme" />
        <Choice href={`#/oplichting/${how}/familie`} label="Familie of een vriend" hint="Bijvoorbeeld met een nieuw nummer" />
        {SENDER_GROUPS.slice(3).map((g) => (
          <Choice key={g.id} href={`#/oplichting/${how}/${g.id}`} label={g.label} hint={g.hint} />
        ))}
        <Choice href={`#/oplichting/${how}/anders`} label="Iemand anders, of ik weet het niet" quiet />
      </div>
    </Page>
  );
}

function ChooseSender({ how, groupId }: { how: How; groupId: string }) {
  const { card } = useAppState();
  const group = GROUP_BY_ID[groupId];
  // The person's own bank comes first.
  const own = groupId === 'banken' ? SENDERS.find((s) => s.bankId && s.bankId === card.bankId) : undefined;
  const list = group.senders.map((id) => SENDER_BY_ID[id]).filter((s) => s !== own);
  return (
    <Page back={`#/oplichting/${how}`} backLabel="Terug">
      <h1 class="h1">{group.ask}</h1>
      <div class="choice-list">
        {own && <Choice href={`#/oplichting/${how}/${own.id}`} label={own.name} hint="Uw bank" />}
        {list.map((s) => (
          <Choice key={s.id} href={`#/oplichting/${how}/${s.id}`} label={s.label ?? s.name} />
        ))}
        <Choice href={`#/oplichting/${how}/anders`} label={group.other} quiet />
      </div>
    </Page>
  );
}

function groupOf(sender: Sender): string {
  return SENDER_GROUPS.find((g) => g.senders.includes(sender.id))?.id ?? '';
}

/* ---------- 3a. A message: compare the address ---------- */

const sayAddress = (x: string) => x.replace(/\./g, ' punt ').replace(/-/g, ' streepje ');

function AddressCard({ sender }: { sender: Sender }) {
  const site = sender.show[0];
  return (
    <section class="card">
      <h2 class="h3">Het echte adres</h2>
      <div class="address-row real" data-read data-say={`Echt is: ${sender.show.map(sayAddress).join(', of: ')}.`}>
        <span class="address-mark"><Icon name="check" size={20} strokeWidth={2.6} />Echt<span class="sr-only">: </span></span>
        <div class="address-list">
          {sender.show.map((x) => (
            <Address key={x} main={x} />
          ))}
        </div>
      </div>
      <h2 class="h3">Zo ziet een vals adres eruit</h2>
      <div class="address-row false" data-read data-say={`Vals is: ${sayAddress(sender.fake)}. Of: ${sayAddress(`${site}.mijn-controle.com`)}.`}>
        <span class="address-mark"><Icon name="alert" size={20} strokeWidth={2.4} />Vals<span class="sr-only">: </span></span>
        <div class="address-list">
          <Address main={sender.fake} />
          <Address before={`${site}.`} main="mijn-controle.com" />
        </div>
      </div>
      <p class="body">
        Alleen het vette stuk telt. Het staat helemaal achteraan in het adres. Komt er nog een schuine streep ( / ) na? Kijk dan vlak voor die streep.
      </p>
      <p class="muted small">De valse adressen hierboven zijn verzonnen voorbeelden. ‘https://’ vooraan telt niet mee. Zit de link achter een knop? Dan ziet u het adres niet. Kies dan ‘Ik weet het niet’.</p>
    </section>
  );
}

type Same = 'ja' | 'nee' | 'weetniet' | 'geenlink';

function Message({ sender }: { sender: Sender }) {
  const [same, setSame] = useState<Same | null>(null);
  const result = useRef<HTMLElement>(null);
  const choose = (x: Same) => {
    setSame(x);
    requestAnimationFrame(() => result.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  };
  const group = groupOf(sender);
  const answers: [Same, string][] = [
    ['ja', 'Ja, precies hetzelfde'],
    ['nee', 'Nee, een ander adres'],
    ['weetniet', 'Ik weet het niet'],
    ['geenlink', 'Er staat geen link in'],
  ];
  return (
    <Page back={`#/oplichting/bericht${group ? `/${group}` : ''}`} backLabel="Terug">
      <h1 class="h1">Een bericht van {sender.name}?</h1>
      <ReadAloud />
      <div class="note warn">
        <Icon name="alert" size={22} />
        <span>Tik niet op de link in het bericht. Kijken mag wel.</span>
      </div>
      {sender.never && <p class="body">{sender.never}</p>}
      <AddressCard sender={sender} />
      <h2 class="h2">Staat {sender.show.length > 1 ? 'een van de echte adressen' : 'precies het echte adres'} in uw bericht?</h2>
      <div class="choice-list" role="group" aria-label="Staat het echte adres in uw bericht?">
        {answers.map(([id, label]) => (
          <button type="button" key={id} class={`choice ${same === id ? 'selected' : ''}`} aria-pressed={same === id} onClick={() => choose(id)}>
            <span>{label}</span>
            {same === id && <Icon name="check" size={22} strokeWidth={2.4} />}
          </button>
        ))}
      </div>
      {same && (
        <section ref={result} class={`card result ${same === 'nee' ? 'bad' : 'careful'}`} role="status">
          {same === 'nee' && (
            <>
              <h2 class="h2">Dit lijkt sterk op oplichting</h2>
              <p class="body">De link gaat niet naar een bekend adres van {sender.name}. Tik er niet op, antwoord niet en geef niets door.</p>
            </>
          )}
          {same === 'ja' && (
            <>
              <h2 class="h2">Tik toch niet op de link</h2>
              <p class="body">Eén letter verschil ziet u snel over het hoofd, en een link kan ergens anders naartoe gaan dan er staat. Kijk het daarom zelf na.</p>
            </>
          )}
          {same === 'weetniet' && (
            <>
              <h2 class="h2">Geen probleem. Tik niet op de link</h2>
              <p class="body">U hoeft niet te weten of het bericht echt is. Als u het zelf nakijkt, kan er niets misgaan met de link.</p>
            </>
          )}
          {same === 'geenlink' && (
            <>
              <h2 class="h2">Wees voorzichtig</h2>
              <p class="body">Vraagt het bericht om te bellen, te antwoorden, te betalen of een code te geven? Doe dat niet. Kijk het zelf na.</p>
            </>
          )}
        </section>
      )}
      {same && <CheckYourself sender={sender} />}
      <AlreadyDone />
      <Choice href={`#/oplichting/telefoon/${sender.id}`} label="Belde iemand u op? Kijk dan hier" quiet />
    </Page>
  );
}

/* ---------- 3b. A call: hang up and call yourself ---------- */

function CallButton({ value, tel, label }: { value: string; tel: string; label: string }) {
  return (
    <a class="btn primary" href={`tel:${tel}`}>
      <Icon name="phone" size={22} />
      <span>{label}: <span class="nowrap">{value}</span></span>
    </a>
  );
}

function CallRules({ bank }: { bank: boolean }) {
  return (
    <section class="card">
      <h2 class="h3">Dit vraagt alleen een oplichter</h2>
      <ul class="bullets">
        <li>de pincode van uw kaart, of een code van uw kaartlezer, itsme of een sms;</li>
        <li>geld overschrijven, zogezegd om het te beschermen;</li>
        <li>een app installeren, zoals AnyDesk of TeamViewer;</li>
        {bank && <li>uw bankkaart meegeven, opsturen of doorknippen;</li>}
        <li>er met niemand over praten.</li>
      </ul>
    </section>
  );
}

/** The bank's own app can show whether it's really the bank. An extra: hanging up and calling yourself stays the first advice. */
function CallCheck({ bank }: { bank: Bank }) {
  if (!bank.callCheck) return null;
  return (
    <section class="card">
      <h2 class="h3">Nog aan de lijn? Kijk het na in uw bankapp</h2>
      <p class="body">De app van {bank.name} toont of er op dit moment echt iemand van {bank.name} met u belt.</p>
      <ol class="bullets numbered">
        <li>Blijf aan de lijn, en open zelf de app {bank.app}.</li>
        {bank.callCheck.steps.map((t) => (
          <li key={t}>{t}</li>
        ))}
        <li>Bevestigt de app niet dat het {bank.name} is? Hang dan meteen op.</li>
      </ol>
      <p class="body">Bevestigt de app het wel? Geef dan toch nooit een code of uw pincode.</p>
    </section>
  );
}

function Call({ sender }: { sender: Sender }) {
  const bank = bankById(sender.bankId);
  const group = groupOf(sender);
  return (
    <Page back={`#/oplichting/telefoon${group ? `/${group}` : ''}`} backLabel="Terug">
      <h1 class="h1">Een telefoontje van {sender.name}?</h1>
      <ReadAloud />
      <ol class="actions-list">
        <li class="card">
          <span class="num" aria-hidden="true">1</span>
          <div class="action-body">
            <strong class="action-title">Hang op. Dat mag altijd</strong>
            <p class="body">U hoeft niets uit te leggen. Een echte medewerker vindt het niet erg.</p>
          </div>
        </li>
        <li class="card">
          <span class="num" aria-hidden="true">2</span>
          <div class="action-body">
            <strong class="action-title">Wacht een minuut</strong>
            <p class="body">Bij sommige vaste telefoons blijft de lijn even open. Een ander toestel gebruiken mag ook.</p>
          </div>
        </li>
        <li class="card">
          <span class="num" aria-hidden="true">3</span>
          <div class="action-body">
            <strong class="action-title">Bel zelf</strong>
            {bank && (
              <>
                <p class="body" data-say={`Dit is het echte nummer van ${bank.name} voor fraude: ${bank.fraud}.${bank.outside ? ` Na de kantooruren: ${bank.outside}.` : ''}`}>
                  Dit is het echte nummer van {bank.name} voor fraude:
                </p>
                <CallButton label={`Bel ${bank.name}`} value={bank.fraud} tel={toTel(bank.fraud)} />
                {bank.outside && <CallButton label="Na de kantooruren" value={bank.outside} tel={toTel(bank.outside)} />}
                {(bank.outsideFraudstop || bank.note) && (
                  <p class="body">{bank.note ?? `Na de kantooruren belt u Fraudstop: ${NUMBERS.fraudstop.value}.`}</p>
                )}
              </>
            )}
            {!bank && sender.tel && <p class="body" data-say={`Bel het nummer ${sender.tel.value}.`}>Bel dit nummer:</p>}
            {!bank && sender.tel && <CallButton label={sender.tel.label} value={sender.tel.value} tel={sender.tel.tel} />}
            {!bank && !sender.tel && (
              <p class="body">
                Zoek het nummer op een brief of factuur die u al had, of typ zelf {sender.show[0]} in. Gebruik nooit het nummer dat de beller u geeft.
              </p>
            )}
          </div>
        </li>
      </ol>
      {bank && <CallCheck bank={bank} />}
      <div class="note warn">
        <Icon name="alert" size={22} />
        <span>
          Stond er een bekende naam of een bekend nummer op uw scherm? Dat bewijst niets. Oplichters kunnen elke naam en elk nummer laten verschijnen
          {bank ? `, ook ${bank.fraud}` : ''}.
        </span>
      </div>
      {(sender.call || sender.never) && <p class="body">{sender.call ?? sender.never}</p>}
      <CallRules bank={Boolean(bank) || sender.id === 'cardstop'} />
      <AlreadyDone />
      <ReportNumber />
      <Choice href={`#/oplichting/bericht/${sender.id}`} label="Kreeg u ook een bericht? Kijk dan hier" quiet />
    </Page>
  );
}

/* ---------- Family, and everyone else ---------- */

function Family({ how }: { how: How }) {
  return (
    <Page back={`#/oplichting/${how}`} backLabel="Terug">
      <h1 class="h1">{how === 'bericht' ? 'Een bericht van familie of een vriend?' : 'Belt er familie of een vriend?'}</h1>
      <ReadAloud />
      <p class="body">
        {how === 'bericht'
          ? 'Oplichters schrijven vaak: “Mama, mijn gsm is stuk, dit is mijn nieuw nummer.” Daarna vragen ze geld.'
          : 'Oplichters kunnen een stem namaken. Iemand huilt of heeft haast, en vraagt geld voor een ongeluk of een boete.'}
      </p>
      <h2 class="h2">Wat doet u nu?</h2>
      <ol class="actions-list">
        <li class="card">
          <span class="num" aria-hidden="true">1</span>
          <div class="action-body">
            <strong class="action-title">{how === 'bericht' ? 'Antwoord niet en betaal niets' : 'Hang op en betaal niets'}</strong>
            <p class="body">Ook niet als het dringend lijkt. Uw familie geeft u altijd de tijd om iets na te kijken.</p>
          </div>
        </li>
        <li class="card">
          <span class="num" aria-hidden="true">2</span>
          <div class="action-body">
            <strong class="action-title">Bel op het oude nummer</strong>
            <p class="body">Open uw contacten en bel het nummer dat u al had. Niemand neemt op? Bel iemand anders van de familie.</p>
          </div>
        </li>
        <li class="card">
          <span class="num" aria-hidden="true">3</span>
          <div class="action-body">
            <strong class="action-title">Vraag het codewoord</strong>
            <p class="body">Hebt u met uw familie een codewoord afgesproken? Vraag ernaar. Een oplichter kent het niet.</p>
          </div>
        </li>
      </ol>
      <Choice href="#/missie/oplichting" label="Nog geen codewoord? Spreek er een af" hint="In de opdracht ‘Leer de regels tegen oplichting’" quiet />
      <AlreadyDone />
      <ReportNumber />
    </Page>
  );
}

function SomeoneElse({ how }: { how: How }) {
  return (
    <Page back={`#/oplichting/${how}`} backLabel="Terug">
      <h1 class="h1">{how === 'bericht' ? 'Een bericht van iemand anders?' : 'Een telefoontje van iemand anders?'}</h1>
      <ReadAloud />
      <p class="body">
        {how === 'bericht'
          ? 'Tik niet op een link en antwoord niet. Zoek zelf de website of het telefoonnummer van de afzender, bijvoorbeeld op een brief of factuur die u al had.'
          : 'Hang op. Zoek zelf het nummer van het bedrijf, bijvoorbeeld op een brief of factuur die u al had, en bel dat nummer. Is het een bank? Dan vindt u het nummer ook op de website van die bank. Typ het adres zelf in.'}
      </p>
      {how === 'telefoon' && <CallRules bank />}
      <h2 class="h2">Wilt u weten hoe verdacht het is?</h2>
      <div class="choice-list">
        <Choice href="#/oplichting/vragen" label="Beantwoord vijf korte vragen" />
      </div>
      <AlreadyDone />
      {how === 'telefoon' && <ReportNumber />}
    </Page>
  );
}
