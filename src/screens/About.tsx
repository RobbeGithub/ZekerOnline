import { APP_VERSION } from '../config';
import { useEffect, useState } from 'preact/hooks';
import { pickVoice, whenVoicesReady } from '../speech';
import type { Platform } from '../content/types';
import { resetAll, update, useAppState } from '../storage';
import { PLATFORM_NAMES, detectPlatform } from '../platform';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { TextSizeChoice } from '../components/TextSize';
import { openedAsApp } from '../install';

export function About() {
  const s = useAppState();
  const [confirming, setConfirming] = useState(false);
  const detected = detectPlatform();
  const options: (Platform | null)[] = [null, 'ios', 'android'];

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Over De Huis­bewaarder</h1>
        <p class="body">
          De Huisbewaarder helpt u stap voor stap om veilig te zijn op uw gsm en op internet. Het is gratis en zonder reclame.
        </p>

        <a class="btn secondary" href="#/uitleg">Hoe werkt De Huis­bewaarder?</a>

        <section class="card">
          <h2 class="h3">Wat De Huisbewaarder nooit doet</h2>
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
          <p class="body strong">Vraagt iemand dit “namens De Huisbewaarder”? Dan is het oplichting.</p>
        </section>

        <section class="card">
          <h2 class="h3">Uw gegevens</h2>
          <p class="body">
            Alles blijft op dit toestel: uw voortgang en uw noodkaart. Er is geen account, en De Huisbewaarder verzamelt niets. Alleen als u zelf een melding verstuurt over een stap, gaat die melding per e-mail naar de makers. Daarin staat niets van uw noodkaart.
          </p>
          <p class="body">
            Vraagt u iemand om hulp? Dan verstuurt u zelf een bericht, met uw eigen sms-app, WhatsApp of mail. U ziet vooraf wat erin staat: bij welke opdracht en stap u bent, of hoeveel opdrachten klaar zijn. Meer niet.
          </p>
          <p class="body">
            Verwijdert u in uw browser de cookies of de sitegegevens? Dan zijn uw voortgang en uw noodkaart ook weg. Druk daarom uw noodkaart
            af, en ook uw overzicht: daarop staat een code om uw voortgang terug te halen.
          </p>
          {(s.platform ?? detected) === 'ios' && !openedAsApp() && (
            <p class="body">
              Op een iPhone kan Safari ze ook vanzelf wissen, als u De Huisbewaarder een week niet opent. Met het icoon op uw beginscherm gebeurt dat niet.
            </p>
          )}
          <a class="btn secondary" href="#/overzicht">Toon mijn overzicht</a>
          <a class="btn secondary" href="#/terug">Haal uw voortgang terug</a>
        </section>

        {!openedAsApp() && (
          <section class="card">
            <h2 class="h3">Openen als een app</h2>
            <p class="body">Met een eigen icoon opent u De Huisbewaarder met één tik.</p>
            <a class="btn secondary" href="#/startscherm">Zet op uw {(s.platform ?? detected) === 'ios' ? 'beginscherm' : 'startscherm'}</a>
          </section>
        )}

        <section class="card">
          <h2 class="h3">Grootte van de tekst</h2>
          <TextSizeChoice />
        </section>

        <ReadSettings />

        <section class="card">
          <h2 class="h3">Moeilijke woorden</h2>
          <p class="body">Alle moeilijke woorden uit De Huisbewaarder, gewoon uitgelegd.</p>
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

        <section class="card">
          <h2 class="h3">Er kan iets fout zijn</h2>
          <p class="body">
            De Huisbewaarder is met zorg gemaakt. Toch kan er iets verkeerd of verouderd zijn, want apps en toestellen veranderen vaak. Weet u niet zeker of iets
            klopt? Vraag het na bij uw bank, bij de maker van de app, of aan iemand die u vertrouwt.
          </p>
          <p class="body">
            U gebruikt De Huisbewaarder op eigen verantwoordelijkheid. De maker is niet aansprakelijk voor schade door een fout in de app, of door het gebruik
            ervan, voor zover de wet dat toelaat.
          </p>
        </section>

        <section class="card">
          <h2 class="h3">Licenties</h2>
          <p class="body">© 2026 Robbe Sterckx. De code valt onder de EUPL-1.2, de teksten onder CC BY-SA 4.0: u mag ze hergebruiken als u De Huisbewaarder vermeldt en uw aanpassingen op dezelfde manier deelt.</p>
          <p class="body">Namen en logo’s van banken, apps en diensten zijn van hun eigenaars. De Huisbewaarder is niet met hen verbonden.</p>
          <a href="./THIRD-PARTY-NOTICES.txt" target="_blank" rel="noopener">Open-sourceonderdelen en hun licenties</a>
        </section>

        <p class="beta-note">Versie {APP_VERSION}</p>
      </main>
      <BottomNav />
    </>
  );
}

function ReadSettings() {
  const { readRate } = useAppState();
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null | undefined>(undefined);
  useEffect(() => whenVoicesReady(() => setVoice(pickVoice())), []);
  const set = (r: 'normal' | 'slow') => update((st) => ({ ...st, readRate: r }));
  return (
    <section class="card">
      <h2 class="h3">Voorlezen</h2>
      {voice === undefined ? (
        <p class="body">Even kijken of uw toestel kan voorlezen…</p>
      ) : voice ? (
        <>
          <p class="body">In elke opdracht staat een knop ‘Lees voor’. Uw toestel leest dan de uitleg voor, met zijn eigen stem: {voice.name}.</p>
          <div class="switch" role="group" aria-label="Snelheid van voorlezen">
            <span class="muted small">Snelheid:</span>
            <button type="button" class={readRate === 'normal' ? 'on' : ''} aria-pressed={readRate === 'normal'} onClick={() => set('normal')}>Gewoon</button>
            <button type="button" class={readRate === 'slow' ? 'on' : ''} aria-pressed={readRate === 'slow'} onClick={() => set('slow')}>Trager</button>
          </div>
          <p class="muted small">
            Op sommige computers gebruikt de browser een stem op internet, van Google of Microsoft. Dan gaat de uitleg die u laat voorlezen naar
            hen. Uw noodkaart wordt nooit voorgelezen.
          </p>
        </>
      ) : (
        <>
          <p class="body">Op dit toestel is er geen Nederlandse stem om voor te lezen. Daarom ziet u de knop ‘Lees voor’ niet.</p>
          <ul class="bullets">
            <li>Android: Instellingen › zoek ‘Tekst-naar-spraak’ › kies Nederlands, en download de stem.</li>
            <li>iPhone: Instellingen › Toegankelijkheid › Gesproken materiaal › Stemmen › Nederlands.</li>
            <li>Brave blokkeert soms de stemmen. Probeer dan Chrome of Safari.</li>
          </ul>
        </>
      )}
    </section>
  );
}
