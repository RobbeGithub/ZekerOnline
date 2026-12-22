import { APP_VERSION } from '../config';
import { useState } from 'preact/hooks';
import type { Platform } from '../content/types';
import { resetAll, update, useAppState } from '../storage';
import { PLATFORM_NAMES, detectPlatform } from '../platform';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

export function About() {
  const s = useAppState();
  const [confirming, setConfirming] = useState(false);
  const detected = detectPlatform();
  const options: (Platform | null)[] = [null, 'ios', 'android'];

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Over ZekerOnline</h1>
        <p class="body">
          ZekerOnline helpt u stap voor stap om veilig te zijn op uw gsm en op internet. Het is gratis en zonder reclame.
        </p>

        <section class="card">
          <h2 class="h3">Wat ZekerOnline nooit doet</h2>
          <ul class="needs">
            {[
              'U opbellen',
              'Vragen naar uw wachtwoord, een code of bankgegevens',
              'Vragen om een app te installeren voor hulp op afstand',
              'Vragen om geld over te schrijven',
            ].map((t) => (
              <li key={t}>
                <Icon name="lock" size={22} />
                {t}
              </li>
            ))}
          </ul>
          <p class="body strong">Vraagt iemand dit “namens ZekerOnline”? Dan is het oplichting.</p>
        </section>

        <section class="card">
          <h2 class="h3">Uw gegevens</h2>
          <p class="body">
            Alles blijft op dit toestel: uw voortgang en uw noodkaart. Er is geen account, en ZekerOnline verzamelt niets. Alleen als u zelf een melding verstuurt over een stap, gaat die melding per e-mail naar de makers. Daarin staat niets van uw noodkaart.
          </p>
        </section>

        <section class="card">
          <h2 class="h3">Moeilijke woorden</h2>
          <p class="body">Alle moeilijke woorden uit ZekerOnline, gewoon uitgelegd.</p>
          <a class="btn secondary" href="#/woorden">Bekijk de woordenlijst</a>
        </section>

        <section class="card">
          <h2 class="h3">Naar een ander toestel</h2>
          <p class="body">Een tablet of nieuwe gsm? Zet uw voortgang en uw noodkaart over met een code die u scant. Er gaat niets via internet.</p>
          <a class="btn secondary" href="#/overzetten">Zet uw gegevens over</a>
        </section>

        <section class="card">
          <h2 class="h3">Uw toestel</h2>
          <p class="body">De uitleg past zich aan uw toestel aan. Klopt het niet? Kies hier.</p>
          <div class="choice-list">
            {options.map((p) => {
              const label = p === null ? `Automatisch (${PLATFORM_NAMES[detected]})` : PLATFORM_NAMES[p];
              const on = s.platform === p;
              return (
                <button
                  type="button"
                  key={String(p)}
                  class={`choice ${on ? 'selected' : ''}`}
                  aria-pressed={on}
                  onClick={() => update((st) => ({ ...st, platform: p }))}
                >
                  <span>{label}</span>
                  {on && <Icon name="check" size={22} strokeWidth={2.4} />}
                </button>
              );
            })}
          </div>
        </section>

        <section class="card">
          <h2 class="h3">Opnieuw beginnen</h2>
          {!confirming ? (
            <button type="button" class="btn secondary" onClick={() => setConfirming(true)}>Alles wissen</button>
          ) : (
            <>
              <p class="body">Uw voortgang en uw noodkaart worden gewist. Zeker?</p>
              <div class="two-buttons">
                <button type="button" class="btn danger" onClick={() => { resetAll(); setConfirming(false); location.hash = '#/'; }}>Ja, wis alles</button>
                <button type="button" class="btn secondary" onClick={() => setConfirming(false)}>Nee</button>
              </div>
            </>
          )}
        </section>

        <a class="btn secondary" href="#/welkom">Bekijk de uitleg van ZekerOnline opnieuw</a>
        <p class="beta-note">Versie {APP_VERSION}, proefversie. De uitleg is nog niet door experts nagekeken.</p>
      </main>
      <BottomNav />
    </>
  );
}
