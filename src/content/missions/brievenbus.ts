import type { Mission } from '../types';
import { oplichting } from './basis';

/** Brievenbus en telefoon: where scams arrive. WhatsApp, texts and calls, email. */

export const whatsapp: Mission = {
  id: 'whatsapp',
  room: 'brievenbus',
  title: 'Beveilig uw WhatsApp',
  minutes: 10,
  why: [
    'Oplichters proberen uw WhatsApp over te nemen met een smoes: ‘Ik stuurde per ongeluk een code naar jou, kun je die doorsturen?’ Met die code nemen ze uw account over en vragen ze in uw naam geld aan uw familie.',
    'Met een eigen pincode erbij lukt dat niet meer, zelfs niet als ze de code van WhatsApp hebben.',
  ],
  changes: [
    'Installeert u WhatsApp op een nieuwe gsm, dan vraagt WhatsApp uw eigen pincode. Af en toe vraagt WhatsApp ze ook zomaar, om te oefenen. Dat is normaal.',
    'Oproepen via WhatsApp van nummers die niet in uw contacten staan, gaan niet meer over. U ziet ze wel in uw lijst met oproepen.',
    'Vreemden kunnen u niet meer zomaar in een groep zetten.',
  ],
  needs: ['Uw gsm met WhatsApp', 'Uw e-mailadres', 'Uw wachtwoordboekje'],
  notUsed: 'Ik gebruik geen WhatsApp',
  steps: [
    {
      title: 'Open de instellingen van WhatsApp',
      blocks: [{ type: 'p', text: 'Alle stappen gebeuren in de instellingen van WhatsApp zelf, niet in de instellingen van uw gsm.' }],
      ios: [{ type: 'path', items: ['Open WhatsApp', 'Tik rechtsonder op ‘Instellingen’ (het tandwiel)'] }],
      android: [{ type: 'path', items: ['Open WhatsApp', 'Tik rechtsboven op de drie puntjes ⋮', 'Instellingen'] }],
    },
    {
      title: 'Zet verificatie in twee stappen aan',
      blocks: [
        { type: 'path', items: ['Account', 'Verificatie in twee stappen', 'Inschakelen'] },
        { type: 'p', text: 'WhatsApp vraagt u een pincode van 6 cijfers te kiezen. Vraagt WhatsApp om een langer wachtwoord in plaats van een pincode? Dat is nog beter. Kies iets dat u nergens anders gebruikt, en typ het twee keer.' },
        { type: 'p', text: 'Daarna vraagt WhatsApp uw e-mailadres. Vul het in: daarmee kunt u de pincode herstellen als u ze vergeet. WhatsApp stuurt een mail om het adres te bevestigen. Tik in die mail op de knop: dat is in orde, want u bent zelf bezig.' },
        { type: 'tip', text: 'Schrijf de pincode in uw wachtwoordboekje, op de bladzijde WhatsApp.' },
        { type: 'p', text: 'Gelukt als: er staat dat verificatie in twee stappen is ingeschakeld.' },
      ],
    },
    {
      title: 'Demp onbekende bellers',
      blocks: [
        { type: 'p', text: 'Oplichters bellen vaak via WhatsApp met een buitenlands nummer. Met deze instelling gaat zo’n oproep niet meer over.' },
        { type: 'p', text: 'Ga terug naar de instellingen van WhatsApp:' },
        { type: 'path', items: ['Privacy', 'Bellen', 'Onbekende bellers dempen: aan'] },
        { type: 'p', text: 'Let op: ook een nieuwe dokter, een loodgieter of een bezorger die u via WhatsApp belt zonder in uw contacten te staan, gaat niet over. U ziet de oproep wel in uw lijst en kunt terugbellen. Bewaar nummers die u vertrouwt in uw contacten.' },
        { type: 'tip', text: 'Vindt u ‘Bellen’ niet? Zoek in de instellingen van WhatsApp naar ‘bellers’ (het vergrootglas bovenaan).' },
      ],
    },
    {
      title: 'Wie mag u in een groep zetten?',
      blocks: [
        { type: 'path', items: ['Privacy', 'Groepen', 'Mijn contacten'] },
        { type: 'p', text: 'Dan kunnen vreemden u niet meer in een groep zetten, zoals de valse ‘beleggingsclubs’.' },
      ],
    },
    {
      title: 'Kijk welke toestellen meelezen',
      blocks: [
        { type: 'p', text: 'WhatsApp kan ook open staan op een computer of tablet. Wie daar zit, leest al uw berichten mee.' },
        { type: 'p', text: 'Ziet u een toestel dat u niet kent, of dat niet meer van u is? Tik erop en kies ‘Uitloggen’. Staat er niets? Dan is het goed.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen van WhatsApp', 'Gekoppelde apparaten'] }],
      android: [{ type: 'path', items: ['Open WhatsApp', 'Drie puntjes ⋮ rechtsboven', 'Gekoppelde apparaten'] }],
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
