import type { Mission } from '../types';
import { fraudForm } from '../fraud-form';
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
    'Installeert u WhatsApp op een nieuwe gsm, dan vraagt WhatsApp uw eigen pincode. Af en toe vraagt WhatsApp ze ook zomaar, zodat u ze niet vergeet. Dat is normaal.',
    'Oproepen via WhatsApp van nummers die niet in uw contacten staan, gaan niet meer over. U ziet ze wel in uw lijst met oproepen.',
    'Vreemden kunnen u niet meer zomaar in een groep zetten.',
  ],
  needs: ['Uw gsm met WhatsApp', 'Uw e-mailadres', 'Uw wachtwoordboekje'],
  notUsed: 'Ik gebruik geen WhatsApp',
  steps: [
    {
      title: 'Open de instellingen van WhatsApp',
      blocks: [{ type: 'p', text: 'Alle stappen gebeuren in de instellingen van WhatsApp zelf, niet in de instellingen van uw gsm.' }],
      ios: [{ type: 'path', drawn: true, items: ['Open WhatsApp', 'Tik rechtsonder op ‘Jij’ (oudere versie: ‘Instellingen’)', 'Staat er rechtsboven een tandwiel? Tik erop'] }],
      android: [{ type: 'path', drawn: true, items: ['Open WhatsApp', 'Tik rechtsboven op de drie puntjes ⋮', 'Instellingen'] }],
    },
    {
      title: 'Zet verificatie in twee stappen aan',
      blocks: [
        { type: 'path', drawn: true, items: ['Instellingen van WhatsApp', 'Account', 'Verificatie in twee stappen', 'Inschakelen (iPhone: ‘Schakel in’)'] },
        { type: 'p', text: 'WhatsApp vraagt u een pincode van 6 cijfers te kiezen. Vraagt WhatsApp om een langer wachtwoord in plaats van een pincode? Dat is nog beter. Kies iets dat u nergens anders gebruikt, en typ het twee keer.' },
        { type: 'p', text: 'Daarna vraagt WhatsApp uw e-mailadres. Vul het in: daarmee kunt u de pincode herstellen als u ze vergeet. WhatsApp stuurt een mail om het adres te bevestigen. Tik in die mail op de knop: dat is in orde, want u bent zelf bezig.' },
        { type: 'tip', text: 'Schrijf de pincode in uw wachtwoordboekje, op de bladzijde WhatsApp.' },
        { type: 'ok', text: 'er staat dat verificatie in twee stappen is ingeschakeld.' },
      ],
    },
    {
      title: 'Zet onbekende bellers op stil',
      blocks: [
        { type: 'p', text: 'Oplichters bellen vaak via WhatsApp met een buitenlands nummer. Met deze instelling gaat zo’n oproep niet meer over.' },
        { type: 'p', text: 'Let op: belt een nieuwe dokter, een loodgieter of een koerier u via WhatsApp, en staat die niet in uw contacten? Dan gaat uw gsm ook niet over. U ziet de oproep wel in uw lijst. Kent u het nummer niet? Bel het dan niet. Verwacht u iemand? Bel dan het nummer dat u van hen kreeg. Bewaar nummers die u vertrouwt in uw contacten.' },
        { type: 'p', text: 'Ga terug naar de instellingen van WhatsApp. Vindt u de regel hieronder niet? Tik daar op het vergrootglas, en typ ‘bellers’.' },
      ],
      ios: [{ type: 'path', drawn: true, items: ['Instellingen van WhatsApp', 'Privacy', 'Gesprekken', 'Houd onbekende bellers stil: aan'] }],
      android: [{ type: 'path', drawn: true, items: ['Instellingen van WhatsApp', 'Privacy', 'Oproepen', 'Onbekende bellers stilhouden: aan'] }],
    },
    {
      title: 'Wie mag u in een groep zetten?',
      blocks: [
        { type: 'p', text: 'Oplichters zetten mensen soms zomaar in een groep, bijvoorbeeld een valse ‘beleggingsclub’. Met deze instelling kunnen alleen mensen uit uw contacten dat nog.' },
        { type: 'p', text: 'Ga terug naar de instellingen van WhatsApp.' },
        { type: 'path', drawn: true, items: ['Instellingen van WhatsApp', 'Privacy', 'Groepen', 'Mijn contacten'] },
        { type: 'p', text: 'U krijgt drie keuzes. Meestal staat het op ‘Iedereen’. Kies ‘Mijn contacten’.' },
        { type: 'ok', text: 'er in de lijst bij ‘Groepen’ staat: Mijn contacten.' },
        { type: 'p', text: 'Wat gebeurt er voortaan? Wil een vreemde u in een groep? Dan kan hij u alleen nog een uitnodiging sturen. Kent u de afzender niet? Ga er niet op in.' },
        { type: 'tip', text: 'Zit u al in een groep die u niet kent? Open die groep en tik bovenaan op de naam. Helemaal onderaan staat de knop om de groep te verlaten.' },
      ],
    },
    {
      title: 'Kijk welke toestellen meelezen',
      blocks: [
        { type: 'p', text: 'WhatsApp kan ook openstaan op een computer of tablet. Wie daar zit, leest al uw berichten mee.' },
      ],
      ios: [{ type: 'path', drawn: true, items: ['Open WhatsApp', 'Tik rechtsonder op ‘Jij’ (oudere versie: ‘Instellingen’)', 'Gekoppelde apparaten'] }, { type: 'p', text: 'U ziet nu een lijst met toestellen. Kent u er een niet, of is het niet meer van u? Tik erop, en kies ‘Meld af’.' }, { type: 'ok', text: 'u elk toestel in de lijst kent, of als er geen lijst is.' }],
      android: [{ type: 'path', drawn: true, items: ['Open WhatsApp', 'Tik rechtsboven op de drie puntjes ⋮', 'Gekoppelde apparaten'] }, { type: 'p', text: 'U ziet nu een lijst met toestellen. Kent u er een niet, of is het niet meer van u? Tik erop, en kies ‘Uitloggen’.' }, { type: 'ok', text: 'u elk toestel in de lijst kent, of als er geen lijst is.' }],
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
  minutes: 15,
  why: [
    'Veel oplichting begint met een sms of een telefoontje: een pakje dat niet geleverd kon worden, een boete, een premie, of ‘de bank’.',
    'Uw gsm kan veel verdachte berichten en oproepen zelf al apart zetten. En verkopers mogen u niet meer bellen als u dat vraagt.',
  ],
  changes: [
    'Sms’en van mensen die niet in uw contacten staan, komen in een aparte lijst. Ze zijn niet weg: u bekijkt ze wanneer u wilt.',
    'Verdachte oproepen krijgen een waarschuwing op het scherm.',
  ],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Filter sms’en van onbekenden',
      blocks: [],
      ios: [
        { type: 'path', items: ['Open de app Berichten', 'Tik rechtsboven op ‘Filters’ (drie streepjes)', 'Beheer filteren', 'Schuif naar ‘Onbekende afzenders’', 'Screen onbekende afzenders: aan'] },
        { type: 'p', text: 'Berichten van nummers die u niet kent, komen voortaan in de lijst ‘Onbekende afzenders’. Een code van uw bank of een bericht van de apotheek vindt u daar ook. Tik op ‘Filters’ om die lijst te openen.' },
        { type: 'tip', text: 'Ziet u geen ‘Filters’? Dan hebt u een oudere iOS. Ga dan naar Instellingen › Berichten › Filter onbekende afzenders.' },
        { type: 'ok', text: 'u bovenaan in Berichten een lijst ‘Onbekende afzenders’ kunt kiezen.' },
      ],
      android: [
        { type: 'p', text: 'Doe dit in de app waarmee u uw sms’en leest. Meestal heet die ‘Berichten’.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open die app. Tik rechtsboven op uw foto of letter, of op de drie puntjes ⋮.',
            'Tik op ‘Instellingen’ of ‘Instellingen voor Berichten’.',
            'Zoek een regel met het woord ‘spam’. Ziet u die niet? Kijk dan onder ‘Bescherming en veiligheid’.',
            'Zet de spambescherming aan.',
          ],
        },
        { type: 'ok', text: 'de spambescherming aanstaat.' },
      ],
    },
    {
      title: 'Waarschuwing bij verdachte oproepen',
      blocks: [],
      ios: [
        { type: 'p', text: 'Een iPhone kan oproepen van onbekende nummers stil laten binnenkomen. Ze komen in uw lijst met recente oproepen, en de beller kan een bericht inspreken.' },
        { type: 'path', drawn: { look: true }, items: ['Instellingen', 'Apps', 'Telefoon', 'Screen onbekende bellers (oudere iOS: ‘Houd onbekende bellers stil’)'] },
        { type: 'p', text: 'Kies ‘Houd stil’. Op een oudere iPhone zet u de schakelaar aan.' },
        { type: 'warn', text: 'Let op: dan gaat ook een oproep van de dokter, het ziekenhuis of een hersteller niet over, als dat nummer niet in uw contacten staat. Verwacht u zulke oproepen? Laat het dan uit, of zet die nummers in uw contacten.' },
      ],
      android: [
        { type: 'path', items: ['Open de app Telefoon', '⋮ rechtsboven', 'Instellingen', 'Beller-ID en spam (soms: ‘Beller-ID en spambescherming’)', 'Aan'] },
        { type: 'p', text: 'Een verdachte oproep krijgt dan een rood scherm met ‘Vermoedelijke spam’. U kunt kiezen om die oproepen helemaal te weren: zet dan ook ‘Spamoproepen filteren’ aan.' },
        { type: 'ok', text: 'de schakelaar bij Beller-ID en spam aanstaat.' },
      ],
    },
    {
      title: 'Schrijf u in op de Bel-me-niet-meer-lijst',
      blocks: [
        { type: 'p', text: 'Dan mogen Belgische bedrijven u niet meer bellen om iets te verkopen. Het is gratis. U vult uw telefoonnummers in, en na een maand geldt het.' },
        { type: 'link', label: 'Open bel-me-niet-meer.be', href: 'https://www.bel-me-niet-meer.be' },
        { type: 'p', text: 'U krijgt daarna een mail of sms om te bevestigen. Die komt van bel-me-niet-meer.be: u vroeg er zelf om, dus u mag ze openen.' },
        { type: 'tip', text: 'Oplichters houden zich niet aan die lijst. Belt iemand u daarna toch om iets te verkopen? Dan is hij extra verdacht.' },
        { type: 'ok', text: 'u een bevestiging kreeg van bel-me-niet-meer.be.' },
      ],
    },
    {
      title: 'Stuur verdachte berichten door',
      blocks: [
        { type: 'p', text: 'Weet u niet of een sms echt is? Kijk eerst het echte adres van de afzender na.' },
        { type: 'link', label: 'Kijk het na in ‘Is dit oplichting?’', href: '#/oplichting' },
        { type: 'p', text: 'Is de sms vals? Maak een schermafbeelding van het bericht en mail die naar verdacht@safeonweb.be. Safeonweb laat de valse links blokkeren. Zo beschermt u anderen. Verwijder het bericht daarna.' },
        { type: 'link', label: 'Mail naar verdacht@safeonweb.be', href: 'mailto:verdacht@safeonweb.be' },
        { type: 'tip', text: 'U krijgt geen persoonlijk antwoord. Dat is normaal: Safeonweb krijgt elke dag duizenden berichten.' },
      ],
      ios: [{ type: 'p', text: 'Schermafbeelding: druk tegelijk kort op de zijknop en de knop ‘volume omhoog’.' }],
      android: [{ type: 'p', text: 'Schermafbeelding: druk tegelijk kort op de aan-uitknop en de knop ‘volume omlaag’.' }],
    },
    {
      title: 'Meld het nummer van een valse beller',
      blocks: [
        ...fraudForm('Belde een oplichter u op? Meld zijn telefoonnummer op fraud.safeonweb.be, een formulier van Safeonweb. Het nummer staat in de lijst met oproepen op uw gsm.'),
        { type: 'tip', text: 'Niemand gebeld? Ga verder. U vindt het formulier later terug bij ‘Is dit oplichting?’.' },
      ],
    },
    {
      title: 'Al op een link getikt?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Alleen een link geopend en niets ingevuld? Sluit de pagina. Meestal is er dan niets aan de hand.' },
        { type: 'p', text: 'Toch iets ingevuld, zoals uw kaartgegevens, een code of een wachtwoord? Of een app geïnstalleerd? Bel dan meteen Fraudstop: 078 170 170, en verander het wachtwoord dat u invulde.' },
        { type: 'link', label: 'Er ging iets mis: wat nu?', href: '#/hulp' },
      ],
    },
  ],
  doneTitle: 'Oplichters bereiken u nu minder makkelijk',
  doneText: [
    'Een sms met een link over een pakje, een boete of een premie? Tik er niet op. Kijk zelf in de app of op de website van de afzender.',
    'Vraagt een beller geld, een code of een app, of heeft hij haast? Hang op. Zoek zelf het nummer op van wie hij zegt te zijn, en bel dat.',
  ],
  checkedOn: null,
};

export const BRIEVENBUS: Mission[] = [oplichting, whatsapp, smsOproepen];
