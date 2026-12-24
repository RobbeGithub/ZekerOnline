import { googleCalendarUrl, longDate, REMINDER_TITLE, reminderFile } from '../checkup';
import { usePlatform } from '../platform';
import { Icon } from './Icon';

/**
 * A reminder in the person's own calendar, because a web app can't reliably send one.
 * - iPhone in the browser: a calendar file, which Safari opens as an event.
 * - iPhone from the home-screen icon: downloads don't work there (WebKit bugs 209407 and 290847), so explain it by hand.
 * - Android and computers: Google Calendar with everything filled in, or the calendar file for other calendars.
 */
export function Reminder({ date }: { date: string }) {
  const platform = usePlatform();
  const standalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  const day = longDate(date);
  return (
    <section class="card reminder">
      <h2 class="h3">Zet een herinnering in uw agenda</h2>
      <p class="body">
        Voor <strong>{day}</strong>, en daarna elk jaar. Zo vergeet u de controle niet.
      </p>
      {platform === 'ios' && standalone && (
        <p class="body">
          Open de app Agenda op uw iPhone en tik op het plusteken. Geef de afspraak de naam ‘{REMINDER_TITLE}’ en kies {day}. Kies bij ‘Herhaal’ voor elk
          jaar.
        </p>
      )}
      {platform === 'ios' && !standalone && (
        <>
          <a class="btn secondary" href={reminderFile(date)}>
            <Icon name="calendar" size={22} />
            Zet in mijn agenda
          </a>
          <p class="muted small">Uw iPhone toont de afspraak. Kies daar om ze toe te voegen.</p>
        </>
      )}
      {platform !== 'ios' && (
        <>
          <p class="body">Welke agenda gebruikt u?</p>
          <a class="btn secondary" href={googleCalendarUrl(date)} target="_blank" rel="noopener noreferrer">
            <Icon name="calendar" size={22} />
            Google Agenda
          </a>
          <a class="btn secondary" href={reminderFile(date)} download={`huisbewaarder-${date.slice(0, 7)}.ics`}>
            <Icon name="calendar" size={22} />
            Samsung of een andere
          </a>
          <p class="muted small">
            Google Agenda krijgt alleen de naam en de datum van de afspraak. Bij een andere agenda downloadt uw toestel een klein bestand: open het en bewaar
            de afspraak.
          </p>
        </>
      )}
      <p class="body">
        Liever op papier? Schrijf op uw kalender, bij {day}: ‘{REMINDER_TITLE}’
      </p>
      <p class="muted small">De Huisbewaarder stuurt u zelf nooit een bericht. Krijgt u er toch een ‘van De Huisbewaarder’? Dan is het vals.</p>
    </section>
  );
}
