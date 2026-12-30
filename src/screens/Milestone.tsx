import { FIRST_RUN, MISSIONS, nextMission } from '../content/missions';
import { isSettled, useAppState } from '../storage';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';

/** What each of the most important missions (FIRST_RUN) gave the person. Follows "U hebt nu:". */
const WON: Record<string, string> = {
  noodkaart: 'een noodkaart met de echte nummers',
  herstel: 'een vaste plek voor uw reservesleutels',
  oplichting: 'vijf regels die u tegen oplichting beschermen',
  schermslot: 'een slot op uw gsm',
  'back-up': 'een back-up van uw foto’s en contacten',
  'gsm-nummer': 'een simkaart waar een dief niets mee kan',
  updates: 'een gsm die zichzelf bijwerkt',
  wachtwoorden: 'een goede plek voor uw wachtwoorden',
  'email-wachtwoord': 'een uniek wachtwoord voor uw e-mail',
  'email-slot': 'een tweede slot op uw e-mail',
  'bank-meldingen': 'een melding bij elke betaling',
  'bank-limieten': 'limieten die bij u passen',
  whatsapp: 'een WhatsApp die niemand zomaar overneemt',
  computer: 'een bijgewerkte computer met een slot erop',
};

/** #/belangrijkste: once, after the last of the missions in FIRST_RUN. Until then the address shows the list (Important.tsx). */
export function Milestone() {
  const s = useAppState();
  const next = nextMission(s);
  const won = FIRST_RUN.filter((id) => s.done[id]);
  const left = MISSIONS.filter((m) => !isSettled(s, m.id)).length;
  return (
    <main class="screen center">
      <div class="done-mark" aria-hidden="true">
        <Icon name="check" size={44} strokeWidth={3} />
      </div>
      <div class="eyebrow good">Proficiat!</div>
      <h1 class="h1 large">Het belangrijkste is klaar</h1>
      <ReadAloud />
      {won.length > 0 && (
        <section class="card left">
          <h2 class="h3">Dit hebt u nu</h2>
          <ul class="bullets">
            {won.map((id) => (
              <li key={id}>{WON[id]}</li>
            ))}
          </ul>
        </section>
      )}
      {next && (
        <p class="body">
          U mag hier gerust stoppen. Hebt u zin in meer? Er {left === 1 ? 'is nog één opdracht' : `zijn nog ${left} opdrachten`}. Eén per week is al goed.
        </p>
      )}
      <div class="actions">
        <a class="btn primary" href="#/">Naar uw huis</a>
        {next && (
          <a class="btn secondary" href={`#/missie/${next.id}`}>
            Volgende opdracht: {next.title}
          </a>
        )}
      </div>
    </main>
  );
}
