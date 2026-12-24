// Writes public/herinnering/<year>-<month>.ics: one small calendar file for each month of the next five years.
// Real files instead of files made on the phone, because iPhones open those more reliably.
// Runs before every build. The app picks the file for the first day of the right month (src/checkup.ts).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const r = JSON.parse(readFileSync('src/content/reminder.json', 'utf8'));
const dir = 'public/herinnering';
const esc = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,');
/** Calendar files allow 75 bytes per line; longer lines continue on the next one after a space. */
const fold = (line) => {
  const out = [];
  let cur = '';
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > 73) {
      out.push(cur);
      cur = ' ';
    }
    cur += ch;
  }
  return [...out, cur].join('\r\n');
};
const clock = (t) => `${t.replace(':', '')}00`;

rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const thisYear = new Date().getFullYear();
let count = 0;
for (let y = thisYear; y <= thisYear + 5; y++)
  for (let m = 1; m <= 12; m++) {
    const mm = String(m).padStart(2, '0');
    const day = `${y}${mm}01`;
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//De Huisbewaarder//Jaarlijkse controle//NL',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:jaarlijkse-controle-${y}-${mm}@zekeronline`,
      'DTSTAMP:20260101T000000Z',
      // No time zone: 10 o'clock wherever the person is.
      `DTSTART:${day}T${clock(r.start)}`,
      `DTEND:${day}T${clock(r.end)}`,
      'RRULE:FREQ=YEARLY',
      `SUMMARY:${esc(r.title)}`,
      `DESCRIPTION:${esc(r.details)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(r.title)}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ];
    writeFileSync(`${dir}/${y}-${mm}.ics`, lines.map(fold).join('\r\n') + '\r\n');
    count++;
  }
console.log(`reminders: ${count} files in ${dir}`);
