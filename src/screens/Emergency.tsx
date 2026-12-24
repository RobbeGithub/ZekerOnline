import { useState } from 'preact/hooks';
import { SITUATIONS } from '../content/emergency';
import { NUMBERS } from '../content/numbers';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { ReadAloud } from '../components/ReadAloud';

export function Emergency({ initial }: { initial?: string } = {}) {
  const [chosen, setChosen] = useState<string | null>(initial ?? null);
  const situation = SITUATIONS.find((s) => s.id === chosen);

  return (
    <>
      <main class="screen with-nav">
        {situation ? (
          <button type="button" class="back" onClick={() => setChosen(null)}>
            <Icon name="arrowLeft" size={22} strokeWidth={2.2} />
            Andere situatie
          </button>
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
                <button type="button" key={s.id} class="choice" onClick={() => { setChosen(s.id); window.scrollTo(0, 0); }}>
                  <span>{s.label}</span>
                  <Icon name="arrowRight" size={22} />
                </button>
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
