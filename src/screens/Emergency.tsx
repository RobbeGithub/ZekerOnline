import { SITUATIONS } from '../content/emergency';
import { NUMBERS } from '../content/numbers';
import { BackLink, BottomNav } from '../components/BottomNav';
import { ProviderNumbers } from '../components/BankBlocks';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';

/** #/hulp is the list, #/hulp/<id> what to do. Two addresses, so that the phone's back button goes back to the list. */
export function Emergency({ id }: { id?: string }) {
  const situation = SITUATIONS.find((s) => s.id === id);

  return (
    <>
      <main class="screen with-nav">
        {situation ? (
          <BackLink href="#/hulp" label="Andere situatie" />
        ) : (
          <BackLink href="#/" label="Uw huis" />
        )}

        <div class="note danger">
          <Icon name="alert" size={22} />
          <span>
            In gevaar of bedreigd? Bel <a href={`tel:${NUMBERS.emergency.tel}`}>112</a>. Politie dringend:{' '}
            <a href={`tel:${NUMBERS.police.tel}`}>101</a>.
          </span>
        </div>

        {!situation ? (
          <>
            <h1 class="h1">Er ging iets mis. Wat is er gebeurd?</h1>
            <p class="body">Blijf rustig. Kies wat het best past.</p>
            <div class="choice-list">
              {SITUATIONS.map((s) => (
                <a key={s.id} class="choice" href={`#/hulp/${s.id}`}>
                  <span>{s.label}</span>
                  <Icon name="arrowRight" size={22} />
                </a>
              ))}
            </div>
          </>
        ) : (
          <>
            <h1 class="h1">{situation.label}</h1>
            <ReadAloud />
            <p class="body">Doe dit, in deze volgorde:</p>
            <ol class="actions-list">
              {situation.actions.map((a, i) => (
                <li key={i} class="card">
                  <span class="num" aria-hidden="true">{i + 1}</span>
                  <div class="action-body">
                    <strong class="action-title">{a.text}</strong>
                    {a.note && <p class="body">{a.note}</p>}
                    {a.tel && (
                      <a class="btn primary" href={`tel:${a.tel}`}>
                        <Icon name="phone" size={22} />
                        Bel nu
                      </a>
                    )}
                    {a.mail && (
                      <a class="btn secondary" href={`mailto:${a.mail}`}>
                        <Icon name="mail" size={22} />
                        Doorsturen
                      </a>
                    )}
                    {a.providers && <ProviderNumbers />}
                    {a.links?.map((l) => (
                      <a key={l.href} class="btn secondary" href={l.href} {...(/^https?:/.test(l.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {l.href.startsWith('tel:') && <Icon name="phone" size={22} />}
                        {l.label}
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </main>
      <BottomNav />
    </>
  );
}
