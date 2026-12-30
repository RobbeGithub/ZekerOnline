import type { Mission } from '../types';
import { noodkaart } from './basis';

/** Noodkit: emergency card, backups, recovery keys, digital legacy, insurance. */

export const backup: Mission = {
  id: 'back-up',
  room: 'noodkit',
  title: 'Maak een back-up van uw gsm',
  minutes: 15,
  why: [
    'Een gsm kan stukgaan, kwijtraken of gestolen worden. Zonder back-up zijn uw foto’s, contacten en berichten dan weg.',
    'Met een back-up zet u alles terug op een nieuwe gsm.',
  ],
  changes: ['Uw gsm maakt vanzelf een kopie, meestal ’s nachts als hij oplaadt en op wifi zit.', 'Uw WhatsApp-gesprekken krijgen een eigen kopie.'],
  needs: ['Uw gsm', 'Wifi', 'Soms wat extra opslag in de cloud, voor een paar euro per maand'],
  steps: [
    {
      title: 'Zet de back-up aan',
      blocks: [],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'iCloud', 'Back-up in iCloud', 'Maak een back-up van deze iPhone: aan'] },
        { type: 'p', text: 'Tik daarna op ‘Maak nu back-up’. De eerste keer kan dat een uur duren. Laat uw gsm aan de lader en op wifi.' },
        { type: 'ok', text: 'er bij ‘Laatste geslaagde back-up’ de dag van vandaag staat.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Google (soms: ‘Google services’)', 'Back-up beheren (soms: ‘Back-up’)'] },
        { type: 'p', text: 'Staat de back-up uit? Zet hem hier aan. De schakelaar heet meestal ‘Back-up met Google One’ of ‘Back-up door Google One’.' },
        { type: 'p', text: 'Tik daarna op ‘Nu back-up maken’. Laat uw gsm aan de lader en op wifi.' },
        { type: 'tip', text: 'Vindt u het niet? Tik eerst op ‘Alle services’, of typ ‘back-up’ in het zoekvak van Instellingen. Soms staat het ook onder ‘Accounts en back-up’.' },
        { type: 'ok', text: 'er bij de back-up een datum van vandaag staat.' },
      ],
    },
    {
      title: 'Zitten uw foto’s in de back-up?',
      blocks: [{ type: 'p', text: 'Foto’s krijgen een aparte kopie. Kijk of dat aanstaat.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'iCloud', 'Foto’s', 'Synchroniseer deze iPhone: aan'] },
        { type: 'ok', text: 'de schakelaar aanstaat.' },
      ],
      android: [
        { type: 'p', text: 'Op uw gsm heet deze app gewoon ‘Foto’s’. Vaak staat er nog een andere foto-app op, soms met dezelfde naam. U hebt die van Google nodig: het molentje in vier kleuren (rood, geel, groen en blauw).' },
        { type: 'path', drawn: true, items: ['Open Google Foto’s (het molentje in vier kleuren)', 'Tik rechtsboven op uw foto of letter', 'Instellingen voor Foto’s', 'Back-up', 'Back-up: aan'] },
        { type: 'p', text: 'Ga daarna terug, en tik nog eens op uw foto of letter. Daar ziet u hoe ver de back-up is. De eerste keer kan dat een nacht duren, op wifi.' },
        { type: 'ok', text: 'er ‘Back-up voltooid’ staat.' },
      ],
    },
    {
      title: 'Uw WhatsApp-gesprekken',
      skips: [{}],
      blocks: [
        { type: 'p', text: 'WhatsApp maakt een aparte kopie van uw gesprekken. Die zit niet altijd in de gewone back-up.' },
        { type: 'path', items: ['Open WhatsApp', 'Instellingen (iPhone: ‘Jij’ rechtsonder, en dan soms het tandwiel rechtsboven; Android: ⋮ rechtsboven)', 'Chats', 'Chatback-up (iPhone: ‘Reservekopie chats’ of ‘Back-up chats’)', 'Automatische back-up: dagelijks of wekelijks'] },
        { type: 'p', text: 'Tik daarna op de knop om nu een back-up of reservekopie te maken.' },
        { type: 'tip', text: 'Gebruikt u geen WhatsApp? Sla deze stap dan over.' },
        { type: 'ok', text: 'er bij ‘Laatste back-up’ een datum van vandaag staat.' },
      ],
    },
    {
      title: 'Is er genoeg plaats?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Bij Apple krijgt u gratis 5 GB opslag, bij Google 15 GB. Is die vol, dan stopt de back-up, en toont uw gsm een melding.' },
        { type: 'p', text: 'Kijk morgen nog eens op de pagina uit stap 1, waar u de back-up aanzette. Daar staat wanneer uw gsm de laatste back-up maakte. Was dat pas? Dan is er genoeg plaats. Is het al dagen geleden, of staat er niets? Dan is uw opslag misschien vol.' },
        { type: 'tip', text: 'Extra opslag kost een paar euro per maand (iCloud+ of Google One). Of vraag iemand die u vertrouwt om uw foto’s op een computer of externe schijf te zetten, en ze daarna van uw gsm te halen.' },
        { type: 'warn', text: 'Een mail of sms ‘Uw opslag is vol, betaal hier om uw foto’s niet te verliezen’? Dat is oplichting. Kijk alleen in de instellingen van uw gsm.' },
      ],
    },
    {
      title: 'Een computer? Ook een back-up',
      skips: [{}],
      blocks: [
        { type: 'p', text: 'Hebt u geen computer, of staat er niets op dat u wilt bewaren? Sla deze stap dan over.' },
        { type: 'p', text: 'Staan er op uw computer foto’s, brieven of andere bestanden die u niet kwijt wilt? Zet er een kopie van op een externe schijf. Dat is een klein doosje dat u met een kabeltje aansluit. U koopt het in een winkel met computers.' },
        { type: 'p', text: 'Op een Windows-computer:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Sluit de schijf aan. Open de Verkenner: het gele mapje onderaan op uw scherm.',
            'Links staan ‘Documenten’ en ‘Afbeeldingen’. Klik met de rechtermuisknop op ‘Afbeeldingen’, en kies ‘Kopiëren’.',
            'Klik links op de externe schijf. Klik dan in het grote vak rechts met de rechtermuisknop op een lege plek, en kies ‘Plakken’.',
            'Wacht tot alles gekopieerd is. Dat kan lang duren als u veel foto’s hebt. Doe daarna hetzelfde met ‘Documenten’.',
            'Open op de schijf eens één foto. Zo weet u dat de kopie werkt.',
            'Klik links met de rechtermuisknop op de schijf, kies ‘Uitwerpen’, en haal de kabel los.',
          ],
        },
        { type: 'p', text: 'Op een Mac:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Sluit de schijf aan. Open de Finder: het blauwe gezichtje onderaan op uw scherm.',
            'Zoek de mappen ‘Documenten’ en ‘Afbeeldingen’. Sleep ze één voor één naar de schijf, links in het venster. Uw Mac maakt dan een kopie: de mappen zelf blijven staan.',
            'Wacht tot alles gekopieerd is. Open dan op de schijf eens één foto. Zo weet u dat de kopie werkt.',
            'Klik op het tekentje ⏏ naast de naam van de schijf. Daarmee wist u niets: u koppelt de schijf alleen veilig los. Haal daarna de kabel los.',
          ],
        },
        { type: 'warn', text: 'Laat de schijf niet altijd aan uw computer hangen. Raakt uw computer ooit besmet, dan kan ook de kopie beschadigd worden. Leg de schijf op een veilige plek, en maak om de paar maanden een nieuwe kopie.' },
        { type: 'ok', text: 'u uw foto’s en documenten ook op de schijf ziet staan.' },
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
    'In de volgende opdrachten maakt u sterke wachtwoorden, pincodes en reservecodes. Die moeten ergens veilig liggen, anders sluit u uzelf buiten.',
    'Daarom kiest u nu eerst één vaste plek thuis, voor een envelop met uw wachtwoordboekje erin. Zo weet u later altijd waar alles ligt.',
  ],
  changes: [
    'U hebt thuis één envelop met uw reservesleutels. Die vult u gaandeweg aan.',
    'Eén persoon die u vertrouwt, weet waar die envelop ligt.',
  ],
  needs: ['Een klein boekje of schrift', 'Een envelop', 'Een pen', 'Het plastic kaartje waar uw simkaart in zat, als u het nog hebt'],
  steps: [
    {
      title: 'Wat zijn reservesleutels?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Reservesleutels zijn alles wat u nodig hebt als u een wachtwoord vergeet, of als uw gsm kwijt of stuk is. U krijgt ze in de volgende opdrachten:' },
        { type: 'list', items: ['uw wachtwoorden, als u ze op papier bewaart (in het boekje)', 'de reservecodes van uw e-mail, op een blad in de envelop (opdracht ‘Zet een tweede slot op uw e-mail’)', 'de pincode en de PUK-code van uw simkaart (die staan op het plastic kaartje dat u bij uw simkaart kreeg)'] },
        { type: 'p', text: 'U hoeft ze nu nog niet te hebben. U maakt alleen de plek klaar.' },
      ],
    },
    {
      title: 'Maak uw wachtwoordboekje klaar',
      blocks: [
        { type: 'p', text: 'Neem een klein boekje. Zet bovenaan elke bladzijde de naam van één app of website, bijvoorbeeld Gmail, WhatsApp of Facebook. Maak ook een bladzijde ‘Gsm’.' },
        { type: 'p', text: 'Onder elke naam komt later: het e-mailadres of de gebruikersnaam, en het wachtwoord of de code.' },
        { type: 'warn', text: 'Schrijf de codes van uw bankkaart, uw bankapp en itsme nergens op, ook niet in dit boekje. Vergeet u er een? Dan kunt u een nieuwe instellen of aanvragen.' },
        { type: 'tip', text: 'Schrijf ‘wachtwoorden’ niet op de kaft. Een gewoon adresboekje of schrift valt minder op.' },
        { type: 'p', text: 'Bewaart uw gsm uw wachtwoorden al? Dan mag het boekje dun blijven. Later zet u er minstens de code van uw gsm en het wachtwoord van uw e-mail in.' },
      ],
    },
    {
      title: 'Kies één vaste plek thuis',
      blocks: [
        { type: 'p', text: 'Steek het boekje in een envelop. Schrijf erop: Noodkit. Leg de envelop bij uw andere belangrijke papieren, en bij uw papieren noodkaart.' },
        { type: 'p', text: 'Hebt u het plastic kaartje van uw simkaart nog? Steek het ook in de envelop. U hebt het nodig als uw gsm na een herstart de pincode van uw simkaart vraagt.' },
        { type: 'warn', text: 'Niet in uw portefeuille, uw handtas of uw auto: daar kan het samen met uw gsm gestolen worden. En niet naast uw computer.' },
        { type: 'ok', text: 'het boekje in de envelop zit, en u weet waar de envelop ligt.' },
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
    'Krijgt u in een volgende opdracht een code of wachtwoord om te bewaren? Dan weet u waar het naartoe moet: wachtwoorden en pincodes in het boekje, reservecodes op een blad in de envelop.',
    'Verandert u later een wachtwoord? Zet het nieuwe er meteen in, en streep het oude door.',
  ],
  checkedOn: null,
};

export const nalatenschap: Mission = {
  id: 'nalatenschap',
  room: 'noodkit',
  title: 'Uw digitale nalatenschap',
  minutes: 15,
  why: [
    'Wat gebeurt er met uw foto’s, e-mail en accounts als u er niet meer bent? Zonder regeling raken uw nabestaanden er vaak niet bij, ook niet bij de foto’s.',
    'U kunt nu al iemand aanduiden. Die krijgt pas toegang na uw overlijden.',
  ],
  changes: ['Er verandert niets zolang u er bent. Uw contactpersoon krijgt nu niets te zien.'],
  needs: ['Uw gsm', 'De naam en het e-mailadres van iemand die u vertrouwt', 'Uw wachtwoordboekje'],
  steps: [
    {
      title: 'Apple of Google',
      blocks: [],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging', 'Erfeniscontact', 'Voeg erfeniscontact toe'] },
        { type: 'p', text: 'Kies iemand uit uw contacten. Uw iPhone maakt een ‘toegangssleutel’: een lange code. Die stuurt u naar die persoon via Berichten, of u drukt ze af.' },
        { type: 'p', text: 'Drukt u ze af? Leg het blad bij uw belangrijke papieren, of geef het aan die persoon.' },
        { type: 'ok', text: 'de naam van die persoon bij ‘Erfeniscontact’ staat.' },
      ],
      android: [
        { type: 'link', label: 'Open Beheer inactief account bij Google', href: 'https://myaccount.google.com/inactive' },
        { type: 'p', text: 'Kies na hoeveel maanden zonder gebruik Google iemand moet verwittigen, bijvoorbeeld 6 maanden. Voeg die persoon toe met zijn of haar e-mailadres, en kies wat die mag downloaden, zoals uw foto’s.' },
        { type: 'p', text: 'Google vraagt eerst uw wachtwoord. Dat is in orde: u hebt de pagina zelf geopend.' },
        { type: 'ok', text: 'Google toont ‘Uw plan is actief’ of ‘Aan’.' },
      ],
    },
    {
      title: 'Facebook',
      skips: [{}],
      blocks: [
        { type: 'p', text: 'Op Facebook kunt u een contactpersoon voor nalatenschap kiezen. Die kan uw profiel na uw overlijden beheren als herdenkingsprofiel. Of u kiest dat uw account dan verwijderd wordt.' },
        { type: 'path', items: ['Facebook', 'Instellingen', 'Accountcentrum', 'Persoonlijke gegevens', 'Accounteigendom en -beheer', 'Herdenking'] },
        { type: 'tip', text: 'Geen Facebook? Sla deze stap over.' },
      ],
    },
    {
      title: 'Een briefje voor uw familie',
      blocks: [
        { type: 'p', text: 'Schrijf op welke accounts u hebt: e-mail, bank, sociale media, abonnementen (zoals Netflix of een krant). Zet erbij wat er mee moet gebeuren: opzeggen, bewaren of verwijderen. En waar uw wachtwoordboekje ligt.' },
        { type: 'warn', text: 'Zet de wachtwoorden zelf niet op het briefje. Leg het briefje bij uw andere belangrijke papieren, zoals uw testament, of geef het aan uw notaris.' },
        { type: 'tip', text: 'Uw bankrekeningen worden na een overlijden sowieso geblokkeerd tot de erfenis geregeld is. Daarvoor hoeft niemand uw bankcodes te kennen.' },
      ],
    },
  ],
  doneTitle: 'Uw digitale nalatenschap is geregeld',
  doneText: ['Vertel de persoon die u koos dat u hem of haar aangeduid hebt, en waar het briefje voor uw familie ligt.'],
  checkedOn: null,
};

export const verzekering: Mission = {
  id: 'verzekering',
  room: 'noodkit',
  title: 'Dekt uw verzekering online fraude?',
  minutes: 10,
  why: [
    'Een betaling die u niet zelf deed of bevestigde, moet uw bank in principe terugbetalen, als u het snel meldt.',
    'Maar hebt u zelf een betaling bevestigd, of een code gegeven, omdat iemand u bedroog? Dan betaalt de bank vaak niet terug. Sommige verzekeringen dekken dat wel, of identiteitsdiefstal.',
  ],
  needs: ['Uw polis van de brandverzekering of familiale verzekering, of het nummer van uw verzekeraar of makelaar'],
  steps: [
    {
      title: 'Vraag het aan uw verzekeraar',
      blocks: [
        { type: 'p', text: 'Bel uw makelaar of verzekeraar, of kijk in uw polis bij ‘cyber’, ‘online’ of ‘identiteit’. Vraag:' },
        {
          type: 'list',
          items: [
            'Dekt mijn verzekering online fraude of oplichting? Tot welk bedrag?',
            'Dekt ze identiteitsdiefstal?',
            'Heb ik rechtsbijstand, als ik mijn geld wil terugvragen van de bank of een oplichter wil aanklagen?',
          ],
        },
        { type: 'tip', text: 'Hebt u het niet, en wilt u het? Vraag wat het kost. Soms is het een kleine optie bij uw familiale verzekering. Het is geen verplichting.' },
      ],
    },
    {
      title: 'Bewaar bewijs als het misgaat',
      readOnly: true,
      blocks: [
        { type: 'list', items: ['Schermafbeeldingen van berichten, het nummer dat belde, en de betalingen in uw bankapp.', 'Het nummer van uw aangifte bij de politie (het pv-nummer).', 'Datum en uur van wat er gebeurde, en met wie u sprak.'] },
        { type: 'p', text: 'Dat hebt u nodig voor uw bank en voor uw verzekeraar. Verwijder de berichten niet, ook al schaamt u zich.' },
      ],
    },
    {
      title: 'Gaat uw bank niet akkoord?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Weigert uw bank terug te betalen, en vindt u dat niet terecht? Dien eerst een klacht in bij de klachtendienst van uw bank, schriftelijk. Krijgt u na een maand geen goed antwoord? Dan kunt u gratis terecht bij Ombudsfin, de ombudsman voor banken.' },
        { type: 'link', label: 'Open ombudsfin.be', href: 'https://www.ombudsfin.be/nl/' },
      ],
    },
  ],
  doneTitle: 'U weet wat u verzekerd hebt',
  doneText: ['Een verzekering is fijn, maar voorkomen is beter. De sloten in uw huis doen het meeste werk.'],
  checkedOn: null,
};

export const NOODKIT: Mission[] = [noodkaart, herstel, backup, nalatenschap, verzekering];
