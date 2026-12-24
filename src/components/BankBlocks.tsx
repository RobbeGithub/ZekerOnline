import { useState } from 'preact/hooks';
import { BANKS, OTHER_BANK, bankById, storeLink, toTel, type Bank } from '../content/banks';
import { NUMBERS } from '../content/numbers';
import { update, useAppState, type AppState } from '../storage';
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
          Fraudelijn van {bank.name}: <a href={`tel:${toTel(bank.fraud)}`}>{bank.fraud}</a>
        </strong>
        <br />
        {bank.outside
          ? `Buiten de kantooruren: ${bank.outside}.`
          : bank.outsideFraudstop
            ? `Buiten de kantooruren: Fraudstop ${NUMBERS.fraudstop.value}.`
            : 'Dag en nacht bereikbaar.'}
        {bank.note ? ` ${bank.note}` : ''}
        <br />
        Kijk of dit nummer ook op de achterkant van uw bankkaart of op de website van uw bank staat. Staat er een ander nummer? Gebruik dat, en laat het ons weten.
      </span>
    </div>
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
            label="Fraudenummer van uw bank"
            hint="Staat op de achterkant van uw bankkaart of op de website van uw bank. Typ het adres van de website zelf in."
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

export function contactsFor(s: AppState): Contact[] {
  const list: Contact[] = [
    { name: 'Fraudstop (bank en kaart)', tel: toTel(NUMBERS.fraudstop.value), note: 'Dag en nacht. Fraude met bank of kaart. Verbindt u door met uw eigen bank.' },
  ];
  const bank = bankById(s.card.bankId);
  if (bank) {
    // Some banks use Fraudstop itself: one contact is enough.
    if (bank.fraud !== NUMBERS.fraudstop.value) list.push({ name: `${bank.name} fraudelijn (echt)`, tel: toTel(bank.fraud), note: 'Echt nummer van mijn bank, uit De Huisbewaarder.' });
    if (bank.outside) list.push({ name: `${bank.name} fraudelijn buiten kantooruren`, tel: toTel(bank.outside) });
  } else if (s.card.bankPhone.trim()) {
    list.push({ name: `${s.card.bankName.trim() || 'Mijn bank'} (echt)`, tel: toTel(s.card.bankPhone), note: 'Echt nummer van mijn bank.' });
  }
  if (s.card.helperPhone.trim()) {
    list.push({ name: s.card.helperName.trim() ? `${s.card.helperName.trim()} (vertrouwenspersoon)` : 'Vertrouwenspersoon', tel: toTel(s.card.helperPhone) });
  }
  list.push({ name: 'DOC STOP (identiteitskaart kwijt)', tel: toTel(NUMBERS.docstop.value), note: 'Gratis, dag en nacht.' });
  return list;
}

export function ContactsButton() {
  const s = useAppState();
  const [done, setDone] = useState(false);
  const contacts = contactsFor(s);
  return (
    <div class="contacts-box">
      <ul class="bullets">
        {contacts.map((c) => (
          <li key={c.name}>{c.name}</li>
        ))}
      </ul>
      <button
        type="button"
        class="btn secondary"
        onClick={() => {
          downloadVCard(contacts);
          setDone(true);
        }}
      >
        <Icon name="phone" size={22} />
        Zet deze nummers in mijn contacten
      </button>
      {done && (
        <p class="muted" role="status">
          Uw gsm toont nu de contacten, of een bestand ‘Noodnummers’. Tik erop en kies ‘Bewaar’, ‘Nieuw contact’ of ‘Importeren’. Ziet u niets? Dan zet u ze
          met de hand in uw contacten, zoals hieronder.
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
