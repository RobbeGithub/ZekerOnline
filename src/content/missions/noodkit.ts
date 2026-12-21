import type { Mission } from '../types';
import { noodkaart } from './basis';

/** Noodkit: emergency card, backups, recovery keys, digital legacy, insurance. */

export const backup: Mission = {
  id: 'back-up',
  room: 'noodkit',
  title: 'Maak een back-up van uw gsm',
  minutes: 10,
  why: [
    'Een gsm kan stuk gaan, kwijtraken of gestolen worden. Zonder back-up zijn uw foto’s, contacten en berichten dan weg.',
    'Met een back-up zet u alles terug op een nieuwe gsm.',
  ],
  changes: ['Uw gsm maakt elke nacht vanzelf een kopie, als hij oplaadt en op wifi zit.'],
  needs: ['Uw gsm', 'Wifi', 'Soms wat extra opslag in de cloud, voor een paar euro per maand'],
  steps: [
    {
      title: 'Zet de back-up aan',
      blocks: [],
      ios: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'iCloud', 'iCloud-reservekopie', 'Maak reservekopie van deze iPhone'] }],
      android: [{ type: 'path', items: ['Instellingen', 'zoek “back-up”', 'Back-up door Google One'] }],
    },
    {
      title: 'Zijn uw foto’s mee?',
      blocks: [{ type: 'p', text: 'Foto’s nemen veel plaats in. Kijk of ze apart een kopie krijgen.' }],
      ios: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'iCloud', 'Foto’s', 'Synchroniseer deze iPhone'] }],
      android: [{ type: 'path', items: ['Google Foto’s', 'uw foto', 'Back-up'] }],
    },
    {
      title: 'Is er genoeg plaats?',
      blocks: [
        { type: 'p', text: 'Bij Apple krijgt u gratis 5 GB, bij Google 15 GB. Is dat vol, dan stopt de back-up.' },
        { type: 'tip', text: 'Extra opslag kost een paar euro per maand. Of vraag iemand die u vertrouwt om uw foto’s op een computer of externe schijf te zetten.' },
      ],
    },
    {
      title: 'Een computer? Ook een back-up',
      blocks: [
        { type: 'p', text: 'Hebt u een computer met belangrijke bestanden? Zet ze ook op een externe schijf, en haal de schijf daarna los.' },
        { type: 'tip', text: 'Probeer eens één bestand terug te zetten. Dan weet u dat het werkt.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm heeft een back-up',
  doneText: ['Laat uw gsm ’s nachts opladen op wifi. Dan maakt hij vanzelf zijn kopie.'],
  checkedOn: null,
};

export const herstel: Mission = {
  id: 'herstel',
  room: 'noodkit',
  title: 'Bewaar uw reservesleutels',
  minutes: 10,
  why: [
    'Hoe beter uw sloten, hoe belangrijker uw reservesleutels. Zonder reservesleutel kunt u zelf buitengesloten raken.',
  ],
  changes: ['Uw reservesleutels liggen op één vaste plek thuis.', 'Iemand die u vertrouwt, kan u helpen om weer binnen te raken.'],
  needs: ['Uw wachtwoordboekje of reservecodes', 'Een envelop'],
  steps: [
    {
      title: 'Wat zijn uw reservesleutels?',
      blocks: [
        {
          type: 'list',
          items: [
            'De reservecodes van uw e-mail.',
            'Uw wachtwoordboekje, als u er een hebt.',
            'De PUK-code van uw simkaart.',
            'De herstelsleutel van uw computer, als u er een kreeg.',
          ],
        },
      ],
    },
    {
      title: 'Eén vaste plek thuis',
      blocks: [
        { type: 'p', text: 'Steek alles in een envelop, bij uw papieren noodkaart. Schrijf erop: Noodkit.' },
        { type: 'warn', text: 'Niet in uw portefeuille, handtas of auto.' },
        { type: 'tip', text: 'Vertel één persoon die u vertrouwt waar de envelop ligt.' },
      ],
    },
    {
      title: 'Een herstelcontact',
      blocks: [{ type: 'p', text: 'Iemand die u vertrouwt, kan u een code geven om weer in uw account te raken. Die persoon ziet niets van uw gegevens.' }],
      ios: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Inloggen en beveiliging', 'Accountherstel', 'Voeg herstelcontact toe'] }],
      android: [
        { type: 'path', items: ['Instellingen', 'Google', 'Je Google-account beheren', 'Beveiliging', 'Herstelgegevens'] },
        { type: 'p', text: 'Zet er een tweede e-mailadres en uw gsm-nummer bij.' },
      ],
    },
  ],
  doneTitle: 'Uw reservesleutels liggen klaar',
  doneText: ['Verandert u een wachtwoord of krijgt u nieuwe reservecodes? Steek ze meteen in de envelop.'],
  checkedOn: null,
};

export const nalatenschap: Mission = {
  id: 'nalatenschap',
  room: 'noodkit',
  title: 'Uw digitale nalatenschap',
  minutes: 10,
  why: [
    'Wat gebeurt er met uw foto’s, e-mail en accounts als u er niet meer bent? Zonder regeling raken uw nabestaanden er vaak niet bij.',
    'U kunt nu al iemand aanduiden. Die krijgt pas toegang na uw overlijden.',
  ],
  changes: ['Er verandert niets zolang u er bent. Uw contactpersoon krijgt niets te zien.'],
  needs: ['Uw gsm', 'De naam en het e-mailadres van iemand die u vertrouwt'],
  steps: [
    {
      title: 'Apple of Google',
      blocks: [],
      ios: [
        { type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Inloggen en beveiliging', 'Contact voor digitaal erfgoed'] },
        { type: 'p', text: 'Voeg een contact toe. Die persoon krijgt een sleutel die u kunt afdrukken of delen.' },
      ],
      android: [
        { type: 'link', label: 'Open de Inactief account-beheerder van Google', href: 'https://myaccount.google.com/inactive' },
        { type: 'p', text: 'Kies na hoeveel maanden zonder gebruik iemand verwittigd wordt, en wat die persoon mag zien.' },
      ],
    },
    {
      title: 'Facebook',
      blocks: [
        { type: 'p', text: 'Op Facebook kunt u een erfgoedcontact kiezen. Die kan uw profiel na uw overlijden beheren als herdenkingsprofiel.' },
        { type: 'path', items: ['Instellingen en privacy', 'Accountcentrum', 'Persoonlijke gegevens', 'Accounteigendom en -beheer', 'Herdenking'] },
        { type: 'tip', text: 'Geen Facebook? Sla deze stap over.' },
      ],
    },
    {
      title: 'Een briefje voor uw familie',
      blocks: [
        { type: 'p', text: 'Schrijf op welke accounts u hebt: e-mail, bank, sociale media, abonnementen. Zet erbij waar uw wachtwoordboekje ligt.' },
        { type: 'warn', text: 'Zet de wachtwoorden zelf niet op het briefje. Leg het briefje bij uw andere belangrijke papieren, zoals uw testament.' },
      ],
    },
  ],
  doneTitle: 'Uw digitale nalatenschap is geregeld',
  doneText: ['Vertel de persoon die u koos dat u dit gedaan hebt.'],
  checkedOn: null,
};

export const verzekering: Mission = {
  id: 'verzekering',
  room: 'noodkit',
  title: 'Dekt uw verzekering online fraude?',
  minutes: 5,
  why: [
    'Wie opgelicht wordt, krijgt zijn geld niet altijd terug. Hebt u zelf een betaling bevestigd, omdat iemand u bedroog? Dan betaalt de bank vaak niet terug.',
    'Sommige verzekeringen dekken online fraude of identiteitsdiefstal. Het is goed om te weten wat u hebt.',
  ],
  needs: ['Uw polis van de brandverzekering of familiale verzekering, of het nummer van uw verzekeraar'],
  steps: [
    {
      title: 'Vraag het aan uw verzekeraar',
      blocks: [
        { type: 'p', text: 'Bel uw makelaar of verzekeraar, of kijk in uw polis. Vraag:' },
        {
          type: 'list',
          items: [
            'Dekt mijn verzekering online fraude of oplichting?',
            'Dekt ze identiteitsdiefstal?',
            'Heb ik rechtsbijstand, als ik een oplichter wil aanklagen?',
          ],
        },
      ],
    },
    {
      title: 'Bewaar bewijs als het misgaat',
      blocks: [
        { type: 'list', items: ['Schermafbeeldingen van berichten en betalingen.', 'Het nummer van uw aangifte bij de politie (het pv-nummer).', 'Datum en uur van wat er gebeurde.'] },
        { type: 'tip', text: 'Dat hebt u nodig voor uw bank en voor uw verzekeraar.' },
      ],
    },
  ],
  doneTitle: 'U weet wat u verzekerd hebt',
  doneText: ['Een verzekering is fijn, maar voorkomen is beter. De sloten in uw huis doen het meeste werk.'],
  checkedOn: null,
};

export const NOODKIT: Mission[] = [noodkaart, backup, herstel, nalatenschap, verzekering];
