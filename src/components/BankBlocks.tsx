import { useState } from 'preact/hooks';
import { BANKS, OTHER_BANK, bankById, storeLink, toTel, type Bank } from '../content/banks';
import { OTHER_PROVIDER, PROVIDERS, providerById, providerTel, type Provider } from '../content/providers';
import { bankSite } from '../content/senders';
import { NUMBERS } from '../content/numbers';
import { update, useAppState, type AppState } from '../storage';
import { bankContactName, ownProvider } from '../mybank';
import { usePlatform } from '../platform';
import { downloadVCard, type Contact } from '../vcard';
import { Icon } from './Icon';

function chooseBank(id: string) {
  const bank = bankById(id);
  update((st) => ({
    ...st,
    card: {
      ...st.card,
      bankId: id,
      bankName: bank ? bank.name : id === OTHER_BANK ? '' : st.card.bankName,
      bankPhone: bank ? bank.fraud : id === OTHER_BANK ? '' : st.card.bankPhone,
    },
  }));
}

export function BankSelect() {
  const s = useAppState();
  return (
    <label class="field">
      <span class="field-label">Uw bank</span>
      <select class="select" value={s.card.bankId} onChange={(e) => chooseBank((e.currentTarget as HTMLSelectElement).value)}>
        <option value="">Kies uw bank…</option>
        {BANKS.map((b) => (
          <option key={b.id} value={b.id}>
            {b.name}
          </option>
        ))}
        <option value={OTHER_BANK}>Een andere bank</option>
      </select>
    </label>
  );
}

/** The bank's fraud line, explained in words. */
export function BankNumberInfo({ bank }: { bank: Bank }) {
  return (
    <div class="note tip">
      <Icon name="phone" size={22} />
      <span>
        <strong>
          Fraudelijn van {bank.name}: <a class="nowrap" href={`tel:${toTel(bank.fraud)}`}>{bank.fraud}</a>
        </strong>
        <br />
        {bank.outside
          ? `Buiten de kantooruren: ${bank.outside}.`
          : bank.outsideFraudstop
            ? `Buiten de kantooruren: Fraudstop ${NUMBERS.fraudstop.value}.`
            : 'Dag en nacht bereikbaar.'}
        {bank.note ? ` ${bank.note}` : ''}
        <br />
        <CheckYourself site={bankSite(bank.name, bank.id)} of="uw bank" />
      </span>
    </div>
  );
}

/** Someone who wants to check the number shouldn't have to look for the address first. */
function CheckYourself({ site, of }: { site?: string; of: string }) {
  return (
    <>
      Wilt u het nakijken? {site ? <>Typ zelf <strong class="keep">{site}</strong> in uw browser.</> : `Typ het adres van de website van ${of} zelf in.`} Staat er een ander nummer?
      Gebruik dat, en laat het ons weten.
    </>
  );
}

/** What the number does, and when it answers. */
export function ProviderNumberInfo({ provider }: { provider: Provider }) {
  return (
    <div class="note tip">
      <Icon name="phone" size={22} />
      <span>
        <strong>
          Simkaart blokkeren bij {provider.name}: <a class="nowrap" href={`tel:${providerTel(provider.lost)}`}>{provider.lost}</a>
        </strong>
        <br />
        {provider.always && 'Dag en nacht bereikbaar. '}
        {provider.abroad && <>Vanuit het buitenland: <span class="nowrap">{provider.abroad}</span>. </>}
        <CheckYourself site={provider.site} of="uw provider" />
      </span>
    </div>
  );
}

function chooseProvider(id: string) {
  update((st) => ({ ...st, card: { ...st.card, providerId: id, providerName: '', providerPhone: '' } }));
}

/** The provider (dropdown), with the number to have the simkaart blocked. */
export function ProviderForm() {
  const { card } = useAppState();
  const provider = providerById(card.providerId);
  return (
    <div class="form">
      <label class="field">
        <span class="field-label">Uw provider</span>
        <select class="select" value={card.providerId} onChange={(e) => chooseProvider((e.currentTarget as HTMLSelectElement).value)}>
          <option value="">Kies uw provider…</option>
          {PROVIDERS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
          <option value={OTHER_PROVIDER}>Een andere provider</option>
        </select>
      </label>
      {provider && <ProviderNumberInfo provider={provider} />}
      {card.providerId === OTHER_PROVIDER && (
        <>
          <TextField label="Naam van uw provider" type="text" value={card.providerName} onInput={(v) => setCard('providerName', v)} />
          <TextField
            label="Telefoonnummer van uw provider"
            hint="Dat vindt u op uw factuur, of op de website van uw provider. Typ het adres van die website zelf in."
            type="tel"
            value={card.providerPhone}
            onInput={(v) => setCard('providerPhone', v)}
          />
        </>
      )}
    </div>
  );
}

/** All of them, for someone whose phone is gone: they look on another phone, where nothing is filled in. */
export function ProviderNumbers() {
  const { card } = useAppState();
  const own = ownProvider(card);
  const [open, setOpen] = useState(false);
  return (
    <>
      {own?.phone && (
        <a class="btn primary" href={`tel:${providerTel(own.phone)}`}>
          <Icon name="phone" size={22} />
          <span>
            Bel {own.name}: <span class="nowrap">{own.phone}</span>
          </span>
        </a>
      )}
      <button type="button" class="btn secondary" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Verberg de nummers' : own?.phone ? 'Een andere provider? Toon de nummers' : 'Toon de nummers van de providers'}
      </button>
      {open && (
        <ul class="numbers provider-numbers">
          {PROVIDERS.map((p) => (
            <li key={p.id}>
              <a class="number" href={`tel:${providerTel(p.lost)}`}>
                <span class="number-label">{p.name}</span>
                <span class="number-value">{p.lost}</span>
              </a>
              {(p.always || p.abroad) && (
                <span class="number-note">{[p.always && 'Dag en nacht.', p.abroad && `Vanuit het buitenland: ${p.abroad}.`].filter(Boolean).join(' ')}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function TextField(props: { label: string; hint?: string; type: 'text' | 'tel'; value: string; onInput: (v: string) => void }) {
  return (
    <label class="field">
      <span class="field-label">{props.label}</span>
      {props.hint && <span class="field-hint">{props.hint}</span>}
      <input
        type={props.type}
        inputMode={props.type === 'tel' ? 'tel' : 'text'}
        autocomplete="off"
        value={props.value}
        onInput={(e) => props.onInput((e.currentTarget as HTMLInputElement).value)}
      />
    </label>
  );
}

function setCard(key: keyof AppState['card'], value: string) {
  update((st) => ({ ...st, card: { ...st.card, [key]: value } }));
}

/** Bank (dropdown) and trusted person. */
export function CardForm() {
  const s = useAppState();
  const bank = bankById(s.card.bankId);
  return (
    <div class="form">
      <BankSelect />
      {bank && <BankNumberInfo bank={bank} />}
      {s.card.bankId === OTHER_BANK && (
        <>
          <TextField label="Naam van uw bank" type="text" value={s.card.bankName} onInput={(v) => setCard('bankName', v)} />
          <TextField
            label="Telefoonnummer van uw bank"
            hint="Dat vindt u op de website van uw bank. Typ het adres van die website zelf in."
            type="tel"
            value={s.card.bankPhone}
            onInput={(v) => setCard('bankPhone', v)}
          />
        </>
      )}
      <TextField
        label="Iemand die u vertrouwt"
        hint="Bijvoorbeeld uw dochter, zoon, buur of een vriend."
        type="text"
        value={s.card.helperName}
        onInput={(v) => setCard('helperName', v)}
      />
      <TextField label="Telefoonnummer van die persoon" type="tel" value={s.card.helperPhone} onInput={(v) => setCard('helperPhone', v)} />
    </div>
  );
}

/** The note with the bank's number in the contacts. Its name: see mybank.ts. */
const CALL_YOURSELF = 'Belt dit nummer u op? Hang op, en bel het daarna zelf. Uit De Huisbewaarder.';

export function contactsFor(s: AppState): Contact[] {
  const list: Contact[] = [
    { name: 'Fraudstop (bank en kaart)', tel: toTel(NUMBERS.fraudstop.value), shown: NUMBERS.fraudstop.value, note: 'Dag en nacht. Fraude met bank of kaart. Verbindt u door met uw eigen bank.' },
  ];
  const bank = bankById(s.card.bankId);
  if (bank) {
    // Some banks use Fraudstop itself: one contact is enough.
    if (bank.fraud !== NUMBERS.fraudstop.value) list.push({ name: bankContactName(s.card), tel: toTel(bank.fraud), shown: bank.fraud, note: CALL_YOURSELF });
    if (bank.outside) list.push({ name: bankContactName(s.card, 'buiten kantooruren'), tel: toTel(bank.outside), shown: bank.outside, note: CALL_YOURSELF });
  } else if (s.card.bankPhone.trim()) {
    list.push({ name: bankContactName(s.card), tel: toTel(s.card.bankPhone), shown: s.card.bankPhone.trim(), note: CALL_YOURSELF });
  }
  if (s.card.helperPhone.trim()) {
    list.push({ name: s.card.helperName.trim() ? `${s.card.helperName.trim()} (vertrouwenspersoon)` : 'Vertrouwenspersoon', tel: toTel(s.card.helperPhone), shown: s.card.helperPhone.trim() });
  }
  list.push({ name: 'DOC STOP (identiteitskaart kwijt)', tel: toTel(NUMBERS.docstop.value), shown: NUMBERS.docstop.value, note: 'Gratis, dag en nacht.' });
  return list;
}

export function ContactsButton() {
  const s = useAppState();
  const [done, setDone] = useState(false);
  /** Numbers the person doesn't want to add, because they're in the contacts already. */
  const [off, setOff] = useState<string[]>([]);
  const contacts = contactsFor(s);
  const chosen = contacts.filter((c) => !off.includes(c.tel));
  return (
    <div class="contacts-box">
      <ul class="contact-list">
        {contacts.map((c) => (
          <li key={c.name}>
            <label>
              <input type="checkbox" checked={!off.includes(c.tel)} onChange={() => setOff(off.includes(c.tel) ? off.filter((t) => t !== c.tel) : [...off, c.tel])} />
              <span data-read>
                {c.name}
                <strong>{c.shown}</strong>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p class="body">Staat iemand al in uw contacten? Haal dan het vinkje weg.</p>
      <button
        type="button"
        class="btn secondary"
        disabled={chosen.length === 0}
        onClick={() => {
          downloadVCard(chosen);
          setDone(true);
        }}
      >
        <Icon name="person" size={22} />
        Zet deze nummers in mijn contacten
      </button>
      {done && (
        <p class="muted" role="status">
          Uw gsm toont nu de contacten, of een bestand ‘Noodnummers’. Tik erop en kies ‘Bewaar’, ‘Nieuw contact’ of ‘Importeren’. Ziet u niets? Dan zet u ze
          met de hand in uw contacten.
        </p>
      )}
    </div>
  );
}

/** The official app of the person's bank. */
export function BankApp() {
  const s = useAppState();
  const platform = usePlatform();
  const bank = bankById(s.card.bankId);
  if (!bank?.app) {
    return (
      <div class="form">
        {!bank && <p class="body">Kies eerst uw bank. Dan tonen we de echte app.</p>}
        <BankSelect />
        {(bank || s.card.bankId === OTHER_BANK) && (
          <p class="body">
            Zoek in de App Store of de Play Store naar de naam van uw bank. Kijk bij de maker: daar moet de naam van uw bank staan.
          </p>
        )}
      </div>
    );
  }
  const link = platform === 'other' ? null : storeLink(bank, platform);
  return (
    <div class="form">
      <p class="body">
        De echte app van {bank.name} heet <strong>{bank.app}</strong>. De maker is <strong>{bank.maker}</strong>.
      </p>
      {link ? (
        <a class="btn secondary" href={link.href} target="_blank" rel="noopener noreferrer">
          {link.direct ? `Open ${bank.app} in de ${link.store}` : `Zoek ${bank.app} in de ${link.store}`}
        </a>
      ) : (
        <p class="body">Open de App Store of de Play Store en zoek naar ‘{bank.app}’.</p>
      )}
      {link && !link.direct && <p class="muted">Kies de app waarbij ‘{bank.maker}’ als maker staat.</p>}
      <p class="muted">Andere bank? Kies hieronder opnieuw.</p>
      <BankSelect />
    </div>
  );
}

/** The banks whose app shows whether it's really the bank that is calling. */
export const BANKS_WITH_CHECK = BANKS.filter((b) => b.callCheck);

/** Where to find that in the app of the person's own bank. Only without a chosen bank, all of them are named. */
export function BankCall() {
  const s = useAppState();
  const bank = bankById(s.card.bankId);
  if (bank?.callCheck) {
    return (
      <>
        <p class="body">
          Uw bank, {bank.name}, heeft zo’n knop. Zoek ze nu al op. Dan vindt u ze meteen als er ooit iemand belt.
        </p>
        <p class="body">
          <strong>{bank.name}:</strong> {bank.callCheck.ready}
        </p>
      </>
    );
  }
  if (bank || s.card.bankId === OTHER_BANK) {
    return <p class="body">Bij {bank ? bank.name : 'uw bank'} vonden we zo’n knop niet. U hoeft dus niets op te zoeken.</p>;
  }
  return (
    <>
      <p class="body">Bent u klant bij een van deze banken? Zoek de knop dan nu al op.</p>
      <ul class="bullets">
        {BANKS_WITH_CHECK.map((b) => (
          <li key={b.id}>
            {b.name}: {b.callCheck!.ready}
          </li>
        ))}
      </ul>
    </>
  );
}
