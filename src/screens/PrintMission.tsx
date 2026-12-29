import { createContext } from 'preact';
import { useContext, useState } from 'preact/hooks';
import { MISSIONS_BY_ID } from '../content/missions';
import { ROOMS } from '../content/rooms';
import { flat, type Block, type Mission, type Step } from '../content/types';
import { CARD_NUMBERS, NUMBERS } from '../content/numbers';
import { bankById } from '../content/banks';
import { sourceLines } from '../content/sources';
import type { GlossaryEntry } from '../content/glossary';
import { GLOSSARY_BY_ID, splitText } from '../glossary';
import { useAppState, type AppState } from '../storage';
import { usePlatform } from '../platform';
import { appAddress, displayUrl, todayShort } from '../format';
import { BackLink } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { bankContactName, ownProvider, withBank } from '../mybank';
import { offerRestartIcon } from '../install';
import { BANKS_WITH_CHECK } from '../components/BankBlocks';
import { choiceFor, stepsFor } from '../helper';

type Device = 'ios' | 'android' | 'both';
const DEVICE_LABEL: Record<Device, string> = { ios: 'iPhone', android: 'Android-gsm', both: 'iPhone en Android-gsm' };

interface Part {
  heading?: string;
  blocks: Block[];
}

/** Everything one step shows for this choice and device, in the same order as the app. */
function partsFor(step: Step, choice: string | undefined, device: Device): Part[] {
  const parts: Part[] = [{ blocks: step.blocks }];
  if (choice && step.byChoice?.[choice]) parts.push({ blocks: step.byChoice[choice] });
  if (device !== 'android' && step.ios) parts.push({ heading: device === 'both' ? 'Op een iPhone' : undefined, blocks: step.ios });
  if (device !== 'ios' && step.android) parts.push({ heading: device === 'both' ? 'Op een Android-gsm' : undefined, blocks: step.android });
  return parts;
}

function blockTexts(b: Block): string[] {
  switch (b.type) {
    case 'p':
    case 'tip':
    case 'warn':
    case 'ok':
      return [b.text];
    case 'list':
    case 'path':
      return b.items;
    case 'example':
      return [b.message, b.explain];
    default:
      return [];
  }
}

/** The difficult words in a printout, alphabetically. */
export function termsIn(texts: string[]): GlossaryEntry[] {
  const seen = new Set<string>();
  for (const t of texts)
    splitText(t, (id) => {
      seen.add(id);
      return true;
    });
  return [...seen]
    .map((id) => GLOSSARY_BY_ID[id])
    .filter(Boolean)
    .sort((a, b) => a.term.localeCompare(b.term, 'nl'));
}

/** On paper, a difficult word is underlined the first time it appears; the explanation is at the back. */
export const PaperTerms = createContext<Set<string>>(new Set());

export function PText({ text }: { text: string }) {
  const used = useContext(PaperTerms);
  const parts = splitText(text, (id) => {
    if (used.has(id)) return false;
    used.add(id);
    return true;
  });
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? p : (
          <span key={i} class="paper-term">
            {p.text}
          </span>
        ),
      )}
    </>
  );
}

function roomName(mission: Mission): string {
  return (ROOMS.find((r) => r.id === mission.room)?.name ?? '').replace('\u00ad', '');
}

export function PrintMission({ id }: { id: string }) {
  const s = useAppState();
  const platform = usePlatform();
  const mission: Mission | undefined = MISSIONS_BY_ID[id];
  const saved = mission && choiceFor(s, mission);
  const savedValid = Boolean(mission?.choose?.options.some((o) => o.id === saved));
  const [choice, setChoice] = useState<string | undefined>(savedValid ? saved : undefined);
  const [showChoices, setShowChoices] = useState(!savedValid);
  const [device, setDevice] = useState<Device>(platform === 'other' ? 'both' : platform);

  if (!mission) {
    return (
      <main class="screen">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Deze opdracht bestaat niet (meer)</h1>
      </main>
    );
  }

  const needsChoice = Boolean(mission.choose) && !choice;
  const steps = needsChoice ? [] : stepsFor(mission, choice);
  const hasVariants = (needsChoice ? mission.steps : steps).some((st) => st.ios || st.android);
  const chosen = mission.choose?.options.find((o) => o.id === choice);
  const iosHomeScreen = (navigator as Navigator & { standalone?: boolean }).standalone === true;

  return (
    <main class="screen print-screen">
      <div class="no-print print-controls">
        <BackLink href={`#/missie/${mission.id}`} label="Terug naar de opdracht" />
        <div class="muted strong">{mission.title}</div>
        <h1 class="h1">Op papier volgen</h1>
        <p class="body">
          U krijgt alle stappen op papier. Zo leest u de uitleg op het blad, terwijl u op uw gsm de instellingen verandert. Elke stap heeft een vakje om af te vinken.
        </p>

        {mission.choose && (showChoices || !chosen) && (
          <section class="intro-section">
            <h2 class="h3">{mission.choose.question}</h2>
            <div class="choice-list">
              {mission.choose.options.map((o) => (
                <button
                  type="button"
                  key={o.id}
                  class={`choice ${choice === o.id ? 'selected' : ''}`}
                  aria-pressed={choice === o.id}
                  onClick={() => {
                    setChoice(o.id);
                    setShowChoices(false);
                  }}
                >
                  <span>
                    {o.label}
                    {o.hint && <span class="choice-hint">{o.hint}</span>}
                  </span>
                  {choice === o.id && <Icon name="check" size={22} strokeWidth={2.4} />}
                </button>
              ))}
            </div>
          </section>
        )}
        {mission.choose && chosen && !showChoices && (
          <div class="switch">
            <span class="muted small">Uitleg voor: {chosen.label}</span>
            <button type="button" onClick={() => setShowChoices(true)}>Andere keuze</button>
          </div>
        )}

        {!needsChoice && hasVariants && (
          <div class="switch" role="group" aria-label="Uitleg voor welk toestel?">
            <span class="muted small">Voor welk toestel?</span>
            {(['ios', 'android', 'both'] as Device[]).map((d) => (
              <button type="button" key={d} class={device === d ? 'on' : ''} aria-pressed={device === d} onClick={() => setDevice(d)}>
                {d === 'both' ? 'Allebei' : DEVICE_LABEL[d]}
              </button>
            ))}
          </div>
        )}

        {!needsChoice && (
          <>
            <button type="button" class="btn primary" onClick={() => window.print()}>
              <Icon name="printer" size={22} />
              Afdrukken
            </button>
            <PrintHelp iosHomeScreen={iosHomeScreen} />
            <h2 class="h3">Zo ziet het blad eruit</h2>
          </>
        )}
      </div>

      {!needsChoice && <PaperMission mission={mission} steps={steps} choice={choice} choiceLabel={chosen?.label} device={hasVariants ? device : undefined} s={s} />}
    </main>
  );
}

export function PrintHelp({ iosHomeScreen }: { iosHomeScreen: boolean }) {
  return (
    <div class="note tip">
      <Icon name="info" size={22} />
      <span>
        {iosHomeScreen ? (
          <>
            Gebeurt er niets als u op ‘Afdrukken’ tikt? Dat kan bij De Huisbewaarder op het beginscherm van een iPhone. Open dan De Huisbewaarder in Safari, tik op{' '}
            <strong>Deel</strong> en dan op <strong>Druk af</strong>.{' '}
          </>
        ) : (
          <>
            Gebeurt er niets? Kies in het menu van uw browser <strong>Delen</strong> en dan <strong>Afdrukken</strong>.{' '}
          </>
        )}
        Geen printer? Kies in het afdrukvenster <strong>Opslaan als pdf</strong>, en geef het bestand aan iemand die het voor u kan afdrukken.
      </span>
    </div>
  );
}

function PaperMission(props: { mission: Mission; steps: Step[]; choice?: string; choiceLabel?: string; device?: Device; s: AppState }) {
  const { mission, steps, choice, choiceLabel, device, s } = props;
  const stepParts = steps.map((st) => partsFor(st, choice, device ?? 'both').map((part) => ({ ...part, blocks: flat(part.blocks).map((b) => withBank(b, s.card)) })));
  const examples: Extract<Block, { type: 'example' }>[] = [];
  for (const parts of stepParts) for (const part of parts) for (const b of part.blocks) if (b.type === 'example') examples.push(b);
  const texts = [
    ...mission.why,
    ...(mission.changes ?? []),
    ...mission.needs,
    ...steps.map((st) => st.title),
    ...stepParts.flatMap((parts) => parts.flatMap((p) => p.blocks.flatMap(blockTexts))),
    ...mission.doneText,
  ];
  const terms = termsIn(texts);
  const meta = [choiceLabel, device ? DEVICE_LABEL[device] : undefined].filter(Boolean).join(' · ');

  return (
    <PaperTerms.Provider value={new Set()}>
      <article class="paper" aria-label="Voorbeeld van het afgedrukte blad">
        <header class="paper-head">
          <div class="paper-brand">De Huisbewaarder · {roomName(mission)}</div>
          <h1 class="paper-title">{mission.title}</h1>
          <div class="paper-meta">
            {meta && <>Uitleg voor: {meta} · </>}
            Afgedrukt op {todayShort()} · ongeveer {mission.minutes} minuten
          </div>
          {terms.length > 0 && <div class="paper-meta">Onderstreepte woorden worden achteraan uitgelegd.</div>}
        </header>

        <section class="paper-section">
          <h2 class="paper-h2">Waarom?</h2>
          {mission.why.map((t) => (
            <p key={t}>
              <PText text={t} />
            </p>
          ))}
        </section>
        {mission.changes && (
          <section class="paper-section">
            <h2 class="paper-h2">Wat verandert er voor u?</h2>
            {mission.changes.map((t) => (
              <p key={t}>
                <PText text={t} />
              </p>
            ))}
          </section>
        )}
        <section class="paper-section">
          <h2 class="paper-h2">Wat hebt u nodig?</h2>
          <ul>
            {mission.needs.map((n) => (
              <li key={n}>
                <PText text={n} />
              </li>
            ))}
          </ul>
        </section>

        {steps.map((st, i) => (
          <section class="paper-step" key={i}>
            <h2 class="paper-h2 paper-step-title">
              <span class="paper-box" aria-hidden="true" />
              <span>
                Stap {i + 1} van {steps.length}: <PText text={st.title} />
              </span>
            </h2>
            {stepParts[i].map((part, j) => (
              <div key={j} class={part.heading ? 'paper-part paper-variant' : 'paper-part'}>
                {part.heading && <h3 class="paper-h3">{part.heading}</h3>}
                {part.blocks.map((b, k) => (
                  <PaperBlock key={k} block={b} exampleNumber={b.type === 'example' ? examples.indexOf(b) + 1 : 0} s={s} />
                ))}
              </div>
            ))}
          </section>
        ))}

        <section class="paper-section paper-done">
          <h2 class="paper-h2">Klaar: {mission.doneTitle}</h2>
          <h3 class="paper-h3">Hoe gaat het voortaan?</h3>
          {mission.doneText.map((t) => (
            <p key={t}>
              <PText text={t} />
            </p>
          ))}
          <p class="paper-small">
            Alles gelukt? Open de opdracht in De Huisbewaarder, en tik bij elke stap op de grote blauwe knop. Dan weet de app dat deze opdracht klaar is.
          </p>
        </section>

        {examples.length > 0 && (
          <section class="paper-section">
            <h2 class="paper-h2">Antwoorden op de oefeningen</h2>
            {examples.map((ex, i) => (
              <p key={i}>
                <strong>
                  Oefening {i + 1}: {ex.answer === 'scam' ? 'oplichting.' : 'waarschijnlijk echt.'}
                </strong>{' '}
                {ex.explain}
              </p>
            ))}
          </section>
        )}

        <PaperTermList terms={terms} />

        <PaperFooter instructions sources={sourceLines(mission.id)} />
      </article>
    </PaperTerms.Provider>
  );
}

/** "Moeilijke woorden", at the back of a printout. */
export function PaperTermList({ terms }: { terms: GlossaryEntry[] }) {
  if (terms.length === 0) return null;
  return (
    <section class="paper-section">
      <h2 class="paper-h2">Moeilijke woorden</h2>
      <dl class="paper-terms">
        {terms.map((t) => (
          <div key={t.id}>
            <dt>{t.term}</dt>
            <dd>{t.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function PaperFooter({ instructions, sources = [] }: { instructions?: boolean; sources?: string[] }) {
  return (
    <footer class="paper-foot">
      <p>
        Lukt een stap niet? Vraag het aan iemand die u vertrouwt, of bel gratis <strong>{NUMBERS.digibank.value}</strong> en vraag naar een digibank in uw buurt.
      </p>
      <p>
        Fraude met uw bank of kaart: bel <strong>{NUMBERS.fraudstop.value}</strong> (Fraudstop), dag en nacht.
      </p>
      {instructions && <p>Apps en toestellen veranderen. De uitleg kan dus verouderd zijn, of een fout bevatten. Ziet uw scherm er anders uit? Kijk dan in de app.</p>}
      {sources.length > 0 && <p class="paper-small">{sources.join(' ')}</p>}
      <p class="paper-small">De Huisbewaarder · {appAddress()}</p>
    </footer>
  );
}

const LINE = '\u00a0';

function PaperBlock({ block, exampleNumber, s }: { block: Block; exampleNumber: number; s: AppState }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <PText text={block.text} />
        </p>
      );
    case 'path':
      return (
        <ol class="paper-path">
          {block.items.map((item, i) => (
            <li key={i}>
              <span class="path-mark" aria-hidden="true">{i === 0 ? '•' : '↓'}</span>
              <strong>
                <PText text={item} />
              </strong>
            </li>
          ))}
        </ol>
      );
    case 'tip':
      return (
        <p class="paper-note">
          <strong>Tip: </strong>
          <PText text={block.text} />
        </p>
      );
    case 'warn':
      return (
        <p class="paper-note paper-warn">
          <strong>Let op: </strong>
          <PText text={block.text} />
        </p>
      );
    case 'ok':
      return (
        <p class="paper-note paper-ok">
          <strong>Gelukt als: </strong>
          <PText text={block.text} />
        </p>
      );
    case 'list':
      return block.ordered ? (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <PText text={item} />
            </li>
          ))}
        </ol>
      ) : (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <PText text={item} />
            </li>
          ))}
        </ul>
      );
    case 'example':
      return (
        <div class="paper-example">
          <div class="paper-small">
            <strong>Oefening {exampleNumber}: echt of oplichting?</strong>
          </div>
          <div class="paper-bubble">
            <div class="paper-small">{block.from}</div>
            <div>{block.message}</div>
          </div>
          <div class="paper-small">Wat denkt u? Het antwoord staat achteraan.</div>
        </div>
      );
    case 'numbers':
      return (
        <ul class="paper-numbers">
          {CARD_NUMBERS.map((n) => (
            <li key={n.value}>
              <strong>{n.label}: {n.value}</strong>
              <span>{n.note}</span>
            </li>
          ))}
          <li>
            <strong>
              {NUMBERS.safeonweb.label}: {NUMBERS.safeonweb.value}
            </strong>
            <span>{NUMBERS.safeonweb.note}</span>
          </li>
        </ul>
      );
    case 'card-form': {
      const bank = bankById(s.card.bankId);
      const rows: [string, string][] = [
        ['Mijn bank', bank?.name ?? s.card.bankName],
        [bank ? 'Fraudenummer van mijn bank' : 'Telefoonnummer van mijn bank', bank?.fraud ?? s.card.bankPhone],
        ['Iemand die ik vertrouw', s.card.helperName],
        ['Telefoonnummer van die persoon', s.card.helperPhone],
      ];
      return (
        <>
          <dl class="paper-fill">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value.trim() || LINE}</dd>
              </div>
            ))}
          </dl>
          <p class="paper-small">Vul dit ook in de app in: dan staat het op uw noodkaart.</p>
        </>
      );
    }
    case 'provider-form': {
      const own = ownProvider(s.card);
      const rows: [string, string][] = [
        ['Mijn provider', own?.name ?? ''],
        ['Nummer om mijn simkaart te laten blokkeren', own?.phone ?? ''],
      ];
      return (
        <dl class="paper-fill">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value || LINE}</dd>
            </div>
          ))}
        </dl>
      );
    }
    case 'home-icon':
      return offerRestartIcon(s, s.platform ?? 'android') ? (
        <p>Staat De Huisbewaarder nog niet op uw startscherm? Doe dat dan eerst: tik in de app op ‘Menu’, en op ‘Zet op uw startscherm’.</p>
      ) : null;
    case 'more':
      // Already in its place (see flat).
      return null;
    case 'contacts':
      return (
        <>
          <ul class="paper-numbers">
            {paperContacts(s).map(([name, value]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{value || 'nummer nog niet ingevuld'}</span>
              </li>
            ))}
          </ul>
          <p class="paper-small">In de app zet u ze met één tik in uw contacten.</p>
        </>
      );
    case 'bank-app': {
      const bank = bankById(s.card.bankId);
      return bank?.app ? (
        <p>
          De echte app van {bank.name} heet <strong>{bank.app}</strong>. Zoek die naam in de App Store of de Play Store. Kijk bij de maker: daar moet{' '}
          <strong>{bank.maker}</strong> staan.
        </p>
      ) : (
        <p>Zoek in de App Store of de Play Store naar de naam van uw bank. Kijk bij de maker: daar moet de naam van uw bank staan.</p>
      );
    }
    case 'bank-call': {
      const bank = bankById(s.card.bankId);
      if (bank && !bank.callCheck) return <p>Bij {bank.name} vonden we zo’n knop niet. U hoeft dus niets op te zoeken.</p>;
      return (
        <ul>
          {(bank ? [bank] : BANKS_WITH_CHECK).map((b) => (
            <li key={b.id}>
              <strong>{b.name}:</strong> {b.callCheck!.ready}
            </li>
          ))}
        </ul>
      );
    }
    case 'system-check':
      return <p class="paper-note">In de app ziet u hier meteen welke versie uw gsm heeft. Op papier kijkt u het zelf na, zoals hieronder.</p>;
    case 'link':
      return <PaperLink label={block.label} href={block.href} />;
    case 'letter':
      return (
        <div class="paper-letter">
          <div>
            <strong>{block.title}</strong>
          </div>
          <pre>{block.text}</pre>
        </div>
      );
  }
}

export function PaperLink({ label, href }: { label: string; href: string }) {
  if (href.startsWith('#/')) {
    return (
      <p class="paper-link">
        In De Huisbewaarder: <strong>{label}</strong>
      </p>
    );
  }
  if (href.startsWith('mailto:')) {
    return (
      <p class="paper-link">
        {label.replace(/^Mail naar\s+/i, 'Stuur een e-mail naar ')}
        {/^Mail naar/i.test(label) ? '' : `: ${href.slice(7)}`}
      </p>
    );
  }
  if (/apps\.apple\.com|play\.google\.com|chromewebstore\.google\.com/.test(href)) {
    return (
      <p class="paper-link">
        <strong>{label}</strong>
        <br />
        Zoek op de naam in de winkel en kijk bij de maker.
      </p>
    );
  }
  return (
    <p class="paper-link">
      <strong>{label}</strong>
      <br />
      Typ zelf in: <span class="paper-url">{displayUrl(href)}</span>
    </p>
  );
}

function paperContacts(s: AppState): [string, string][] {
  const list: [string, string][] = [['Fraudstop (bank en kaart)', NUMBERS.fraudstop.value]];
  const bank = bankById(s.card.bankId);
  if (bank) {
    list.push([bankContactName(s.card), bank.fraud]);
    if (bank.outside) list.push([bankContactName(s.card, 'buiten kantooruren'), bank.outside]);
  } else if (s.card.bankPhone.trim()) {
    list.push([s.card.bankName.trim() || 'Mijn bank', s.card.bankPhone.trim()]);
  } else {
    list.push(['Mijn bank', '']);
  }
  list.push([s.card.helperName.trim() || 'Iemand die ik vertrouw', s.card.helperPhone.trim()]);
  list.push(['DOC STOP (identiteitskaart kwijt)', NUMBERS.docstop.value]);
  return list;
}
