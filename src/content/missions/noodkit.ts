import type { Block, Mission } from '../types';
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
  ],
  doneTitle: 'Uw gsm heeft een back-up',
  doneText: ['Laat uw gsm ’s nachts opladen op wifi. Dan maakt hij vanzelf zijn kopie.', 'Staan er ook foto’s of papieren op een computer? Daarvoor is er een aparte opdracht: ‘Maak een back-up van uw computer’.'],
  checkedOn: null,
};

/** Not next to the computer: a virus, a fire or a burglar would take both. */
const SCHIJF_WEG: Block = { type: 'warn', text: 'Laat de schijf niet altijd aan uw computer hangen, en leg ze niet ernaast. Een virus, een dief of een brand neemt anders ook de kopie mee.' };

/**
 * On its own since 0.29.12 (Robbe, 30 December 2026): it was a step of the phone's back-up, with copying by hand.
 * Words of Windows: Microsoft's own files (tests/windows) and support.microsoft.com/nl-nl/help/17119. OneDrive: support.microsoft.com, "Een back-up maken van uw mappen met OneDrive",
 * and "Storage limits in Outlook.com" for the mail that stops when the 5 GB are full. Mac: Apple's own files say "back-up" in macOS 27 (tests/iphone/mac.py); the button itself comes from iCreate and MacPaw. Read on 30 December 2026.
 */
export const computerBackup: Mission = {
  id: 'computer-back-up',
  room: 'noodkit',
  title: 'Maak een back-up van uw computer',
  minutes: 20,
  why: [
    'Dit is alleen nodig als er iets op uw computer staat dat u niet kwijt wilt: foto’s, brieven of belangrijke papieren. Staat er niets op? Dan slaat u deze opdracht over.',
    'Een computer kan stukgaan, gestolen worden of een virus krijgen. Zonder back-up is alles wat erop staat dan weg. Met een tweede kopie, op een andere plek, zet u het terug.',
  ],
  changes: ['Uw computer maakt voortaan zelf een kopie. U hoeft niets meer met de hand te kopiëren.', 'Kiest u een externe schijf? Dan sluit u die elke maand eens aan.'],
  needs: ['Uw computer', 'Een externe schijf. Of, bij Windows, een Microsoft-account.', 'Ongeveer 20 minuten. De eerste kopie zelf kan een paar uur duren.'],
  notUsed: 'Er staat niets belangrijks op een computer',
  choose: {
    question: 'Welke computer hebt u, en waar komt de kopie?',
    options: [
      { id: 'windows', label: 'Windows, met een externe schijf', hint: 'Het best als u veel foto’s hebt. De schijf koopt u één keer.' },
      { id: 'onedrive', label: 'Windows, met OneDrive', hint: 'Op het internet, bij Microsoft. Gratis tot 5 GB: genoeg voor brieven en papieren, meestal niet voor veel foto’s.' },
      { id: 'mac', label: 'Mac, met een externe schijf', hint: 'Een computer van Apple' },
    ],
  },
  steps: [
    {
      title: 'Neem een externe schijf',
      notFor: ['onedrive'],
      skips: [
        { label: 'Ik heb nog geen schijf', steps: 5, later: true, only: ['windows'] },
        { label: 'Ik heb nog geen schijf', steps: 4, later: true, only: ['mac'] },
      ],
      blocks: [{ type: 'p', text: 'Een externe schijf is een klein doosje dat u met een kabeltje aansluit. Uw computer zet er een kopie op. U koopt ze in een winkel met computers. Zeg erbij of u Windows of een Mac hebt.' }],
      byChoice: {
        windows: [
          { type: 'p', text: 'Een schijf van 1 TB (1000 GB) is voor de meeste mensen ruim genoeg.' },
          { type: 'p', text: 'Hebt u al een schijf, en staat er iets op? Dat mag. Windows laat het staan, en zet de kopie in een eigen map.' },
        ],
        mac: [
          { type: 'p', text: 'Neem een schijf die minstens dubbel zo groot is als wat er op uw Mac staat. Dat ziet u onder het Apple-logo linksboven › Systeeminstellingen › Algemeen › Opslag.' },
          { type: 'warn', text: 'Neem een lege schijf. Uw Mac vraagt misschien om ze eerst te wissen, en dan is alles weg wat erop stond.' },
        ],
      },
    },
    {
      title: 'Kijk waar uw foto’s en papieren staan',
      notFor: ['mac'],
      blocks: [
        { type: 'p', text: 'Windows maakt een kopie van een paar vaste mappen. Kijk dus eerst of uw foto’s en papieren daar staan.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open de Verkenner: het gele mapje onderaan op uw scherm.',
            'Klik links op ‘Afbeeldingen’. Ziet u daar uw foto’s?',
            'Klik links op ‘Documenten’. Ziet u daar uw brieven en papieren?',
            'Klik links op ‘Downloads’. Daar staat wat u van het internet of uit een mail haalde. Die map zit niet in de kopie. Wilt u er iets van bewaren? Kijk hieronder hoe u het verplaatst.',
          ],
        },
        {
          type: 'more',
          label: 'Er staat iets op een andere plek',
          blocks: [
            { type: 'p', text: 'Klik met de rechtermuisknop op het bestand of op de hele map, en kies ‘Kopiëren’. Klik dan links op ‘Afbeeldingen’ of ‘Documenten’. Klik rechts met de rechtermuisknop op een lege plek, en kies ‘Plakken’.' },
            { type: 'p', text: 'Weet u niet waar uw foto’s staan? Vraag iemand die u vertrouwt om even mee te kijken.' },
            { type: 'p', text: 'Ziet u uw foto’s alleen op uw gsm? Dan zitten ze in de back-up van uw gsm, niet hier.' },
          ],
        },
        { type: 'ok', text: 'uw foto’s in ‘Afbeeldingen’ staan, en uw papieren in ‘Documenten’.' },
      ],
    },
    {
      title: 'Zet de back-up aan',
      blocks: [],
      byChoice: {
        windows: [
          { type: 'p', text: 'Windows heeft een eigen back-up. Die heet ‘Bestandsgeschiedenis’. U zet hem één keer aan.' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Sluit de externe schijf aan. Opent er een venster? Sluit het met het kruisje.',
              'Klik onderaan op Start (het Windows-logo), en typ: bestandsgeschiedenis.',
              'Klik in de lijst op ‘Bestandsgeschiedenis’.',
              'Ziet u de naam van uw schijf? Klik rechts daaronder op ‘Inschakelen’. Ziet u ze niet? Klik eerst links op ‘Station selecteren’, kies uw schijf, en klik op ‘OK’.',
              'Windows maakt nu de eerste kopie. Dat kan een paar uur duren. Laat uw computer en de schijf intussen aan.',
            ],
          },
          {
            type: 'more',
            label: 'Ik vind ‘Bestandsgeschiedenis’ niet, of ‘Inschakelen’ is grijs',
            // Seen on a real Windows 11, 30 December 2026: without a disk that it can use, the button is grey.
            blocks: [
              { type: 'p', text: 'Vindt u ‘Bestandsgeschiedenis’ niet? Klik op Start, en typ: configuratiescherm. Open het. Klik op ‘Systeem en beveiliging’, en daarna op ‘Bestandsgeschiedenis’.' },
              { type: 'p', text: 'Is de knop ‘Inschakelen’ grijs? Dan vindt Windows geen schijf die het kan gebruiken. Haal de kabel van de schijf los, steek hem opnieuw in, en open ‘Bestandsgeschiedenis’ opnieuw.' },
            ],
          },
          { type: 'ok', text: 'er staat dat Bestandsgeschiedenis is ingeschakeld.' },
        ],
        onedrive: [
          { type: 'warn', text: 'Gratis krijgt u 5 GB. Is dat vol, dan kunt u ook geen mails meer sturen of krijgen op een adres van Outlook of Hotmail. Hebt u veel foto’s? Neem dan een externe schijf, of zet alleen ‘Documenten’ aan.' },
          { type: 'p', text: 'OneDrive staat al op de meeste computers met Windows 10 of 11.' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Kijk rechtsonder op uw scherm, bij het uur. Staat daar een wolkje? Klik erop. Ziet u het niet? Klik eerst op het pijltje omhoog, naast het uur.',
              'Vraagt OneDrive om u aan te melden? Doe dat met uw Microsoft-account. U hebt OneDrive zelf geopend, dus dat is in orde.',
              'Klik op het tandwiel, en dan op ‘Instellingen’.',
              'Klik op de regel die begint met ‘Synchroniseren en back-up’, en dan op ‘Back-up beheren’.',
              'Zet ‘Documenten’ aan. Hebt u niet veel foto’s? Zet dan ook ‘Afbeeldingen’ aan.',
              'Klik op ‘Wijzigingen opslaan’. Laat uw computer aan tot alles gekopieerd is.',
            ],
          },
          {
            type: 'more',
            label: 'Ik vind het wolkje niet',
            blocks: [{ type: 'p', text: 'Klik onderaan op Start (het Windows-logo), typ: onedrive, en klik op ‘OneDrive’. Daarna staat het wolkje er wel.' }],
          },
          { type: 'ok', text: 'er bij ‘Documenten’ staat dat er een back-up van gemaakt is.' },
        ],
        mac: [
          { type: 'p', text: 'Uw Mac heeft een eigen back-up. Die heet Time Machine, en maakt een kopie van uw hele Mac. U hoeft dus niet te weten waar uw foto’s staan.' },
          { type: 'p', text: 'Sluit de schijf aan. Vraagt uw Mac of u ze wilt gebruiken voor Time Machine? Dat is goed. Vraagt hij niets? Ga dan zo:' },
          { type: 'path', items: ['Klik op het Apple-logo linksboven', 'Systeeminstellingen', 'Algemeen', 'Time Machine', 'Voeg back-upschijf toe (oudere macOS: ‘Voeg reservekopieschijf toe’)'] },
          { type: 'p', text: 'Kies uw schijf, en volg wat er op het scherm staat. Vraagt uw Mac een wachtwoord om de kopie te versleutelen? Kies er een, en schrijf het in uw wachtwoordboekje, op de bladzijde ‘Computer’. Zonder dat wachtwoord kunt u de kopie later niet openen.' },
          { type: 'p', text: 'De eerste kopie begint vanzelf, en kan een paar uur duren. Laat uw Mac en de schijf intussen aan.' },
          { type: 'ok', text: 'uw schijf op de pagina van Time Machine staat.' },
        ],
      },
    },
    {
      title: 'Kijk of de kopie werkt',
      blocks: [],
      byChoice: {
        windows: [
          { type: 'p', text: 'Doe dit als de eerste kopie klaar is, bijvoorbeeld een paar uur later. U verandert niets.' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Open ‘Bestandsgeschiedenis’ opnieuw: klik op Start, en typ: bestandsgeschiedenis.',
              'Klik links op ‘Persoonlijke bestanden terugzetten’. Er opent een venster met uw mappen.',
              'Dubbelklik op ‘Afbeeldingen’ of ‘Documenten’, en open eens één foto of brief.',
              'Ziet u ze? Dan werkt de kopie. Sluit het venster met het kruisje. Klik niet op de grote ronde knop onderaan: die zet oude bestanden terug.',
            ],
          },
          { type: 'ok', text: 'u een foto of brief uit de kopie kunt openen.' },
        ],
        onedrive: [
          { type: 'p', text: 'Doe dit een paar uur later. Kijk of uw papieren ook op het internet staan:' },
          { type: 'path', items: ['Open uw internetbrowser', 'Typ zelf: onedrive.com', 'Meld u aan met uw Microsoft-account', 'Open de map ‘Documenten’'] },
          { type: 'ok', text: 'u daar dezelfde brieven en papieren ziet als op uw computer.' },
        ],
        mac: [
          { type: 'p', text: 'Doe dit een paar uur later. Open de pagina van Time Machine opnieuw:' },
          { type: 'path', items: ['Klik op het Apple-logo linksboven', 'Systeeminstellingen', 'Algemeen', 'Time Machine'] },
          { type: 'ok', text: 'er een back-up van vandaag staat.' },
        ],
      },
    },
    {
      title: 'Zo houdt u de kopie bij',
      readOnly: true,
      blocks: [],
      byChoice: {
        windows: [
          { type: 'p', text: 'Sluit de schijf elke maand eens aan, en laat ze een paar uur hangen. Windows maakt dan vanzelf een nieuwe kopie. Zet het in uw agenda.' },
          { type: 'p', text: 'Klaar? Open de Verkenner, klik links met de rechtermuisknop op de schijf, kies ‘Uitwerpen’, en haal de kabel los.' },
          SCHIJF_WEG,
        ],
        onedrive: [
          { type: 'p', text: 'OneDrive werkt vanzelf, zolang uw computer op het internet zit. U hoeft niets meer te doen.' },
          { type: 'p', text: 'Wist u een bestand op uw computer? Dan verdwijnt het ook uit OneDrive. U vindt het nog 30 dagen terug in de prullenbak op onedrive.com.' },
          { type: 'warn', text: 'Wilt u later stoppen met OneDrive? Vraag dan eerst hulp aan iemand die u vertrouwt. Met een verkeerde keuze staan uw papieren alleen nog op het internet, en niet meer op uw computer.' },
        ],
        mac: [
          { type: 'p', text: 'Sluit de schijf elke maand eens aan, en laat ze een paar uur hangen. Uw Mac maakt dan vanzelf een nieuwe kopie. Zet het in uw agenda.' },
          { type: 'p', text: 'Klaar? Open de Finder: het blauwe gezichtje onderaan op uw scherm. Klik op het tekentje ⏏ naast de naam van de schijf. Daarmee wist u niets: u koppelt de schijf alleen veilig los. Haal daarna de kabel los.' },
          SCHIJF_WEG,
        ],
      },
    },
  ],
  doneTitle: 'Uw computer heeft een back-up',
  doneText: ['Gaat uw computer stuk? Dan staan uw foto’s en papieren nog op een andere plek.', 'Koopt u een nieuwe computer? Sluit de schijf aan, of meld u aan bij OneDrive. Vraag gerust hulp om alles terug te zetten.'],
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

export const NOODKIT: Mission[] = [noodkaart, herstel, backup, computerBackup, nalatenschap, verzekering];
