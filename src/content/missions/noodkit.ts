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
  title: 'Maak een vaste plek voor uw reservesleutels',
  minutes: 10,
  why: [
    'In de volgende stappen maakt u sterke wachtwoorden, pincodes en reservecodes. Die moeten ergens veilig liggen, anders sluit u uzelf buiten.',
    'Daarom maakt u nu eerst één vaste plek thuis: een wachtwoordboekje en een envelop. Zo weet u later altijd waar alles ligt.',
  ],
  changes: [
    'U hebt thuis één envelop met uw reservesleutels. Die vult u gaandeweg aan.',
    'Eén persoon die u vertrouwt, weet waar die envelop ligt.',
  ],
  needs: ['Een klein boekje of schrift', 'Een envelop', 'Een pen'],
  steps: [
    {
      title: 'Wat zijn reservesleutels?',
      blocks: [
        { type: 'p', text: 'Reservesleutels zijn alles wat u nodig hebt als u een wachtwoord vergeet, of als uw gsm kwijt of stuk is. U krijgt ze in de volgende opdrachten:' },
        { type: 'list', items: ['uw wachtwoorden, als u ze op papier bewaart (in het boekje)', 'de reservecodes van uw e-mail (opdracht ‘Zet een tweede slot op uw e-mail’)', 'de pincode en PUK-code van uw simkaart (opdracht ‘Bescherm uw gsm-nummer’)', 'de herstelsleutel van uw computer, als u er een krijgt'] },
        { type: 'p', text: 'U hoeft ze nu nog niet te hebben. U maakt alleen de plek klaar.' },
      ],
    },
    {
      title: 'Maak uw wachtwoordboekje klaar',
      blocks: [
        { type: 'p', text: 'Neem een klein boekje. Zet bovenaan elke bladzijde één dienst, bijvoorbeeld: Gmail, Bank, WhatsApp, Facebook.' },
        { type: 'p', text: 'Onder elke dienst komt later: het e-mailadres of de gebruikersnaam, en het wachtwoord of de code.' },
        { type: 'tip', text: 'Schrijf ‘wachtwoorden’ niet op de kaft. Een gewoon adresboekje of schrift valt minder op.' },
        { type: 'p', text: 'Bewaart uw gsm uw wachtwoorden al? Dan mag het boekje dun blijven. Zet er dan minstens de code van uw gsm en het wachtwoord van uw e-mail in.' },
      ],
    },
    {
      title: 'Kies één vaste plek thuis',
      blocks: [
        { type: 'p', text: 'Steek het boekje in een envelop. Schrijf erop: Noodkit. Leg de envelop bij uw andere belangrijke papieren, en bij uw papieren noodkaart.' },
        { type: 'warn', text: 'Niet in uw portefeuille, uw handtas of uw auto. Daar kan het samen met uw gsm gestolen worden.' },
        { type: 'p', text: 'Gelukt als: het boekje in de envelop zit, en u weet waar de envelop ligt.' },
      ],
    },
    {
      title: 'Vertel het aan één persoon die u vertrouwt',
      blocks: [
        { type: 'p', text: 'Vertel één persoon die u vertrouwt waar de envelop ligt. Bijvoorbeeld de persoon op uw noodkaart.' },
        { type: 'p', text: 'U vertelt alleen wáár ze ligt, niet wat erin staat. Zo kan iemand u helpen als u ziek bent of iets vergeten bent.' },
      ],
    },
  ],
  doneTitle: 'Uw reservesleutels hebben een vaste plek',
  doneText: [
    'Krijgt u in een volgende opdracht een code of wachtwoord om te bewaren? Dan weet u waar het naartoe moet: in het boekje, in de envelop.',
    'Verandert u later een wachtwoord? Zet het nieuwe er meteen in, en streep het oude door.',
  ],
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

export const NOODKIT: Mission[] = [noodkaart, herstel, backup, nalatenschap, verzekering];
