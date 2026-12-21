import type { Mission } from '../types';
import { oplichting } from './basis';

/** Brievenbus en telefoon: where scams arrive. WhatsApp, texts and calls, email. */

export const whatsapp: Mission = {
  id: 'whatsapp',
  room: 'brievenbus',
  title: 'Beveilig uw WhatsApp',
  minutes: 10,
  why: [
    'Oplichters proberen uw WhatsApp over te nemen met een smoes: ‘Ik stuurde per ongeluk een code naar jou, kun je die doorsturen?’ Met die code nemen ze uw account over en vragen ze geld aan uw familie.',
    'Met een eigen pincode erbij lukt dat niet meer, zelfs niet als ze de code van WhatsApp hebben.',
  ],
  changes: [
    'Installeert u WhatsApp op een nieuwe gsm, dan vraagt hij uw eigen pincode. Af en toe vraagt WhatsApp ze ook, om te oefenen.',
    'Oproepen van onbekende nummers gaan niet meer over. U ziet ze wel in uw lijst.',
  ],
  needs: ['Uw gsm met WhatsApp', 'Uw e-mailadres'],
  notUsed: 'Ik gebruik geen WhatsApp',
  steps: [
    {
      title: 'Zet verificatie in twee stappen aan',
      blocks: [
        { type: 'p', text: 'Kies een pincode die u nergens anders gebruikt. Vraagt WhatsApp om een langer wachtwoord in plaats van een pincode? Dat is nog beter. Vul ook uw e-mailadres in: daarmee kunt u de code herstellen als u ze vergeet.' },
        { type: 'tip', text: 'Schrijf de pincode in uw wachtwoordboekje.' },
      ],
      ios: [{ type: 'path', items: ['WhatsApp', 'Instellingen (rechtsonder)', 'Account', 'Verificatie in twee stappen', 'Schakel in'] }],
      android: [{ type: 'path', items: ['WhatsApp', '⋮ rechtsboven', 'Instellingen', 'Account', 'Verificatie in twee stappen', 'Inschakelen'] }],
    },
    {
      title: 'Demp onbekende bellers',
      blocks: [
        { type: 'p', text: 'Oplichters bellen vaak via WhatsApp met een buitenlands nummer. Met deze instelling gaat zo’n oproep niet meer over.' },
        { type: 'tip', text: 'Vindt u het niet? Zoek in de instellingen van WhatsApp naar ‘bellers’.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen', 'Privacy', 'Bellen', 'Onbekende bellers dempen'] }],
      android: [{ type: 'path', items: ['⋮', 'Instellingen', 'Privacy', 'Bellen', 'Onbekende bellers dempen'] }],
    },
    {
      title: 'Wie mag u in een groep zetten?',
      blocks: [
        { type: 'p', text: 'Kies ‘Mijn contacten’. Dan kunnen vreemden u niet meer in een groep zetten, zoals de valse ‘beleggingsclubs’.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen', 'Privacy', 'Groepen'] }],
      android: [{ type: 'path', items: ['⋮', 'Instellingen', 'Privacy', 'Groepen'] }],
    },
    {
      title: 'Kijk welke toestellen meelezen',
      blocks: [
        { type: 'p', text: 'WhatsApp kan ook op een computer of tablet open staan. Ziet u een toestel dat u niet kent? Tik erop en kies ‘Uitloggen’.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen', 'Gekoppelde apparaten'] }],
      android: [{ type: 'path', items: ['⋮', 'Gekoppelde apparaten'] }],
    },
  ],
  doneTitle: 'Uw WhatsApp is beter beschermd',
  doneText: [
    'Geef de code van WhatsApp (6 cijfers per sms) nooit door. Aan niemand.',
    'Krijgt u een bericht van een ‘nieuw nummer’ van uw kind of kleinkind? Bel het oude nummer, of vraag naar uw familiecodewoord.',
  ],
  checkedOn: null,
};

export const smsOproepen: Mission = {
  id: 'sms-oproepen',
  room: 'brievenbus',
  title: 'Minder oplichting via sms en telefoon',
  minutes: 10,
  why: [
    'Veel oplichting begint met een sms of een telefoontje: een pakje dat niet geleverd kon worden, een boete, een premie, of ‘de bank’.',
    'Uw gsm kan veel verdachte berichten en oproepen zelf al apart zetten.',
  ],
  changes: ['Sms’en van onbekenden komen in een aparte lijst.', 'Verdachte oproepen krijgen een waarschuwing.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Filter sms’en van onbekenden',
      blocks: [],
      ios: [
        { type: 'path', items: ['Instellingen', 'Apps', 'Berichten', 'Onbekend en spam', 'Filter onbekende afzenders'] },
        { type: 'p', text: 'Bij een oudere iPhone staat Berichten meteen in Instellingen, zonder ‘Apps’.' },
      ],
      android: [{ type: 'path', items: ['Berichten', 'uw foto of ⋮', 'Instellingen', 'Spambescherming'] }],
    },
    {
      title: 'Waarschuwing bij verdachte oproepen',
      blocks: [],
      ios: [
        { type: 'path', items: ['Instellingen', 'Apps', 'Telefoon', 'Leg onbekende bellers het zwijgen op'] },
        { type: 'warn', text: 'Let op: dan gaat ook een oproep van de dokter of het ziekenhuis niet over, als dat nummer niet in uw contacten staat. U ziet de oproep wel in uw lijst. Twijfelt u, laat het dan uit.' },
      ],
      android: [{ type: 'path', items: ['Telefoon', '⋮', 'Instellingen', 'Beller-ID en spam'] }],
    },
    {
      title: 'Schrijf u in op de Bel-me-niet-meer-lijst',
      blocks: [
        { type: 'p', text: 'Dan mogen Belgische bedrijven u niet meer bellen om iets te verkopen. Het is gratis, en het duurt een paar minuten.' },
        { type: 'link', label: 'Open bel-me-niet-meer.be', href: 'https://www.bel-me-niet-meer.be' },
        { type: 'tip', text: 'Oplichters houden zich niet aan die lijst. Belt iemand u daarna toch om iets te verkopen? Dan is hij extra verdacht.' },
      ],
    },
    {
      title: 'Stuur verdachte berichten door',
      blocks: [
        { type: 'p', text: 'Maak een schermafbeelding van het bericht en mail die naar verdacht@safeonweb.be. Safeonweb laat de valse links blokkeren. Zo beschermt u anderen. Verwijder het bericht daarna.' },
        { type: 'link', label: 'Mail naar verdacht@safeonweb.be', href: 'mailto:verdacht@safeonweb.be' },
      ],
      ios: [{ type: 'p', text: 'Schermafbeelding: druk tegelijk op de zijknop en de knop ‘volume omhoog’.' }],
      android: [{ type: 'p', text: 'Schermafbeelding: druk tegelijk op de aan-uitknop en de knop ‘volume omlaag’.' }],
    },
  ],
  doneTitle: 'Minder oplichters komen tot bij u',
  doneText: [
    'Een sms met een link over een pakje, een boete of een premie? Tik er niet op. Kijk zelf in de app of op de website van de afzender.',
    'Twijfelt u aan een oproep? Hang op en bel zelf terug, met een nummer dat u al had.',
  ],
  checkedOn: null,
};

export const emailSpam: Mission = {
  id: 'email-spam',
  room: 'brievenbus',
  title: 'Herken valse mails',
  minutes: 10,
  why: [
    'Een valse mail lijkt vaak perfect: met het logo van uw bank, bpost of de overheid. Maar het echte adres van de afzender verraadt veel.',
  ],
  needs: ['Uw gsm of computer met uw e-mail'],
  steps: [
    {
      title: 'Kijk wie het echt stuurt',
      blocks: [
        { type: 'p', text: 'Tik op de naam van de afzender. Dan ziet u het echte e-mailadres. ‘KBC Bank’ met het adres info@kbc-veilig-online.com is vals.' },
        {
          type: 'example',
          from: 'bpost <levering@bpost-pakket-info.com>',
          message: 'Uw pakket kon niet worden geleverd. Betaal € 1,99 verzendkosten om een nieuwe levering te plannen.',
          answer: 'scam',
          explain: 'Het adres is niet van bpost, en het kleine bedrag is een lokmiddel om uw kaartgegevens te krijgen.',
        },
      ],
    },
    {
      title: 'Echte overheidspost staat in uw eBox',
      blocks: [
        { type: 'p', text: 'Echte berichten van de overheid vindt u in uw eBox of in Mijn Burgerprofiel. Krijgt u een mail over een terugbetaling of premie met een link? Log zelf in, zonder op de link te tikken.' },
      ],
    },
    {
      title: 'Spam of uitschrijven?',
      blocks: [
        { type: 'p', text: 'Een nieuwsbrief waarvoor u zich ooit inschreef? Uitschrijven werkt.' },
        { type: 'p', text: 'Rommel van onbekenden? Tik nergens op, ook niet op ‘uitschrijven’. Markeer de mail als spam of phishing.' },
      ],
    },
    {
      title: 'Stuur valse mails door',
      blocks: [
        { type: 'p', text: 'Stuur de mail door naar verdacht@safeonweb.be en verwijder ze daarna. Dat is veilig, ook als de mail vals is.' },
        { type: 'link', label: 'Mail naar verdacht@safeonweb.be', href: 'mailto:verdacht@safeonweb.be' },
      ],
    },
  ],
  doneTitle: 'U kijkt verder dan het logo',
  doneText: ['Twijfelt u aan een mail? Open de echte app of website zelf, door het adres te typen. Nooit via de link in de mail.'],
  checkedOn: null,
};

export const BRIEVENBUS: Mission[] = [oplichting, whatsapp, smsOproepen, emailSpam];
