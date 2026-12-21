import type { Mission } from './types';

/**
 * Missions, in Dutch, addressing the person as "u".
 *
 * House rules for every mission:
 * 1. Explain WHY before anything else (`why`).
 * 2. Explain WHAT CHANGES before the person changes anything (`changes`).
 * 3. Explain how daily life works AFTERWARDS (`doneText`).
 * 4. One idea per step. Settings paths as `path` blocks.
 * 5. Never ask for a password, code or bank detail.
 *
 * All guides below still need testing on real phones: `checkedOn: null`.
 */

const noodkaart: Mission = {
  id: 'noodkaart',
  room: 'noodkit',
  title: 'Maak uw noodkaart',
  minutes: 5,
  why: [
    'Als er iets misgaat, telt elke minuut. Dan wilt u niet zoeken naar het juiste nummer.',
    'Met een noodkaart hebt u alle belangrijke nummers op een plek: in deze app en op papier.',
  ],
  needs: ['Uw bankkaart, voor het nummer op de achterkant', 'Het nummer van iemand die u vertrouwt'],
  steps: [
    {
      title: 'Deze nummers staan er al op',
      blocks: [
        { type: 'p', text: 'Deze nummers zijn voor iedereen in België hetzelfde. Ze staan al op uw noodkaart.' },
        { type: 'numbers' },
      ],
    },
    {
      title: 'Vul uw eigen gegevens in',
      blocks: [
        { type: 'p', text: 'Deze gegevens blijven op uw gsm. ZekerOnline stuurt ze nergens naartoe.' },
        { type: 'card-form' },
        { type: 'tip', text: 'U hoeft niet alles in te vullen. U kunt het later altijd aanpassen.' },
      ],
    },
    {
      title: 'Bewaar uw kaart op papier',
      blocks: [
        { type: 'p', text: 'Een kaart op papier werkt ook als uw gsm kwijt of stuk is.' },
        { type: 'link', label: 'Bekijk en druk uw noodkaart af', href: '#/noodkaart' },
        { type: 'tip', text: 'Geen printer? Schrijf de nummers over op een kaartje, of vraag het in de bibliotheek of een digibank.' },
      ],
    },
    {
      title: 'Bewaar Fraudstop in uw contacten',
      blocks: [
        { type: 'p', text: 'Zet 078 170 170 als contact in uw gsm, met als naam: Fraudstop (bank, fraude).' },
        { type: 'warn', text: 'Fraudstop en uw bank bellen u nooit zelf op om geld te verplaatsen. Oplichters kunnen een echt nummer op uw scherm laten verschijnen. Bel daarom altijd zelf.' },
      ],
      ios: [{ type: 'path', items: ['Telefoon', 'Contacten', '+'] }],
      android: [{ type: 'path', items: ['Contacten', '+'] }],
    },
  ],
  doneTitle: 'Uw noodkaart is klaar',
  doneText: [
    'Gaat er ooit iets mis? Tik dan onderaan op “Er ging iets mis”, of neem uw kaart erbij.',
  ],
  checkedOn: null,
};

const oplichting: Mission = {
  id: 'oplichting',
  room: 'brievenbus',
  title: 'Leer de drie regels tegen oplichting',
  minutes: 10,
  why: [
    'De meeste mensen worden niet gehackt, maar overtuigd. Oplichters doen zich voor als uw bank, de politie, bpost of zelfs uw kind.',
    'Drie eenvoudige regels houden het meeste bedrog tegen.',
  ],
  needs: ['Ongeveer 10 minuten', 'Eventueel iemand van uw familie, voor het codewoord'],
  steps: [
    {
      title: 'Regel 1: haast is een alarmsignaal',
      blocks: [
        { type: 'p', text: 'Oplichters zetten u onder druk: “vandaag nog”, “uw rekening wordt geblokkeerd”, “mama, ik heb nu geld nodig”.' },
        { type: 'p', text: 'Een echte bank of dienst geeft u altijd de tijd om in te haken en zelf terug te bellen.' },
      ],
    },
    {
      title: 'Regel 2: nooit een code, nooit geld, nooit een app',
      blocks: [
        { type: 'p', text: 'Geef nooit een code door. Schrijf nooit geld over naar een “veilige rekening”. Installeer nooit een app omdat iemand dat vraagt.' },
        { type: 'p', text: 'Ook niet als die persoon zegt dat hij van de bank, de politie of Microsoft is.' },
        { type: 'warn', text: 'Bevestig nooit iets in itsme of uw bankapp dat u niet zelf bent begonnen.' },
      ],
    },
    {
      title: 'Regel 3: stop, haak in, bel zelf terug',
      blocks: [
        { type: 'p', text: 'Twijfelt u? Stop het gesprek. Bel daarna zelf naar een nummer dat u zelf opzoekt: op uw bankkaart, op de website of in uw contacten.' },
        { type: 'tip', text: 'Bel niet terug naar het nummer dat u belde, of dat in het bericht staat.' },
      ],
    },
    {
      title: 'Oefen: is dit oplichting?',
      blocks: [
        { type: 'p', text: 'Lees elk bericht. Tik op wat u denkt.' },
        {
          type: 'example',
          from: 'Onbekend nummer',
          message: 'Hallo mama, mijn gsm is kapot, dit is mijn nieuw nummer. Kun je vandaag een rekening voor mij betalen? Ik betaal je morgen terug.',
          answer: 'scam',
          explain: 'Een nieuw nummer, haast en een vraag om geld: drie alarmsignalen. Bel uw kind op het oude nummer.',
        },
        {
          type: 'example',
          from: 'bpost',
          message: 'Uw pakket kon niet geleverd worden. Betaal €1,99 via deze link om een nieuwe levering te plannen.',
          answer: 'scam',
          explain: 'Een onverwachte vraag om te betalen via een link. Verwacht u een pakket? Open dan zelf de officiële app of website.',
        },
        {
          type: 'example',
          from: 'Uw tandarts',
          message: 'Herinnering: uw afspraak is morgen om 10 uur. Tot dan!',
          answer: 'real',
          explain: 'Er wordt niets gevraagd: geen geld, geen code, geen link. Zulke berichten zijn meestal echt.',
        },
      ],
    },
    {
      title: 'Spreek een familiecodewoord af',
      blocks: [
        { type: 'p', text: 'Oplichters kunnen tegenwoordig een stem namaken. Spreek daarom met uw familie een geheim woord af.' },
        { type: 'p', text: 'Belt of schrijft iemand “van de familie” voor geld? Vraag dan naar het codewoord.' },
        { type: 'tip', text: 'Spreek het woord af in persoon of aan de telefoon, nooit via een bericht. Kies iets wat niemand online kan vinden.' },
      ],
    },
  ],
  doneTitle: 'U kent de drie regels',
  doneText: [
    'Twijfelt u ooit over een bericht of telefoon? Tik onderaan op “Is dit oplichting?”.',
  ],
  checkedOn: null,
};

const updates: Mission = {
  id: 'updates',
  room: 'ramen',
  title: 'Houd uw gsm up-to-date',
  minutes: 10,
  why: [
    'Updates dichten gaten die criminelen gebruiken om in uw gsm te komen.',
    'Een gsm zonder updates is als een huis met een kapot slot.',
  ],
  changes: [
    'Uw gsm installeert updates voortaan zelf, meestal ’s nachts aan de lader.',
    'Af en toe start hij daarvoor opnieuw op. Dat is normaal.',
  ],
  needs: ['Uw gsm', 'Een lader en wifi', 'Ongeveer 10 minuten; een update zelf kan langer duren'],
  steps: [
    {
      title: 'Zoek naar updates',
      blocks: [{ type: 'tip', text: 'Uw gsm kan tijdens een update een paar minuten zwart zijn. Dat is normaal.' }],
      ios: [
        { type: 'path', items: ['Instellingen', 'Algemeen', 'Software-update'] },
        { type: 'p', text: 'Staat er “Werk nu bij” of “Download en installeer”? Tik erop en volg de stappen. Laat uw gsm aan de lader.' },
      ],
      android: [
        { type: 'p', text: 'Open Instellingen. Tik bovenaan op het vergrootglas en typ: update.' },
        { type: 'path', items: ['Instellingen', 'zoek “update”', 'Software-update'] },
        { type: 'p', text: 'De naam verschilt per merk: “Software-update”, “Systeemupdate” of “Systeem”. Tik daarna op “Controleren” of “Downloaden en installeren”.' },
      ],
    },
    {
      title: 'Zet automatische updates aan',
      blocks: [],
      ios: [
        { type: 'path', items: ['Instellingen', 'Algemeen', 'Software-update', 'Automatische updates'] },
        { type: 'p', text: 'Zet alle schakelaars aan. Aan is groen.' },
      ],
      android: [
        { type: 'p', text: 'Zoek in hetzelfde scherm naar “Automatisch downloaden”, soms achter het tandwiel rechtsboven. Zet het aan, als uw gsm dat aanbiedt.' },
      ],
    },
    {
      title: 'Laat ook uw apps zelf bijwerken',
      blocks: [],
      ios: [
        { type: 'path', items: ['Instellingen', 'App Store'] },
        { type: 'p', text: 'Zet “App-updates” aan.' },
      ],
      android: [
        { type: 'path', items: ['Play Store', 'uw foto rechtsboven', 'Instellingen', 'Netwerkvoorkeuren', 'Apps automatisch updaten'] },
        { type: 'p', text: 'Kies “Via elk netwerk” of “Alleen via wifi”.' },
      ],
    },
    {
      title: 'Krijgt uw gsm nog updates?',
      blocks: [
        { type: 'p', text: 'Zegt uw gsm “uw software is up-to-date”, maar is hij ouder dan vier of vijf jaar? Dan krijgt hij misschien geen updates meer.' },
        { type: 'p', text: 'Twijfelt u? Vraag het gratis in een digibank (bel 1700) of in de winkel waar u hem kocht.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm houdt zichzelf voortaan bij',
  doneText: [
    'Krijgt u een melding over een update in Instellingen? Die mag u gerust installeren.',
    'Let op: echte updates komen nooit via een sms, een e-mail of een pop-up op een website.',
  ],
  checkedOn: null,
};

const schermslot: Mission = {
  id: 'schermslot',
  room: 'ramen',
  title: 'Zet een slot op uw gsm',
  minutes: 5,
  why: [
    'Op uw gsm staan uw berichten, foto’s, bankapp en e-mail. Zonder slot kan iedereen die uw gsm vindt of steelt daar zomaar bij.',
    'Een code, vingerafdruk of uw gezicht houdt hen buiten.',
  ],
  changes: ['U opent uw gsm voortaan met een code, uw vingerafdruk of uw gezicht.'],
  needs: ['Uw gsm', 'Een code van 6 cijfers die u kunt onthouden'],
  steps: [
    {
      title: 'Kies een goede code',
      blocks: [
        { type: 'p', text: 'Kies 6 cijfers die niemand kan raden.' },
        { type: 'warn', text: 'Niet: 123456, 000000, uw geboortejaar of uw huisnummer.' },
        { type: 'tip', text: 'Schrijf de code niet op een briefje bij uw gsm. Bewaar ze eventueel thuis, op een veilige plek.' },
      ],
    },
    {
      title: 'Zet het slot aan',
      blocks: [{ type: 'tip', text: 'Hebt u al een slot met een code? Dan is deze stap klaar.' }],
      ios: [
        { type: 'path', items: ['Instellingen', 'Face ID en toegangscode'] },
        { type: 'p', text: 'Op oudere iPhones heet dit “Touch ID en toegangscode”. Tik op “Zet toegangscode aan” en typ uw code twee keer.' },
      ],
      android: [
        { type: 'path', items: ['Instellingen', 'zoek “schermvergrendeling”'] },
        { type: 'p', text: 'Kies “Pincode” en typ uw code twee keer.' },
      ],
    },
    {
      title: 'Vingerafdruk of gezicht (mag)',
      blocks: [
        { type: 'p', text: 'Wilt u niet telkens uw code typen? Voeg uw vingerafdruk of gezicht toe. Uw code blijft de reservesleutel.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen', 'Face ID en toegangscode', 'Stel Face ID in'] }],
      android: [{ type: 'path', items: ['Instellingen', 'zoek “vingerafdruk”'] }],
    },
    {
      title: 'Laat uw gsm snel op slot gaan',
      blocks: [{ type: 'p', text: 'Kies 1 of 2 minuten. Dan gaat uw gsm vanzelf op slot als u hem even laat liggen.' }],
      ios: [{ type: 'path', items: ['Instellingen', 'Scherm en helderheid', 'Automatisch slot'] }],
      android: [{ type: 'path', items: ['Instellingen', 'zoek “time-out”'] }],
    },
  ],
  doneTitle: 'Uw gsm heeft nu een slot',
  doneText: [
    'Vergeet u uw code? Probeer niet te gokken: na te veel pogingen gaat uw gsm langer op slot. Vraag hulp in een digibank (bel 1700) of in de winkel.',
  ],
  checkedOn: null,
};

export const MISSIONS: Mission[] = [noodkaart, oplichting, updates, schermslot];

export const MISSIONS_BY_ID: Record<string, Mission> = Object.fromEntries(MISSIONS.map((m) => [m.id, m]));

/**
 * The fixed order of the first run. Version 0.1 starts with missions that cannot lock anyone out.
 * The email "second lock" mission comes later, with backup codes inside that same mission.
 */
export const FIRST_RUN: string[] = ['noodkaart', 'oplichting', 'updates', 'schermslot'];
