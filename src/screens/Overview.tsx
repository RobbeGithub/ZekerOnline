import { useMemo } from 'preact/hooks';
import { renderSVG } from 'uqr';
import { hasTicks, inGroups, makeCode } from '../backup';
import { CopyCode } from '../components/CopyCode';
import { ROOMS } from '../content/rooms';
import { MISSIONS, nextMission } from '../content/missions';
import { TOPICS } from '../content/topics';
import { learnedCount, practiceStatus } from '../practice';
import { isSettled, today, useAppState } from '../storage';
import { appAddress, shortDate, todayShort } from '../format';
import { longDate } from '../checkup';
import { NUMBERS } from '../content/numbers';
import { BackLink } from '../components/BottomNav';
import { Icon } from '../components/Icon';
import { roomStatus, STATUS_LABEL } from './Home';
import { stepsFor } from '../helper';
import { PrintHelp } from './PrintMission';

/** All rooms and missions on one sheet: what is done, what is busy, what is still to do. */
export function Overview() {
  const s = useAppState();
  const next = nextMission(s);
  const doneCount = MISSIONS.filter((m) => isSettled(s, m.id)).length;
  // The code that brings the ticks back, as a QR code and to type over. Only when there is something to bring back.
  const code = hasTicks(s) ? makeCode(s, today()) : '';
  const qr = useMemo(() => code && renderSVG(`${location.origin}${location.pathname}#/terug/${code}`, { ecc: 'M', border: 1, whiteColor: '#ffffff', blackColor: '#000000' }), [code]);
  const iosHomeScreen = (navigator as Navigator & { standalone?: boolean }).standalone === true;

  return (
    <main class="screen print-screen">
      <div class="no-print print-controls">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Overzicht van uw huis</h1>
        <p class="body">
          Alle opdrachten op een rij: wat klaar is, waar u mee bezig bent en wat nog moet. Handig om af te drukken en samen te bekijken met iemand die u helpt.
        </p>
        <button type="button" class="btn primary" onClick={() => window.print()}>
          <Icon name="printer" size={22} />
          Afdrukken
        </button>
        <PrintHelp iosHomeScreen={iosHomeScreen} />
        <p class="muted">
          Wilt u de stappen van één opdracht op papier? Open die opdracht en tik op ‘Liever op papier? Druk de stappen af’.
        </p>
        {code && (
          <section class="card">
            <h2 class="h3">Bewaar het blad: er staat een code op</h2>
            <p class="body">
              Raakt u uw voortgang kwijt, of krijgt u een nieuwe gsm? Dan zet u met die code al uw vinkjes terug. Geen printer? Schrijf de code over in uw
              wachtwoordboekje.
            </p>
            <CopyCode />
          </section>
        )}
        <a class="handoff-link" href="#/terug">
          <Icon name="arrowRight" size={20} />
          Hebt u al een code? Haal uw voortgang terug
        </a>
        <a class="handoff-link" href="#/vraaghulp">
          <Icon name="person" size={20} />
          Woont die persoon niet bij u? Vraag hulp met een bericht
        </a>
        <h2 class="h3">Zo ziet het blad eruit</h2>
      </div>

      <article class="paper paper-overview" aria-label="Voorbeeld van het afgedrukte blad">
        <header class="paper-head">
          {qr && <div class="paper-qr" aria-hidden="true" dangerouslySetInnerHTML={{ __html: qr }} />}
          <div class="paper-brand">De Huisbewaarder</div>
          <h1 class="paper-title">Mijn digitale huis</h1>
          <div class="paper-meta">
            Stand op {todayShort()} · {doneCount} van {MISSIONS.length} opdrachten in orde
          </div>
          <div class="paper-meta">Een leeg vakje: nog te doen. Een vinkje: in orde (met de datum), of niet nodig voor u.</div>
          {(s.checkup.last || practiceStatus(s) !== 'todo') && (
            <div class="paper-meta">
              {[s.checkup.last && `Laatste jaarlijkse controle: ${longDate(s.checkup.last)}`, learnedCount(s.practice) > 0 && `Oefenhoek: ${learnedCount(s.practice)} van ${TOPICS.length} onderwerpen geleerd`, s.practice.done && `Oefentest in orde: ${shortDate(s.practice.done)}`]
                .filter(Boolean)
                .join(' · ')}
            </div>
          )}
          {next && (
            <div class="paper-meta">
              Volgende stap: <strong>{next.title}</strong>
            </div>
          )}
          {code && (
            <div class="paper-meta">
              Voortgang kwijt? Scan de vierkante code met uw gsm, of zoek in De Huisbewaarder naar ‘voortgang kwijt’ en typ over:{' '}
              <strong class="paper-code">{inGroups(code)}</strong>
            </div>
          )}
        </header>

        <div class="paper-rooms">
          {ROOMS.map((room) => {
            const missions = MISSIONS.filter((m) => m.room === room.id);
            if (missions.length === 0) return null;
            const status = roomStatus(room, s);
            return (
              <section class="paper-room" key={room.id}>
                <h2 class="paper-h2">
                  {room.name.replace('\u00ad', '')} <span class="paper-room-status">{STATUS_LABEL[status]}</span>
                </h2>
                <ul class="paper-missions">
                  {missions.map((m) => {
                    const done = s.done[m.id];
                    const notNeeded = s.notNeeded[m.id];
                    const at = s.progress[m.id];
                    const settled = Boolean(done || notNeeded);
                    const total = stepsFor(m, s.choices[m.id]).length;
                    const label = done
                      ? shortDate(done)
                      : notNeeded
                        ? 'niet nodig'
                        : at !== undefined
                          ? `bezig met stap ${Math.min(at + 1, total)} van ${total}`
                          : '';
                    return (
                      <li key={m.id} class={settled ? 'is-done' : undefined}>
                        <span class="paper-box" aria-hidden="true">
                          {settled && <Icon name="check" size={14} strokeWidth={3} />}
                        </span>
                        <span>
                          {m.title} {label && <span class="paper-status">({label})</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>

        <footer class="paper-foot">
          <p>
            Hulp nodig? Bel gratis <strong>{NUMBERS.digibank.value}</strong> en vraag naar een digibank. Fraude met uw bank of kaart: Fraudstop{' '}
            <strong>{NUMBERS.fraudstop.value}</strong>, dag en nacht.
          </p>
          <p class="paper-small">{code ? 'Dit blad bevat geen wachtwoorden. In de code zitten alleen uw vinkjes.' : 'Dit blad bevat geen wachtwoorden of codes.'} De Huisbewaarder · {appAddress()}</p>
        </footer>
      </article>
    </main>
  );
}
