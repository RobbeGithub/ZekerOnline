import type { Block, ChoiceOption, Mission } from '../types';

/** Voordeur: email, mobile number and the main Apple or Google account. Whoever has these can reset everything else. */

const MAIL_PROVIDERS: ChoiceOption[] = [
  { id: 'gmail', label: 'Gmail', hint: 'Uw adres eindigt op @gmail.com' },
  { id: 'outlook', label: 'Outlook of Hotmail', hint: '@outlook.com, @hotmail.com, @live.be, @msn.com' },
  { id: 'icloud', label: 'iCloud', hint: '@icloud.com of @me.com' },
  { id: 'andere', label: 'Een ander adres', hint: 'Bijvoorbeeld @telenet.be, @proximus.be, @skynet.be' },
];

/**
 * Android: Google's own small app that opens the password list on the phone itself. In the shop it's called "Google Wachtwoordmanager",
 * under the icon "Wachtwoorden" (seen on a OnePlus, 26 December 2026). Not passwords.google.com: that opens a website in the browser.
 */
export const GOOGLE_PASSWORDS: Block[] = [
  { type: 'link', label: 'Open Google Wachtwoordmanager in de Play Store', href: 'https://play.google.com/store/apps/details?id=com.google.android.apps.credentialmanager' },
  { type: 'warn', text: 'Er bestaan namaak-apps. Kijk bij de maker: daar moet ‘Google LLC’ staan. Klopt dat? Tik dan op ‘Installeren’.' },
];

/** Not for Outlook: Microsoft is phasing out codes by sms, so there a phone number isn't enough. */
const TWEEDE_ADRES: Block = { type: 'tip', text: 'Een tweede e-mailadres moet ook van uzelf zijn. Gebruik niet het adres van een familielid: wie dat adres beheert, kan in uw account. Hebt u geen tweede adres? Dan is uw gsm-nummer genoeg, samen met de reservecodes op papier uit de volgende opdracht.' };

/** What to do with the recovery details. Comes after the way to that page. */
const HERSTEL_NAKIJKEN: Block[] = [
  { type: 'list', items: ['Staat er een nummer of adres dat u niet meer gebruikt? Voeg eerst het nieuwe toe, en verwijder pas daarna het oude. Zo zit u nooit zonder weg terug.', 'Staat er iets dat u niet kent? Vraag eerst aan wie uw gsm instelde of het van hem of haar is. Zet uw eigen gsm-nummer erbij, en verwijder pas daarna wat er niet hoort. Dan is een nieuw wachtwoord extra belangrijk.', 'Voegt u iets toe? Dan stuurt uw e-maildienst een code naar dat nummer of adres. Die typt u zelf in. Dat is in orde.'] },
  { type: 'ok', text: 'er een gsm-nummer of e-mailadres staat dat u nu nog gebruikt.' },
];

export const emailWachtwoord: Mission = {
  id: 'email-wachtwoord',
  room: 'voordeur',
  title: 'Geef uw e-mail een uniek wachtwoord',
  minutes: 20,
  why: [
    'Uw e-mail is de sleutel van uw digitale huis. Wie in uw e-mail kan, kan bij bijna elke andere website op ‘wachtwoord vergeten’ tikken en zo binnen.',
    'Websites worden soms gehackt. Gebruikt u hetzelfde wachtwoord op meerdere plaatsen, dan proberen oplichters het meteen ook bij uw e-mail. Daarom krijgt uw e-mail een uniek wachtwoord: een wachtwoord dat u nergens anders gebruikt.',
  ],
  changes: [
    'U krijgt een nieuw, sterk wachtwoord voor uw e-mail, dat u nergens anders gebruikt.',
    'Het staat in uw wachtwoordboekje thuis, en uw gsm onthoudt het voor u.',
    'Op uw andere toestellen, zoals een tablet of computer, typt u het nieuwe wachtwoord één keer in.',
    'Uw e-maildienst stuurt u daarna een bericht dat uw wachtwoord veranderd is. Dat is normaal.',
  ],
  needs: ['Uw gsm', 'Uw huidige wachtwoord van uw e-mail, als u het nog kent', 'Uw wachtwoordboekje en een pen'],
  choose: { question: 'Welk e-mailadres gebruikt u het meest?', options: MAIL_PROVIDERS },
  steps: [
    {
      title: 'Kloppen uw herstelgegevens?',
      skips: [{ later: true, only: ['gmail', 'outlook', 'andere'] }],
      blocks: [
        { type: 'p', text: 'Voor u iets verandert, kijkt u eerst uw herstelgegevens na: uw gsm-nummer en een tweede e-mailadres. Dat is uw weg terug, als u ooit uw wachtwoord vergeet of uw gsm kwijt bent.' },
      ],
      byChoice: {
        gmail: [
          { type: 'path', drawn: true, items: ['Open de Gmail-app', 'Tik rechtsboven op uw foto of letter', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Inloggen bij Google', 'Hersteltelefoonnummer of Herstelmailadres'] },
          { type: 'p', text: '‘Beveiliging en inloggen’ staat in een rij bovenaan. Ziet u het niet? Veeg die rij opzij.' },
          { type: 'p', text: 'Vraagt Google uw wachtwoord? Dat is in orde: u bent zelf op de echte pagina, via uw eigen app. Kent u het niet meer? Sla deze stap dan over: in stap 3 leest u wat u doet. Op het einde komt u hier terug.' },
          ...HERSTEL_NAKIJKEN,
          TWEEDE_ADRES,
        ],
        outlook: [
          { type: 'link', label: 'Open uw Microsoft-account', href: 'https://account.microsoft.com/security' },
          { type: 'p', text: 'Meld u aan met uw Outlook- of Hotmail-adres en uw wachtwoord. Kent u het niet meer? Sla deze stap dan over: in stap 3 leest u wat u doet. Op het einde komt u hier terug.' },
          { type: 'path', items: ['Beveiliging', 'Beheren hoe ik me aanmeld'] },
          { type: 'p', text: 'Daar ziet u alles waarmee Microsoft kan nakijken of u het bent. Staat er alleen een gsm-nummer? Voeg dan zeker een tweede e-mailadres toe, want Microsoft stopt stap voor stap met codes via sms. Dat doet u met ‘Een nieuwe manier toevoegen’.' },
          ...HERSTEL_NAKIJKEN,
          { type: 'tip', text: 'Dat tweede adres moet ook van uzelf zijn. Gebruik niet het adres van een familielid: wie dat adres beheert, kan in uw account. Hebt u er geen? Maak dan een gratis adres bij Gmail, en bewaar het wachtwoord goed.' },
        ],
        icloud: [
          { type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging', 'Twee-factor-authenticatie'] },
          { type: 'p', text: 'Onder de lijst met uw toestellen ziet u uw vertrouwde telefoonnummers. Kloppen ze nog?' },
          ...HERSTEL_NAKIJKEN,
        ],
        andere: [
          { type: 'p', text: 'Ga naar de website van uw e-maildienst. Typ het adres zelf in, en meld u aan. Kent u uw wachtwoord niet meer? Sla deze stap dan over: in stap 3 leest u wat u doet. Op het einde komt u hier terug.' },
          { type: 'p', text: 'Zoek in de instellingen naar ‘herstel’, ‘beveiliging’ of ‘contactgegevens’.' },
          ...HERSTEL_NAKIJKEN,
          TWEEDE_ADRES,
        ],
      },
    },
    {
      title: 'Bedenk een sterk wachtwoord, en schrijf het op',
      blocks: [
        { type: 'p', text: 'U hoeft het nieuwe wachtwoord van uw e-mail niet uit het hoofd te kennen. U schrijft het op vóór u iets verandert. Zo kunt u het niet meer kwijtraken.' },
        { type: 'p', text: 'Een goed wachtwoord is lang: minstens 12 tekens. Het makkelijkste is vier losse woorden die niet bij elkaar horen, met streepjes ertussen.' },
        { type: 'p', text: 'Bijvoorbeeld: fiets-wolk-tomaat-lantaarn. Maar kies uw eigen woorden, niet deze.' },
        { type: 'warn', text: 'Gebruik geen naam, verjaardag, adres, het woord ‘wachtwoord’, of een wachtwoord dat u ergens anders al gebruikt.' },
        { type: 'p', text: 'Schrijf het nu in uw wachtwoordboekje, op de bladzijde van uw e-mail (bijvoorbeeld ‘Gmail’). Zet uw e-mailadres erbij. Schrijf duidelijk, zodat u een 1 en een l niet verwart.' },
        { type: 'p', text: 'Staat uw oude wachtwoord daar ook? Streep het nog niet door: u hebt het in de volgende stap nog nodig.' },
        { type: 'tip', text: 'Gebruikt u geen boekje, maar een aparte wachtwoordapp? Schrijf het dan eerst op een papiertje. Gooi dat pas weg als het nieuwe wachtwoord in uw app staat.' },
        { type: 'ok', text: 'uw nieuwe wachtwoord op papier staat.' },
      ],
    },
    {
      title: 'Verander het wachtwoord',
      blocks: [{ type: 'p', text: 'Leg uw boekje open naast uw gsm. U typt het nieuwe wachtwoord straks over. Stelt uw gsm zelf een ander wachtwoord voor? Kies dan toch uw eigen wachtwoord: dat staat al op papier.' }, { type: 'p', text: 'Vraagt uw gsm of hij het nieuwe wachtwoord mag bewaren? Tik op ‘Opslaan’ of ‘Bewaar’. Dat is in orde.' }],
      byChoice: {
        gmail: [
          { type: 'p', text: 'U begint in de Gmail-app op uw gsm.' },
          { type: 'path', drawn: true, items: ['Open de Gmail-app', 'Tik rechtsboven op uw foto of letter', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Wachtwoord'] },
          { type: 'p', text: 'Google vraagt eerst uw huidige wachtwoord. Dat is in orde: u bent zelf op de echte pagina van Google, via uw eigen app.' },
          { type: 'p', text: 'Typ daarna twee keer uw nieuwe wachtwoord en tik op ‘Wachtwoord wijzigen’.' },
          { type: 'ok', text: 'Google zegt dat uw wachtwoord gewijzigd is.' },
          { type: 'p', text: 'Kent u uw huidige wachtwoord niet meer? Tik dan op ‘Wachtwoord vergeten?’ of ‘Probeer het op een andere manier’. Google stelt een paar vragen om na te kijken of u het bent. Krijgt u een code? Typ die zelf in: u bent zelf begonnen. Daarna kiest u het nieuwe wachtwoord uit uw boekje.' },
          { type: 'warn', text: 'Lukt dat niet? Stop dan, en meld u op deze gsm niet af. Uw mail blijft hier gewoon werken. Tik op ‘Later’, en doe deze opdracht samen met iemand die u vertrouwt.' },
        ],
        outlook: [
          { type: 'p', text: 'U begint op de website van Microsoft. Tik op de knop: de pagina opent in uw browser.' },
          { type: 'link', label: 'Open uw Microsoft-account', href: 'https://account.microsoft.com/security' },
          { type: 'p', text: 'Microsoft vraagt eerst om aan te melden: typ uw Outlook- of Hotmail-adres en uw huidige wachtwoord.' },
          { type: 'p', text: 'Soms stuurt Microsoft daarna een code naar uw gsm of naar een ander e-mailadres, om te controleren dat u het bent. Die code typt u zelf in op de pagina. Dat is in orde: u hebt die pagina zelf geopend.' },
          { type: 'path', items: ['Tik op ‘Wachtwoord wijzigen’ (bij ‘Wachtwoordbeveiliging’ of ‘Aanmelden’)', 'Typ uw huidige wachtwoord', 'Typ twee keer uw nieuwe wachtwoord', 'Opslaan'] },
          { type: 'p', text: 'Kent u uw huidige wachtwoord niet meer? Tik bij het aanmelden op ‘Wachtwoord vergeten?’. Microsoft stuurt u dan een code. Typ die zelf in: u bent zelf begonnen. Daarna kiest u het nieuwe wachtwoord uit uw boekje.' },
          { type: 'warn', text: 'Ziet u een vakje ‘Laat me elke 72 dagen mijn wachtwoord wijzigen’? Laat dat leeg. Een sterk wachtwoord hoeft u niet steeds te veranderen.' },
        ],
        icloud: [
          { type: 'p', text: 'U begint in Instellingen op uw iPhone.' },
          { type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging (oudere iOS: ‘Wachtwoord en beveiliging’)', 'Wijzig wachtwoord'] },
          { type: 'p', text: 'Uw iPhone vraagt eerst de code van uw iPhone. Dat is in orde. Typ daarna twee keer uw nieuwe wachtwoord en tik op ‘Wijzig’.' },
        ],
        andere: [
          { type: 'p', text: 'Ga naar de website van uw e-maildienst, bijvoorbeeld Telenet of Proximus. Typ het adres zelf in de adresbalk van uw browser.' },
          { type: 'p', text: 'Meld u aan en zoek naar ‘Mijn account’, ‘Instellingen’ of ‘Beveiliging’, en daar naar ‘Wachtwoord wijzigen’.' },
          { type: 'p', text: 'Kent u uw huidige wachtwoord niet meer? Zoek op die website naar ‘Wachtwoord vergeten’, en volg de stappen.' },
          { type: 'warn', text: 'Gebruik nooit een link uit een mail om uw wachtwoord te veranderen.' },
        ],
      },
    },
    {
      title: 'Laat uw gsm het nieuwe wachtwoord onthouden',
      blocks: [
        { type: 'p', text: 'Is uw wachtwoord veranderd? Streep het oude in uw boekje nu door.' },
        { type: 'p', text: 'Vroeg uw gsm net of hij het nieuwe wachtwoord mocht bewaren, en zei u ja? Dan is dat al in orde. Vraagt hij of hij het oude wachtwoord mag vervangen? Zeg ook dan ja.' },
        { type: 'p', text: 'Gebruikt u een aparte wachtwoordapp? Kijk dan of het nieuwe wachtwoord daar staat. Zo niet, zet het er zelf in. Bewaart u wachtwoorden alleen in uw boekje? Ga dan verder.' },
        { type: 'warn', text: 'Zet wachtwoorden nooit in een gewone notitie, een sms, een e-mail aan uzelf of een foto.' },
      ],
      byChoice: {
        gmail: [
          { type: 'p', text: 'Vroeg uw gsm niets, of tikte u de vraag weg? Dat geeft niet: het staat in uw boekje. Dat is hier de belangrijkste plek.' },
          { type: 'tip', text: 'Het wachtwoord van Gmail is ook het wachtwoord van uw Google-account. Koopt u ooit een nieuwe gsm? Dan hebt u het nodig voor u iets anders kunt opzoeken. Daarom moet het op papier staan.' },
        ],
        icloud: [
          { type: 'p', text: 'Vroeg uw gsm niets, of tikte u de vraag weg? Dat geeft niet: het staat in uw boekje. Dat is hier de belangrijkste plek.' },
          { type: 'tip', text: 'Het wachtwoord van iCloud is ook het wachtwoord van uw Apple-account. Koopt u ooit een nieuwe iPhone? Dan hebt u het nodig voor u iets anders kunt opzoeken. Daarom moet het op papier staan.' },
        ],
      },
      ios: [
        { type: 'p', notFor: ['gmail', 'icloud'], text: 'Zag u de vraag van uw iPhone niet, of tikte u ze weg? Zet het wachtwoord er dan zelf in. De website is het adres waarop u uw e-mail leest, bijvoorbeeld outlook.com of telenet.be.' },
        { type: 'path', notFor: ['gmail', 'icloud'], items: ['Open de app Wachtwoorden (of Instellingen › Wachtwoorden)', 'Uw iPhone vraagt uw gezicht, vinger of code', '+ (rechtsonder of rechtsboven)', 'Vul de website, uw e-mailadres en het wachtwoord in', 'Bewaar'] },
        { type: 'p', notFor: ['gmail', 'icloud'], text: 'Staat de website van uw e-mail al in de lijst, met het oude wachtwoord? Tik dan op die website, tik op ‘Wijzig’, en typ het nieuwe.' },
        { type: 'ok', text: 'u het nieuwe wachtwoord terugvindt in uw iPhone, uw wachtwoordapp of uw boekje.' },
      ],
      android: [
        { type: 'p', notFor: ['gmail', 'icloud'], text: 'Zag u de vraag van uw gsm niet, of tikte u ze weg? Zet het wachtwoord er dan zelf in:' },
        { type: 'path', notFor: ['gmail', 'icloud'], drawn: true, items: ['Open de app Wachtwoorden', 'Wachtwoord toevoegen'] },
        { type: 'p', notFor: ['gmail', 'icloud'], text: 'Vul de website, uw e-mailadres en het wachtwoord in. De website is het adres waarop u uw e-mail leest, bijvoorbeeld outlook.com of telenet.be. Tik dan op ‘Opslaan’.' },
        { type: 'p', notFor: ['gmail', 'icloud'], text: 'Staat de website van uw e-mail al in de lijst, met het oude wachtwoord? Tik dan op die website, tik op ‘Bewerken’, en typ het nieuwe.' },
        { type: 'p', notFor: ['gmail', 'icloud'], text: 'Hebt u de app Wachtwoorden niet? Zoek dan in Instellingen naar ‘wachtwoord’ of ‘manager’, en tik op ‘Wachtwoordmanager’.' },
        { type: 'ok', text: 'u het nieuwe wachtwoord terugvindt in uw gsm, uw wachtwoordapp of uw boekje.' },
      ],
    },
    {
      title: 'Wat u daarna kunt verwachten',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Uw e-maildienst stuurt u een bericht dat uw wachtwoord gewijzigd is. Dat bericht is alleen ter informatie: u hoeft niets te doen.' },
        { type: 'p', text: 'Op uw tablet of computer vraagt uw e-mail misschien om het nieuwe wachtwoord. Zoek het op in uw boekje of uw gsm, en typ het over.' },
        { type: 'p', text: 'Sloeg u stap 1 over, omdat u uw wachtwoord niet kende? Kijk uw herstelgegevens dan nu na. Tik op ‘Klaar’: dan krijgt u een knop naar die stap.' },
      ],
    },
  ],
  doneTitle: 'Uw e-mail heeft een uniek wachtwoord',
  doneText: [
    'Gebruik het wachtwoord van uw e-mail nergens anders.',
    'Vergeten? Tik op ‘Wachtwoord vergeten’ in de echte app of op de echte website. Nooit via een link in een mail.',
    'Kreeg u een bericht dat uw wachtwoord gewijzigd is, terwijl u zelf niets deed? Verander uw wachtwoord dan meteen, in de echte app of op de echte website, en vraag hulp aan iemand die u vertrouwt.',
  ],
  checkedOn: null,
};

export const wachtwoorden: Mission = {
  id: 'wachtwoorden',
  room: 'voordeur',
  title: 'Laat uw gsm uw wachtwoorden onthouden',
  minutes: 25,
  why: [
    'Overal een ander wachtwoord is veilig, maar niemand onthoudt er tientallen. Uw gsm kan dat wel.',
    'Het helpt ook tegen oplichters. Uw gsm onthoudt bij elk wachtwoord het echte adres van de website. Op een valse website vult hij uw wachtwoord dus niet in.',
  ],
  changes: [
    'U hoeft de meeste wachtwoorden niet meer te onthouden of te typen. Uw gsm vult ze voor u in.',
    'De code van uw gsm wordt nog belangrijker. Wie ze kent, kan ook uw wachtwoorden zien.',
    'Gebruikt u al een aparte wachtwoordapp? Die mag u houden.',
  ],
  needs: ['Uw gsm, met een slot (opdracht ‘Zet een slot op uw gsm’)', 'De naam en het wachtwoord van één website die u vaak gebruikt. Kent u er geen? Geen probleem, dan slaat u dat stukje over.', 'Uw wachtwoordboekje'],
  choose: {
    question: 'Wat gebruikt u nu voor uw wachtwoorden?',
    options: [
      { id: 'gsm', label: 'Mijn gsm, of nog niets', hint: 'Ook als u ze onthoudt of op papier schrijft' },
      { id: 'app', label: 'Een aparte wachtwoordapp', hint: 'Bijvoorbeeld Bitwarden, Keeper of 1Password' },
    ],
  },
  notUsed: 'Ik blijf mijn boekje gebruiken',
  steps: [
    {
      // Before saving the first password: the app chosen here is also the one that saves. Android says so itself when you change it (Robbe, 29 December 2026).
      title: 'Kies welke app uw wachtwoorden bewaart',
      notFor: ['app'],
      blocks: [{ type: 'p', text: 'Uw gsm kan uw wachtwoorden bewaren en voor u invullen. Dat is een instelling. Kijk eerst of ze goed staat. Anders vraagt uw gsm straks niet of hij uw wachtwoord mag bewaren.' }],
      ios: [
        { type: 'path', items: ['Instellingen', 'Algemeen', '‘Vul automatisch in’ en wachtwoorden', 'Vul wachtwoorden en passkeys automatisch in: aan'] },
        { type: 'ok', text: 'de schakelaar aanstaat.' },
      ],
      android: [
        { type: 'p', text: 'Eén app bewaart uw wachtwoorden en vult ze in. U kiest zelf welke. Meestal is dat Google.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: invul.',
            'Meestal ziet u maar één regel. Ze heet ‘Automatische invulservice’ of ‘Voorkeursservice’, of het eerste woord is ‘Wachtwoorden’. Tik erop.',
            'U ziet nu een scherm met meer regels. Soms gaat dat vooral over het toetsenbord: dat is in orde. Zoek ook daar ‘Automatische invulservice’ of ‘Voorkeursservice’. Bij die regel staat de naam van een app, of ‘Geen’.',
            'Staat er ‘Google’, of een andere app waarin u al wachtwoorden bewaart? Dan hoeft u niets te doen.',
            'Staat er ‘Geen’, of een app die u niet gebruikt? Tik erop, en kies ‘Google’. Vraagt uw gsm of u die app vertrouwt? Zeg ja: u kiest ze zelf.',
          ],
        },
        {
          type: 'more',
          label: 'Ik vind het niet',
          blocks: [
            { type: 'p', text: 'Vindt u niets met ‘invul’? Typ dan: wachtwoord. Tik op de regel ‘Wachtwoorden, sleutels en dataservices’, of een naam die daar sterk op lijkt. Tik niet op ‘Wachtwoord wijzigen’ of ‘Wachtwoord uitschakelen’: die regels gaan over het slot van uw gsm.' },
            { type: 'p', text: 'Ook dat niet? Kijk dan in Instellingen onder ‘Algemeen beheer’, bij een regel met ‘Wachtwoorden’, en dan ‘Voorkeursservice’.' },
          ],
        },
        { type: 'tip', text: 'Staat er Microsoft Authenticator? Kies dan een andere app, want Authenticator vult geen wachtwoorden meer in. De codes in Authenticator blijven gewoon werken.' },
        { type: 'ok', text: 'daar ‘Google’ staat, of de andere app waarin u uw wachtwoorden bewaart.' },
      ],
    },
    {
      title: 'Waar bewaart uw gsm uw wachtwoorden?',
      notFor: ['app'],
      skips: [{ label: 'Ik gebruik een andere app dan Google', on: 'android' }],
      blocks: [{ type: 'p', text: 'Uw gsm heeft een vaste plek voor uw wachtwoorden. Die zit er al in en is gratis.' }],
      ios: [
        { type: 'p', text: 'Op een iPhone is dat de app Wachtwoorden. In deze stap kijkt u alleen. Uw iPhone vraagt eerst uw gezicht, vinger of code.' },
        { type: 'path', drawn: true, items: ['Open de app Wachtwoorden', 'Alle'] },
        { type: 'p', text: 'Hebt u die app niet? Dan is uw iPhone ouder. Kijk dan in Instellingen › Wachtwoorden.' },
        { type: 'ok', text: 'u de lijst met uw wachtwoorden ziet. Is die nog leeg? Dat geeft niet: in stap 4 bewaart u uw eerste wachtwoord.' },
      ],
      android: [
        { type: 'p', text: 'Koos u in stap 1 een andere app dan Google? Dan staan uw wachtwoorden daar, en slaat u deze stap over. Open voortaan telkens die app. Ze ziet er wel anders uit dan in de volgende stappen.' },
        { type: 'p', text: 'Koos u Google? Dan staan ze in Google Wachtwoordmanager. U vindt die het snelst met een kleine, gratis app van Google. De app is gewoon een kortere weg: uw wachtwoorden blijven waar ze zijn.' },
        ...GOOGLE_PASSWORDS,
        { type: 'p', text: 'Open daarna de app. Op uw gsm heet ze ‘Wachtwoorden’, en op het icoon staat een gekleurd sleuteltje. Opent u een website in de lijst, dan vraagt uw gsm uw vinger, gezicht of code.' },
        {
          type: 'more',
          label: 'Liever zonder die app',
          blocks: [
            { type: 'p', text: 'Wilt u die app niet? Dan gaat het ook via Instellingen. Begin in de volgende stappen dan telkens zo:' },
            { type: 'path', drawn: true, items: ['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: wachtwoord', 'Tik op ‘Wachtwoordmanager’'] },
            { type: 'p', text: 'Staat ‘Wachtwoordmanager’ er niet bij? Typ dan: manager.' },
          ],
        },
        { type: 'p', text: 'Is de lijst leeg, terwijl uw gsm toch wachtwoorden invult? Dan staan ze misschien in een andere app, van het merk van uw gsm. Dat is ook goed, maar gebruik één van de twee: anders zoekt u later op twee plaatsen.' },
        { type: 'ok', text: 'u de lijst met uw wachtwoorden ziet. Is die nog leeg? Dat geeft niet: in stap 4 bewaart u uw eerste wachtwoord.' },
      ],
    },
    {
      // iPhone: "tap Face ID & Passcode and turn on Password AutoFill" (support.apple.com/en-us/108411, read on 29 December 2026). The Dutch name of the line wasn't found.
      title: 'Laat uw gsm eerst vragen of u het bent',
      notFor: ['app'],
      skips: [{ on: 'android' }],
      blocks: [{ type: 'p', text: 'Straks vult uw gsm wachtwoorden voor u in. Met deze extra controle vraagt hij telkens eerst uw vinger, gezicht of code. Zo kan iemand die uw open gsm vastheeft, zich niet zomaar aanmelden als u.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Face ID en toegangscode (of Touch ID en toegangscode)'] },
        { type: 'p', text: 'Uw iPhone vraagt eerst uw code. Zoek daarna de regel over het invullen van wachtwoorden, en zet die aan. Staat hij al aan? Dan hoeft u niets te veranderen.' },
        { type: 'ok', text: 'de schakelaar groen is.' },
      ],
      android: [
        { type: 'p', text: 'Koos u in stap 1 een andere app dan Google? Sla deze stap dan over.' },
        { type: 'path', items: ['Open de app Wachtwoorden', 'Tik rechtsonder op ‘Instellingen’', 'Schuif naar beneden', 'Laten verifiëren dat jij het bent om wachtwoorden automatisch in te vullen: aan'] },
        { type: 'ok', text: 'de schakelaar aanstaat.' },
      ],
    },
    {
      title: 'Laat uw gsm één wachtwoord bewaren',
      notFor: ['app'],
      skips: [{}],
      blocks: [
        { type: 'p', text: 'Kies een website of app die u vaak gebruikt, zoals een webwinkel. Nog niet uw e-mail: die krijgt een nieuw wachtwoord in een aparte opdracht. Staat de website al in de lijst van stap 2? Dan is deze stap klaar.' },
        { type: 'p', text: 'Staat ze er nog niet in? Open de website of app zelf, niet via een link in een bericht. Meld u aan zoals altijd.' },
        { type: 'p', text: 'Kent u uw wachtwoord daar niet? Kies een andere website. Kent u er geen enkel? Sla deze stap dan over: uw lijst groeit later vanzelf.' },
      ],
      ios: [
        { type: 'p', text: 'Uw iPhone vraagt daarna of hij het wachtwoord mag bewaren. Zeg ja.' },
        { type: 'p', text: 'Was u al aangemeld, of vraagt uw gsm niets? Dan hoeft u zich niet af te melden. Zet het wachtwoord er zelf in:' },
        { type: 'path', items: ['Open de app Wachtwoorden', '+ (rechtsonder)', 'Vul de website, uw e-mailadres of gebruikersnaam en het wachtwoord in', 'Bewaar'] },
        { type: 'ok', text: 'u de naam van de website terugvindt in de lijst.' },
      ],
      android: [
        { type: 'p', text: 'Uw gsm vraagt daarna of hij het wachtwoord mag bewaren. Tik op ‘Opslaan’.' },
        { type: 'p', text: 'Was u al aangemeld, of vraagt uw gsm niets? Dan hoeft u zich niet af te melden. Zet het wachtwoord er zelf in:' },
        { type: 'path', drawn: true, items: ['Open de app Wachtwoorden', 'Wachtwoord toevoegen'] },
        { type: 'p', text: 'Vul de website, uw e-mailadres of gebruikersnaam en het wachtwoord in. Tik dan op ‘Opslaan’.' },
        { type: 'ok', text: 'u de naam van de website terugvindt in de lijst.' },
      ],
    },
    {
      title: 'Blijf uw eigen wachtwoordapp gebruiken',
      only: ['app'],
      blocks: [
        { type: 'p', text: 'Een bekende wachtwoordapp, zoals Bitwarden, Keeper of 1Password, is een goede plek voor uw wachtwoorden. U hoeft dus niet over te stappen.' },
        { type: 'p', text: 'Bewaar voortaan al uw wachtwoorden in die ene app. Anders zoekt u later op twee plaatsen.' },
        { type: 'p', text: 'Open de app, en zoek een website op die u vaak gebruikt. De app vraagt uw hoofdwachtwoord, vinger of gezicht. Dat is in orde: u hebt de app zelf geopend.' },
        { type: 'ok', text: 'u daar het wachtwoord van die website terugvindt.' },
      ],
    },
    {
      title: 'Kijk of uw app de wachtwoorden invult',
      only: ['app'],
      blocks: [{ type: 'p', text: 'Uw wachtwoordapp kan uw wachtwoorden voor u invullen. Daarvoor moet ze gekozen zijn in de instellingen van uw gsm.' }],
      ios: [
        { type: 'path', items: ['Instellingen', 'Algemeen', '‘Vul automatisch in’ en wachtwoorden', 'Vul wachtwoorden en passkeys automatisch in: aan'] },
        { type: 'p', text: 'Daaronder staat een lijst met apps. Zet uw eigen wachtwoordapp aan.' },
        { type: 'ok', text: 'uw eigen wachtwoordapp aanstaat.' },
      ],
      android: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: invul.',
            'Meestal ziet u maar één regel. Ze heet ‘Automatische invulservice’ of ‘Voorkeursservice’, of het eerste woord is ‘Wachtwoorden’. Tik erop.',
            'U ziet nu een scherm met meer regels. Soms gaat dat vooral over het toetsenbord: dat is in orde. Zoek ook daar ‘Automatische invulservice’ of ‘Voorkeursservice’. Bij die regel staat de naam van een app, of ‘Geen’.',
            'Is dat uw eigen wachtwoordapp? Dan hoeft u niets te doen. Staat er een andere app, of ‘Geen’? Tik erop, en kies uw eigen app. Vraagt uw gsm of u die app vertrouwt? Zeg ja: u kiest ze zelf.',
          ],
        },
        { type: 'p', text: 'Vindt u niets met ‘invul’? Typ dan: wachtwoord. Tik op de regel ‘Wachtwoorden, sleutels en dataservices’, of een naam die daar sterk op lijkt. Tik niet op ‘Wachtwoord wijzigen’ of ‘Wachtwoord uitschakelen’: die regels gaan over het slot van uw gsm.' },
        { type: 'tip', text: 'Vindt u die instelling niet? Open dan uw wachtwoordapp, en zoek in de instellingen van de app naar ‘Automatisch invullen’. Daar staat meestal een knop naar de juiste plaats.' },
        { type: 'ok', text: 'daar uw eigen wachtwoordapp staat.' },
      ],
    },
    {
      title: 'Zo meldt u zich voortaan aan',
      readOnly: true,
      notFor: ['app'],
      blocks: [
        { type: 'p', text: 'Moet u zich ergens aanmelden waar uw gsm het wachtwoord van kent? Dan gaat het zo:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open zelf de app of de website.',
            'Tik in het vakje voor uw e-mailadres of gebruikersnaam.',
            'Uw gsm toont uw naam of e-mailadres, onderaan het scherm of net boven het toetsenbord. Tik erop.',
            'Vraagt uw gsm uw vinger, gezicht of code? Dat is in orde. Daarna staat het wachtwoord er.',
          ],
        },
        { type: 'p', text: 'Ziet u uw naam niet? Tik dan op het sleuteltje boven het toetsenbord, als dat er staat. Het werkt niet op elke website. Dan zoekt u het wachtwoord op, zoals in de volgende stap.' },
        { type: 'warn', text: 'Vult uw gsm niets in, en kwam u er via een link in een bericht? Typ uw wachtwoord dan ook niet zelf in. Het kan een valse website zijn.' },
        { type: 'link', label: 'Lees er meer over in de oefenhoek', href: '#/oefenen/leren/wachtwoord' },
        { type: 'tip', text: 'U hoeft dit nu niet te proberen. Kijk hoe het gaat als u zich de volgende keer ergens aanmeldt.' },
      ],
    },
    {
      title: 'Een wachtwoord opzoeken',
      notFor: ['app'],
      blocks: [{ type: 'p', text: 'Wilt u zich aanmelden op een computer of tablet? Zoek het wachtwoord dan op uw gsm op, en typ het over.' }, { type: 'p', text: 'Is uw lijst nog leeg? Lees dit, en ga verder.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Open de app Wachtwoorden', 'Alle', 'Tik op een website', 'Tik op ‘Wachtwoord’'] },
        { type: 'p', text: 'Een lange lijst? Typ de naam van de website in het zoekvak.' },
        { type: 'warn', text: 'Lees een wachtwoord nooit voor aan de telefoon, en stuur het niet door. Laat een computer van iemand anders uw wachtwoord niet bewaren.' },
        { type: 'ok', text: 'u het wachtwoord kunt lezen.' },
      ],
      android: [
        { type: 'path', items: ['Open de app Wachtwoorden', 'Typ de naam van de website bij ‘Zoeken’', 'Tik op de website', 'Uw gsm vraagt uw vinger, gezicht of code', 'Tik op het oogje (‘Wachtwoord tonen’)'] },
        { type: 'warn', text: 'Lees een wachtwoord nooit voor aan de telefoon, en stuur het niet door. Laat een computer van iemand anders uw wachtwoord niet bewaren.' },
        { type: 'ok', text: 'u het wachtwoord kunt lezen.' },
      ],
    },
    {
      title: 'Kijk uw hoofdwachtwoord na',
      only: ['app'],
      blocks: [
        { type: 'p', text: 'Met uw hoofdwachtwoord opent u de app. Soms heet het ‘accountwachtwoord’. Wie het kent, kan aan al uw andere wachtwoorden. Kijk twee dingen na:' },
        { type: 'list', items: ['Uw hoofdwachtwoord is lang: minstens 12 tekens.', 'U gebruikt het nergens anders.'] },
        { type: 'p', text: 'Klopt een van de twee niet? Verander dan uw hoofdwachtwoord. Dat doet u in de instellingen van de app, of op de website van de maker. Typ het adres van die website zelf in.' },
        { type: 'tip', text: 'Het makkelijkste is vier losse woorden die niet bij elkaar horen, met streepjes ertussen. Bijvoorbeeld: fiets-wolk-tomaat-lantaarn. Maar kies uw eigen woorden, niet deze.' },
        { type: 'ok', text: 'uw hoofdwachtwoord lang is, en u het nergens anders gebruikt.' },
      ],
    },
    {
      // Words: Bitwarden's own Dutch (github.com/bitwarden/android, values-nl-rNL, 29 December 2026): 'Accountbeveiliging', 'Biometrisch ontgrendelen', 'Sessie time-out'.
      // 1Password (Security) and Keeper (Biometric Login, Auto-Logout) have the same two settings; their Dutch words weren't found.
      title: 'Laat uw wachtwoordapp vanzelf op slot gaan',
      only: ['app'],
      blocks: [
        { type: 'p', text: 'Blijft uw wachtwoordapp open? Dan kan iemand die uw open gsm vastheeft, zich overal aanmelden als u. Laat de app daarom na een tijdje vanzelf op slot gaan.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open de instellingen van uw wachtwoordapp. Zoek daar ‘Beveiliging’ of ‘Accountbeveiliging’.',
            'Zet aan dat u de app opent met uw vinger of gezicht. In Bitwarden heet dat ‘Biometrisch ontgrendelen’. Vraagt de app eerst uw hoofdwachtwoord? Dat is in orde: u bent zelf bezig.',
            'Zoek de tijd waarna de app op slot gaat. In Bitwarden heet dat ‘Sessie time-out’. Kies 15 minuten of korter, en zeker niet ‘Nooit’.',
          ],
        },
        { type: 'p', text: 'Voortaan vraagt de app uw vinger of gezicht voor ze een wachtwoord invult, als u ze een tijdje niet gebruikt hebt.' },
        { type: 'ok', text: 'de app na die tijd weer uw vinger, gezicht of hoofdwachtwoord vraagt.' },
      ],
    },
    {
      title: 'Zet een tweede slot op uw wachtwoordapp',
      only: ['app'],
      blocks: [
        { type: 'p', text: 'Met een tweede slot raakt een oplichter niet binnen, ook niet als hij uw hoofdwachtwoord kent. De app vraagt op een nieuw toestel dan nog een code.' },
        { type: 'p', text: 'Zoek in de instellingen van de app naar ‘tweestapsverificatie’, ‘twee-factor-authenticatie’ of ‘2FA’. Vindt u het niet? Bij sommige apps staat het alleen op de website van de maker. Typ het adres van die website zelf in, en meld u daar aan.' },
        { type: 'p', text: 'Volg de stappen op het scherm.' },
        { type: 'warn', text: 'Krijgt u een herstelcode? Schrijf ze op papier. Bewaar ze niet alleen in de app zelf: raakt u daar niet binnen, dan kunt u ze ook niet lezen.' },
        { type: 'ok', text: 'het tweede slot aanstaat.' },
      ],
    },
    {
      title: 'Zorg dat u altijd in uw app raakt',
      only: ['app'],
      blocks: [
        { type: 'p', text: 'Is uw gsm kwijt of stuk? Dan zet u de app op een nieuwe gsm, en meldt u zich daar aan. Maar bent u uw hoofdwachtwoord vergeten, dan kan de maker van de app u meestal niet helpen.' },
        { type: 'p', text: 'Schrijf daarom in uw wachtwoordboekje thuis:' },
        { type: 'list', items: ['De naam van de app.', 'Uw hoofdwachtwoord.', 'Het e-mailadres waarmee u zich in de app aanmeldt, en het wachtwoord van die e-mail. Soms stuurt de app daar een code naartoe.'] },
        { type: 'p', text: 'Kreeg u van de app een herstelcode, een herstelzin of een blad om af te drukken? Leg die bij uw boekje, in de envelop.' },
        { type: 'warn', text: 'Neem het boekje nooit mee. Wie uw hoofdwachtwoord kent, kan aan al uw wachtwoorden.' },
        { type: 'ok', text: 'alles in uw boekje staat of in de envelop zit.' },
      ],
    },
    {
      // Google: "you may be asked to enter the screen lock of your current or previous device" (support.google.com/android/answer/18631590).
      // Apple: "approve with an old passcode or from another device" (support.apple.com/en-ke/109016). Both read on 29 December 2026.
      title: 'Nieuwe gsm? Zo krijgt u uw wachtwoorden terug',
      notFor: ['app'],
      blocks: [{ type: 'p', text: 'Stel: uw gsm is kwijt of stuk, en u koopt een nieuwe. Meestal bent u uw wachtwoorden dan niet kwijt.' }],
      ios: [
        { type: 'p', text: 'Ze staan ook in uw Apple-account. Op uw nieuwe iPhone gaat het zo:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'U meldt zich aan met uw Apple-account. Daarvoor typt u het wachtwoord van dat account.',
            'Soms vraagt Apple ook de code van uw oude iPhone. Dat is de code waarmee u die iPhone opende.',
            'Daarna staan uw wachtwoorden weer in uw iPhone.',
          ],
        },
        { type: 'p', text: 'In uw oude iPhone kunt u dan niets meer opzoeken. Daarom hebt u twee dingen op papier nodig. Staat de code van uw iPhone al in uw boekje? Dan is deze stap klaar.' },
        { type: 'list', items: ['Nu: de code waarmee u uw iPhone opent. Schrijf ze in uw wachtwoordboekje, op de bladzijde ‘Gsm’.', 'Later: het wachtwoord van uw Apple-account. Is uw e-mailadres van iCloud? Dan krijgt het een nieuw wachtwoord in de volgende opdracht. Hebt u een ander e-mailadres? Dan schrijft u het op in de opdracht ‘Controleer uw Apple- of Google-account’.'] },
        { type: 'warn', text: 'Laat het boekje altijd thuis. Iemand die uw iPhone én de code heeft, kan al uw wachtwoorden zien.' },
        { type: 'ok', text: 'de code van uw iPhone in uw boekje staat.' },
      ],
      android: [
        { type: 'p', text: 'Ze staan ook in het Google-account van uw Gmail-adres. Op uw nieuwe gsm gaat het zo:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'U meldt zich aan met uw Google-account. Daarvoor typt u het wachtwoord van dat account.',
            'Soms vraagt Google ook de code van uw oude gsm. Dat is de code waarmee u die gsm opende.',
            'Daarna staan uw wachtwoorden weer in uw gsm.',
          ],
        },
        { type: 'p', text: 'In uw oude gsm kunt u dan niets meer opzoeken. Daarom hebt u twee dingen op papier nodig. Staat de code van uw gsm al in uw boekje? Dan is deze stap klaar.' },
        { type: 'list', items: ['Nu: de code waarmee u uw gsm opent. Schrijf ze in uw wachtwoordboekje, op de bladzijde ‘Gsm’.', 'Later: het wachtwoord van uw Google-account. Dat is hetzelfde als het wachtwoord van uw Gmail. Gebruikt u Gmail het meest? Dan krijgt het een nieuw wachtwoord in de volgende opdracht. Hebt u een ander e-mailadres? Dan schrijft u het op in de opdracht ‘Controleer uw Apple- of Google-account’.'] },
        { type: 'p', text: 'Bewaart een app van het merk van uw gsm uw wachtwoorden? Schrijf dan ook het e-mailadres en het wachtwoord van het account bij dat merk op.' },
        { type: 'warn', text: 'Laat het boekje altijd thuis. Iemand die uw gsm én de code heeft, kan al uw wachtwoorden zien.' },
        { type: 'ok', text: 'de code van uw gsm in uw boekje staat.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm onthoudt uw wachtwoorden',
  doneText: [
    'U hoeft niet alles vandaag in uw gsm te zetten. Telkens als u zich ergens aanmeldt, kan uw gsm dat wachtwoord bewaren. Zo groeit de lijst vanzelf.',
    'Vult uw gsm niets in, en kwam u er via een link in een bericht? Typ dan niets.',
    'Uw gsm kan ook nakijken welke wachtwoorden gelekt zijn. Dat doet u in de opdracht ‘Is uw e-mailadres gelekt?’.',
  ],
  checkedOn: null,
};

/** What to do with the codes. Comes after the way to that page. */
const CODES_BEWAREN: Block[] = [
  { type: 'p', text: 'Schrijf ze over op een blad papier. Steek dat blad in uw envelop met reservesleutels thuis.' },
  { type: 'warn', text: 'Deze codes zijn alleen voor uzelf. Niemand mag ze ooit van u vragen.' },
  { type: 'ok', text: 'uw codes op papier in uw envelop zitten.' },
];

export const emailSlot: Mission = {
  id: 'email-slot',
  room: 'voordeur',
  title: 'Zet een tweede slot op uw e-mail',
  minutes: 15,
  why: [
    'Een wachtwoord alleen is niet meer genoeg. Wachtwoorden lekken uit bij gehackte websites, worden afgetroggeld met valse mails, of worden geraden.',
    'Met een tweede slot (‘verificatie in twee stappen’) heeft een oplichter ook uw gsm nodig. Zelfs als hij uw wachtwoord kent, komt hij niet binnen.',
    'Het is zoals met uw bankkaart: de kaart alleen is niet genoeg, u hebt ook uw pincode nodig.',
  ],
  changes: [
    'Op uw eigen gsm verandert er bijna niets. U blijft gewoon aangemeld.',
    'Meldt u zich aan op een nieuw toestel? Dan vraagt uw gsm of u dat bent. U tikt alleen op ‘Ja’ als u het zelf bent.',
    'U krijgt reservecodes op papier, voor als uw gsm kwijt is.',
  ],
  needs: ['Uw gsm', 'Het wachtwoord van uw e-mail', 'Pen en papier, en uw envelop met reservesleutels'],
  choose: { question: 'Welk e-mailadres gebruikt u het meest?', options: MAIL_PROVIDERS },
  steps: [
    {
      title: 'Open de beveiliging van uw account',
      blocks: [],
      byChoice: {
        gmail: [
          { type: 'path', drawn: true, items: ['Open de Gmail-app', 'Tik rechtsboven op uw foto of letter', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Verificatie in 2 stappen'] },
          { type: 'p', text: 'Google vraagt soms eerst uw wachtwoord. Dat is in orde: u bent op de echte pagina, via uw eigen app.' },
        ],
        outlook: [
          { type: 'link', label: 'Open uw Microsoft-account', href: 'https://account.microsoft.com/security' },
          { type: 'p', text: 'Meld u aan met uw Outlook- of Hotmail-adres en uw wachtwoord. Krijgt u een code om te controleren dat u het bent? Typ die zelf in op de pagina.' },
          { type: 'p', text: 'Zoek op die pagina deze regels. De woorden kunnen een beetje verschillen:' },
          { type: 'path', items: ['Beveiliging', 'Beheren hoe ik me aanmeld', 'Verificatie in twee stappen (bij ‘Aanvullende beveiliging’)'] },
          { type: 'p', text: 'Verander nog niets, en laat de pagina open: u hebt ze zo nodig.' },
        ],
        icloud: [
          { type: 'path', drawn: { look: true }, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging', 'Twee-factor-authenticatie'] },
          { type: 'p', text: 'Staat bij ‘Twee-factor-authenticatie’ het woord ‘Aan’? Dan heeft uw iCloud al een tweede slot. Ga door naar de volgende stappen om alles na te kijken.' },
        ],
        andere: [
          { type: 'p', text: 'Meld u aan op de website van uw e-maildienst. Typ het adres zelf in. Zoek in de instellingen naar ‘tweestapsverificatie’ of ‘verificatie in twee stappen’.' },
          { type: 'tip', text: 'Bestaat het niet bij uw e-maildienst? Dan is een gratis Gmail- of Outlook-adres veiliger voor belangrijke zaken, zoals uw bank. Vraag hulp aan iemand die u vertrouwt om over te stappen.' },
        ],
      },
    },
    {
      title: 'Installeer Microsoft Authenticator',
      only: ['outlook'],
      skips: [{ label: 'Liever zonder app: naar stap 4', steps: 2 }],
      blocks: [
        { type: 'p', text: 'Microsoft werkt het best met een gratis app op uw gsm: Microsoft Authenticator. Daarmee bevestigt u een aanmelding met één tik, in plaats van een code over te typen.' },
        { type: 'p', text: 'Vindt u dat te ingewikkeld? Dat mag. Sla deze en de volgende stap dan over. Microsoft kan de code ook naar een tweede e-mailadres van uzelf sturen.' },
        { type: 'warn', text: 'Er bestaan namaak-apps. Kijk bij de maker: daar moet ‘Microsoft Corporation’ staan.' },
      ],
      ios: [
        { type: 'link', label: 'Open Microsoft Authenticator in de App Store', href: 'https://apps.apple.com/be/app/microsoft-authenticator/id983156458' },
      ],
      android: [
        { type: 'link', label: 'Open Microsoft Authenticator in de Play Store', href: 'https://play.google.com/store/apps/details?id=com.azure.authenticator' },
      ],
    },
    {
      title: 'Koppel de app aan uw account',
      only: ['outlook'],
      blocks: [
        { type: 'path', items: ['Open Microsoft Authenticator', 'Sta meldingen toe als de app dat vraagt', 'Tik op ‘Aanmelden met Microsoft’ of op + › Persoonlijk account', 'Meld u aan met uw Outlook- of Hotmail-adres'] },
        { type: 'p', text: 'Microsoft stuurt u daarbij misschien een code per sms of e-mail. Typ die zelf in de app. Dat is in orde: u bent zelf bezig met aanmelden.' },
        { type: 'ok', text: 'uw e-mailadres in de lijst van de app staat.' },
        { type: 'tip', text: 'Zet ook de back-up aan: tik in de app op de drie streepjes of het tandwiel › Instellingen › ‘Back-up in de cloud’ (Android) of ‘iCloud-back-up’ (iPhone). Dan neemt u de app mee naar een nieuwe gsm.' },
      ],
    },
    {
      title: 'Zet het tweede slot aan',
      blocks: [],
      byChoice: {
        gmail: [
          { type: 'p', text: 'Staat er al dat de verificatie in 2 stappen aanstaat? Dan hebt u al een tweede slot. U hoeft in deze stap niets te doen.' },
          { type: 'p', text: 'Staat ze nog uit? Tik op ‘Verificatie in 2 stappen aanzetten’ en volg de stappen. Google vraagt uw gsm-nummer en stuurt een code per sms. Typ die code zelf in: u bent zelf bezig.' },
          { type: 'p', text: 'Daarna gebruikt Google meestal een melding op uw gsm: ‘Probeer je in te loggen?’ Dat werkt via de Gmail- of Google-app die al op uw gsm staat. U hoeft geen extra app te installeren.' },
          { type: 'ok', text: 'er staat dat de verificatie in 2 stappen aanstaat.' },
        ],
        outlook: [
          { type: 'p', text: 'Ga terug naar de pagina van Microsoft. Staat er bij ‘Verificatie in twee stappen’ al dat ze aanstaat? Dan hoeft u niets aan te zetten. Lees wel de waarschuwing over sms hieronder.' },
          { type: 'p', text: 'Staat ze nog uit? Tik bij ‘Verificatie in twee stappen’ op ‘Inschakelen’ en volg de stappen.' },
          { type: 'p', text: 'Vraagt Microsoft hoe u wilt bevestigen? Kies de app Microsoft Authenticator. Gebruikt u die app niet? Kies dan een tweede e-mailadres van uzelf.' },
          { type: 'warn', text: 'Kies geen sms, ook als die keuze er nog staat. Microsoft stopt stap voor stap met codes via sms. Kreeg u uw codes tot nu toe via sms? Voeg dan nu de app of een tweede e-mailadres toe, zodat u later niet buitengesloten raakt.' },
          { type: 'tip', text: 'Toont Microsoft een vierkante code om te scannen? Dat lukt niet met de gsm waarop u ze ziet. Open de pagina dan op een computer of tablet. Tik in de app op + › Persoonlijk account › ‘Een QR-code scannen’.' },
          { type: 'ok', text: 'er bij ‘Verificatie in twee stappen’ staat dat ze aanstaat.' },
        ],
        icloud: [
          { type: 'p', text: 'Staat het nog uit? Tik op ‘Twee-factor-authenticatie’ › ‘Ga door’ en volg de stappen. Apple vraagt een telefoonnummer en stuurt een code: typ die zelf in.' },
          { type: 'ok', text: 'bij ‘Twee-factor-authenticatie’ het woord ‘Aan’ staat.' },
        ],
        andere: [
          { type: 'p', text: 'Staat er al dat het tweede slot aanstaat? Dan hoeft u in deze stap niets te doen.' },
          { type: 'p', text: 'U zet het aan op de website van uw e-maildienst, op de pagina die u in de eerste stap zocht. Elke website doet het een beetje anders, maar meestal gaat het zo:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Klik op de knop om de tweestapsverificatie aan te zetten. Moet u eerst uw wachtwoord typen? Dat is in orde: u hebt de pagina zelf geopend.',
              'Kies hoe u een code wilt krijgen. Een sms naar uw eigen gsm-nummer is het eenvoudigst.',
              'U krijgt meteen een code om het te proberen. Typ die zelf over op de website.',
              'Toont de website reservecodes? Schrijf ze meteen over. U bewaart ze straks in uw envelop.',
            ],
          },
          { type: 'p', text: 'Vindt u nergens zo’n knop? Niet elke e-maildienst heeft een tweede slot. Zorg dan zeker voor een lang wachtwoord dat u nergens anders gebruikt (opdracht ‘Geef uw e-mail een uniek wachtwoord’), en ga verder.' },
          { type: 'ok', text: 'er staat dat de verificatie aanstaat.' },
        ],
      },
    },
    {
      title: 'Bewaar uw reservecodes op papier',
      blocks: [
        { type: 'p', text: 'Doe dit nu meteen. Reservecodes zijn eenmalige sleutels, voor als uw gsm kwijt of stuk is. Zonder die codes kunt u uzelf buitensluiten.' },
      ],
      byChoice: {
        gmail: [
          { type: 'path', drawn: true, items: ['Open de Gmail-app', 'Tik rechtsboven op uw foto of letter', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Verificatie in 2 stappen', 'Back-upcodes'] },
          { type: 'p', text: 'Staat ‘Verificatie in 2 stappen’ nog open op uw scherm? Dan hoeft u daar alleen ‘Back-upcodes’ te zoeken.' },
          { type: 'p', text: 'Tik op ‘Codes ophalen’ of iets dat daarop lijkt. U krijgt 10 codes van 8 cijfers. U hebt ze alle 10 nodig: elke code werkt maar één keer. Gebruikt u er ooit een? Streep ze dan door.' },
          ...CODES_BEWAREN,
        ],
        outlook: [
          { type: 'p', text: 'Bij Microsoft is dat één lange herstelcode. Kreeg u ze te zien bij het aanzetten? Dan hebt u ze al. Zo niet, dan maakt u er een:' },
          { type: 'path', items: ['Beheren hoe ik me aanmeld', 'Schuif naar beneden tot ‘Herstelcode’', 'Een nieuwe code genereren'] },
          { type: 'p', text: 'Schrijf er de datum bij. Maakt u later een nieuwe? Dan werkt de oude niet meer, en mag dat papier weg.' },
          ...CODES_BEWAREN,
        ],
        icloud: [{ type: 'p', text: 'Bij Apple krijgt u geen reservecodes. Uw reservesleutels zijn daar een tweede vertrouwd telefoonnummer en een herstelcontact. Die stelt u in bij de opdracht ‘Controleer uw Apple- of Google-account’. Ga hier gewoon verder.' }],
        andere: [{ type: 'p', text: 'Kreeg u bij het aanzetten reservecodes of een herstelcode? Niet elke e-maildienst geeft ze. Kreeg u er geen? Ga dan verder.' }, ...CODES_BEWAREN],
      },
    },
    {
      title: 'Zo bevestigt u voortaan een aanmelding',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Meldt u zich aan op een nieuw toestel, of na een tijd opnieuw? Dan typt u eerst uw wachtwoord. Daarna vraagt uw gsm of u het bent.' },
        { type: 'warn', text: 'Tik alleen op ‘Ja’ of ‘Goedkeuren’ als u zich op dat moment zelf aanmeldt. Kreeg u die vraag terwijl u niets deed? Tik op ‘Nee’ en verander uw wachtwoord: iemand kent het.' },
        { type: 'warn', text: 'Krijgt u een code? Geef die nooit door aan iemand anders, ook niet aan iemand die zegt dat hij van Google, Microsoft of de bank is.' },
      ],
      byChoice: {
        gmail: [{ type: 'p', text: 'Uw gsm toont ‘Probeer je in te loggen?’, met het toestel en de plaats. Soms toont het scherm waar u zich aanmeldt een getal: tik dan op uw gsm op datzelfde getal.' }],
        outlook: [{ type: 'p', text: 'Uw gsm toont ‘Aanmelding goedkeuren?’. Het scherm waar u zich aanmeldt, toont een getal van twee cijfers. Typ dat getal in de app op uw gsm. Zo weet Microsoft zeker dat de persoon die zich aanmeldt en de persoon met de gsm dezelfde zijn.' }, { type: 'p', text: 'Koos u een tweede e-mailadres in plaats van de app? Dan krijgt u daar een code. Die typt u zelf over op de pagina waar u zich aanmeldt.' }],
        icloud: [{ type: 'p', text: 'Uw andere Apple-toestellen tonen ‘Inloggen met Apple Account gevraagd’ en daarna een code van 6 cijfers. Die typt u zelf over op het nieuwe toestel.' }],
        andere: [{ type: 'p', text: 'U krijgt een code per sms. Die typt u zelf over op de pagina waar u zich aanmeldt.' }],
      },
    },
    {
      title: 'Vraagt uw gsm om een ‘toegangssleutel’ te maken?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Google, Apple en Microsoft stellen soms voor om een toegangssleutel te maken. Andere woorden zijn ‘passkey’ en, bij Microsoft, ‘wachtwoordsleutel’. Daarmee meldt u zich aan met uw vinger, uw gezicht of uw schermcode, zonder wachtwoord.' },
        { type: 'p', text: 'Mag u ja zeggen? Ja, op uw eigen gsm. Een toegangssleutel werkt niet op een valse website. Zo kan een oplichter hem niet van u afnemen.' },
        { type: 'warn', text: 'Maak er geen op een toestel van iemand anders, of op een toestel waarvan iemand anders de code kent. Wie dat toestel kan openen, kan dan ook in uw account.' },
        { type: 'tip', text: 'Het hoeft niet. Krijgt u de vraag niet, of wilt u het liever niet? Ga dan gewoon verder.' },
      ],
    },
  ],
  doneTitle: 'Uw e-mail heeft nu twee sloten',
  doneText: [
    'Op uw eigen gsm verandert er niets.',
    'Op een nieuw toestel typt u uw wachtwoord. Daarna vraagt uw gsm of u het bent. U tikt alleen op ‘Ja’ als u zich op dat moment zelf aanmeldt.',
    'Kreeg u die vraag terwijl u zelf niets deed? Tik op ‘Nee’ en verander uw wachtwoord. Iemand anders kent het.',
    'Gsm kwijt? Gebruik een reservecode uit uw envelop.',
  ],
  checkedOn: null,
};

export const emailControle: Mission = {
  id: 'email-controle',
  room: 'voordeur',
  title: 'Kijk wie er in uw e-mail kan',
  minutes: 15,
  why: [
    'Wie ooit in uw e-mail binnenraakte, kan stil blijven meekijken: via een oud toestel, een app die u ooit toegang gaf, of een regel die uw mails ongemerkt doorstuurt.',
    'Dat ziet u niet als u gewoon mailt. Daarom kijkt u het één keer rustig na.',
  ],
  changes: [
    'Toestellen en apps die u niet kent, worden afgemeld. Op uw eigen toestellen blijft u aangemeld.',
    'Uw mails gaan nergens anders meer naartoe.',
  ],
  needs: ['Uw gsm', 'Voor één stap bij Gmail: een computer of tablet. Hebt u die niet? Dan slaat u die stap over.'],
  choose: { question: 'Welk e-mailadres gebruikt u het meest?', options: MAIL_PROVIDERS },
  steps: [
    {
      title: 'Bekijk waar u aangemeld bent',
      blocks: [
        { type: 'p', text: 'U ziet een lijst met toestellen en plaatsen waar iemand met uw account aangemeld is. Kijk of u ze allemaal herkent: uw gsm, uw tablet, uw computer.' },
        { type: 'p', text: 'Staat er een toestel dat u niet kent, of een oude gsm die u niet meer hebt? Tik erop en kies ‘Afmelden’ of ‘Verwijderen’.' },
        { type: 'tip', text: 'De plaats klopt niet altijd precies. Brussel in plaats van uw eigen gemeente is normaal: dat is waar uw internetprovider zit.' },
      ],
      byChoice: {
        gmail: [{ type: 'path', drawn: true, items: ['Open de Gmail-app', 'Tik rechtsboven op uw foto of letter', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Je apparaten', 'Alle apparaten beheren'] }],
        outlook: [
          { type: 'link', label: 'Open de lijst met toestellen bij Microsoft', href: 'https://account.microsoft.com/devices' },
          { type: 'p', text: 'Meld u aan als Microsoft dat vraagt. Krijgt u een code om te bevestigen dat u het bent? Typ die zelf in: u hebt de pagina zelf geopend.' },
          { type: 'p', text: 'Kijk daarna ook bij de aanmeldingen van de laatste weken:' },
          { type: 'link', label: 'Open uw recente aanmeldingen', href: 'https://account.live.com/Activity' },
        ],
        icloud: [{ type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Schuif naar beneden: uw toestellen'] }],
        andere: [{ type: 'p', text: 'Meld u aan op de website van uw e-maildienst (typ het adres zelf) en zoek naar ‘toestellen’, ‘sessies’ of ‘activiteit’. Niet elke dienst toont dit. Vindt u het niet? Ga dan verder.' }],
      },
    },
    {
      title: 'Worden uw mails doorgestuurd?',
      blocks: [
        { type: 'p', text: 'Een oplichter die even in uw mail zat, stelt soms in dat al uw mails ook naar hem gaan. Of hij maakt een regel die mails van uw bank meteen weggooit. Dat ziet u alleen in de instellingen.' },
        { type: 'p', text: 'Staat er bij ‘Doorsturen’ een adres dat u niet kent, of een regel die u niet zelf maakte? Zet het uit en verwijder het.' },
      ],
      byChoice: {
        gmail: [
          { type: 'p', text: 'Dit kan alleen op een computer of tablet, op gmail.com in de browser. Geen computer? Tik op ‘Gelukt, volgende’ en vraag het later aan iemand die u vertrouwt.' },
          { type: 'path', items: ['Ga naar gmail.com en meld u aan', 'Tandwiel (rechtsboven)', 'Alle instellingen bekijken', 'Tabblad ‘Doorsturen en POP/IMAP’'] },
          { type: 'path', items: ['Tabblad ‘Filters en geblokkeerde adressen’'] },
        ],
        outlook: [
          { type: 'p', text: 'Op outlook.com in de browser, of in de Outlook-app:' },
          { type: 'path', items: ['Ga naar outlook.com en meld u aan', 'Tandwiel (rechtsboven)', 'E-mail', 'Doorsturen'] },
          { type: 'path', items: ['E-mail', 'Regels'] },
        ],
        icloud: [
          { type: 'p', text: 'Dit kan op icloud.com/mail, op een computer of tablet:' },
          { type: 'path', items: ['Ga naar icloud.com/mail en meld u aan', 'Tandwiel', 'Instellingen', 'Doorsturen', 'Regels'] },
        ],
        andere: [{ type: 'p', text: 'Zoek in de instellingen van uw mail naar ‘doorsturen’, ‘regels’ of ‘filters’.' }],
      },
    },
    {
      title: 'Welke apps mogen in uw account?',
      blocks: [
        { type: 'p', text: 'Misschien gaf u een app of website ooit toegang tot uw account. Dat gebeurt bijvoorbeeld als u ergens koos voor ‘Inloggen met Google’. U bekijkt nu welke dat zijn.' },
        { type: 'p', text: 'Kent u een app of website niet, of gebruikt u ze niet meer? Haal de toegang dan weg. Met uw mails gebeurt er niets.' },
        { type: 'p', text: 'Gebruikt u ze nog? Laat ze dan staan. Zonder die toegang kunt u zich er misschien niet meer aanmelden.' },
      ],
      byChoice: {
        gmail: [
          { type: 'path', drawn: { inside: true }, items: ['Je Google-account beheren', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Je koppelingen met apps en services van derden', 'Alle koppelingen bekijken'] },
          { type: 'p', text: 'Tik op een naam die u niet kent, en dan op ‘Details bekijken’. Daar staat de knop om te stoppen. Die heet ‘Toegang intrekken’, ‘Koppeling verwijderen’ of ‘Inloggen met Google niet meer gebruiken’. Tik daarna op ‘Bevestigen’.' },
          { type: 'tip', text: 'Ziet u iOS, macOS of de naam van uw mailapp in de lijst? Laat die staan als u daarmee uw mails leest. Anders komen ze daar niet meer binnen.' },
          { type: 'ok', text: 'u elke naam in de lijst kent, of als de lijst leeg is.' },
        ],
        outlook: [
          { type: 'link', label: 'Open de apps met toegang', href: 'https://account.live.com/consent/Manage' },
          { type: 'p', text: 'Meld u aan als Microsoft dat vraagt. U ziet een lijst met apps en websites. Tik op een naam die u niet kent, en zoek daar de knop om de toegang te verwijderen.' },
          { type: 'ok', text: 'u elke naam in de lijst kent, of als de lijst leeg is.' },
        ],
        icloud: [
          { type: 'path', items: ['Instellingen', 'Tik bovenaan op uw naam', 'Log in met Apple (oudere iOS: eerst ‘Inloggen en beveiliging’)'] },
          { type: 'p', text: 'Tik op een naam die u niet kent, en dan op ‘Verwijder’. Volg de stappen op uw scherm om te bevestigen.' },
          { type: 'ok', text: 'u elke naam in de lijst kent, of als de lijst leeg is.' },
        ],
        andere: [
          { type: 'p', text: 'Meld u aan op de website van uw e-maildienst. Zoek in de instellingen naar ‘apps’, ‘toegang’ of ‘gekoppelde accounts’. Staat er iets bij dat u niet kent? Haal de toegang weg.' },
          { type: 'p', text: 'Niet elke e-maildienst toont dit. Vindt u het niet? Ga dan verder.' },
        ],
      },
    },
    {
      title: 'Doe de beveiligingscheck van Google',
      only: ['gmail'],
      blocks: [
        { type: 'p', text: 'Google zet alles nog eens op een rij en toont met een geel of rood teken wat beter kan. Volg de stappen die Google voorstelt.' },
        { type: 'link', label: 'Open de beveiligingscheck', href: 'https://myaccount.google.com/security-checkup' },
        { type: 'ok', text: 'u overal een groen vinkje ziet.' },
      ],
    },
    {
      title: 'Vond u iets wat niet klopt?',
      blocks: [
        { type: 'p', text: 'Zag u een toestel, een doorstuuradres of een regel die u niet kent? Dan was er waarschijnlijk iemand in uw mail. Doe dan meteen:' },
        { type: 'list', items: ['Verander uw wachtwoord (opdracht ‘Geef uw e-mail een uniek wachtwoord’).', 'Zet het tweede slot aan, als dat nog niet zo is.', 'Kijk in uw verzonden mails of er iets in uw naam verstuurd is, en waarschuw die mensen.'] },
        { type: 'link', label: 'Er ging iets mis: wat nu?', href: '#/hulp' },
        { type: 'ok', text: 'u alle toestellen, adressen en apps herkent.' },
      ],
    },
  ],
  doneTitle: 'Alleen u kunt nog in uw e-mail',
  doneText: [
    'Kijk één keer per jaar opnieuw wie er in uw e-mail kan. U vindt deze opdracht terug in de Voordeur.',
    'Krijgt u een melding van uw e-maildienst over een aanmelding die u niet herkent? Doe dan dit:',
    '1. Tik niet op de link in die melding: ook zo’n melding kan vals zijn. Open zelf de app of website van uw e-mail.',
    '2. Verander daar meteen uw wachtwoord.',
    '3. Doe daarna deze opdracht opnieuw: kijk naar toestellen, doorsturen en apps.',
  ],
  checkedOn: null,
};

/** What the phone asks when the SIM PIN goes on. Comes after the way to that setting. */
const SIMPINCODE: Block[] = [
  { type: 'p', text: 'Uw gsm vraagt nu de huidige pincode. Die staat op het plastic kaartje. Is het een makkelijke code? In de volgende stap kiest u een eigen code.' },
  { type: 'p', text: 'Schrijf de pincode én de PUK-code meteen in uw wachtwoordboekje, op de bladzijde ‘Gsm’. Schrijf erbij waarvoor elke code is: scherm, simkaart of PUK.' },
  { type: 'p', text: 'Zet uw gsm nu nog eens uit en weer aan, zoals in de vorige stap.' },
  { type: 'ok', text: 'uw gsm na die herstart de SIM-pincode vraagt, en de pincode en de PUK-code in uw boekje staan.' },
];

const SIM_NIET_GEVONDEN: Block = { type: 'p', text: 'Vindt u zo niets? Kijk dan in Instellingen onder ‘Beveiliging en privacy’. Het zit daar vaak achter een regel die met ‘Meer’ begint.' };

/** The way to the lock of the simkaart, on Android. `last`: what to do there. */
const simSlot = (last: string): Block[] => [
  {
    type: 'list',
    ordered: true,
    items: [
      'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: simkaart.',
      'Tik op de regel over het vergrendelen van uw simkaart. Die heet bijvoorbeeld ‘Simkaart vergrendelen’, ‘Simkaartvergrendeling’ of ‘Vergrendeling simkaart instellen’.',
      'Ziet u alleen ‘Simkaarten’? Dat is iets anders. Typ dan gewoon: sim. Tik op ‘Simlock’.',
      last,
    ],
  },
  SIM_NIET_GEVONDEN,
];

const ESIM: Block = { type: 'p', text: 'Hebt u een eSIM (geen kaartje in uw gsm)? Dan staat Simpincode soms onder de naam van uw abonnement in Mobiel netwerk.' };

/** What the phone asks when the pincode changes. */
const NIEUWE_PINCODE: Block[] = [
  { type: 'p', text: 'Uw gsm vraagt eerst de oude pincode, en dan twee keer de nieuwe. Typ rustig: na drie keer een foute oude code is uw simkaart geblokkeerd.' },
  { type: 'p', text: 'Gelukt? Streep de oude pincode door, in uw boekje en op het plastic kaartje. Gooi dat kaartje niet weg: de PUK-code hebt u nog nodig.' },
  { type: 'ok', text: 'uw gsm de nieuwe pincode aanvaardt, en ze in uw boekje staat.' },
];

/** After the restart of step 1. */
const NA_DE_HERSTART: Block[] = [
  { type: 'p', text: 'Open daarna De Huisbewaarder weer, zoals u altijd doet, of typ dehuisbewaarder.be in uw browser. Ziet u ‘U was hiermee bezig’? Tik daar op ‘Verder’: u gaat verder waar u was.' },
  { type: 'p', text: 'Vroeg uw gsm, nog voor uw gewone code, een ‘SIM-pincode’ of ‘PIN’? Dan hebt u er al een. Schrijf ze nu in uw boekje, op de bladzijde ‘Gsm’, samen met de PUK-code. Ga daarna naar stap 3.' },
  { type: 'p', text: 'Vroeg hij niets? Dan zet u de pincode aan in de volgende stap.' },
];

export const gsmNummer: Mission = {
  id: 'gsm-nummer',
  room: 'voordeur',
  title: 'Bescherm uw gsm-nummer',
  minutes: 15,
  why: [
    'Uw gsm-nummer krijgt codes van uw bank, uw e-mail en WhatsApp. Daarom proberen oplichters soms uw nummer over te zetten naar hun eigen simkaart. Dat heet een ‘simswap’.',
    'Is uw gsm gestolen, en heeft uw simkaart geen pincode? Dan kan de dief de simkaart in een andere gsm steken, en daar uw sms-codes ontvangen.',
  ],
  changes: [
    'Start uw gsm opnieuw op, dan vraagt hij eerst de pincode van uw simkaart. Dat is een andere code dan die van uw scherm.',
    'Zolang u die pincode niet intypt, kan niemand u bellen. Soms start uw gsm ’s nachts opnieuw op, na een update. Kijk dus ’s morgens even naar uw gsm.',
    'Uw voicemail en uw klantenaccount bij uw provider krijgen een eigen code of wachtwoord.',
  ],
  needs: ['Uw gsm', 'Het plastic kaartje waar uw simkaart in zat, met de pincode en de PUK-code. Misschien zit het al in uw envelop.', 'Uw wachtwoordboekje'],
  steps: [
    {
      title: 'Heeft uw simkaart al een pincode?',
      skips: [{ label: 'Ik heb er al een: naar stap 3', steps: 2 }, { label: 'Ik heb de codes nog niet', steps: 3, later: true }],
      blocks: [
        { type: 'p', text: 'Neem eerst het plastic kaartje van uw simkaart erbij. Daarop staan de pincode en de PUK-code. Hebt u geen kaartje, bijvoorbeeld omdat u een eSIM hebt? Vraag de codes dan eerst aan uw provider, bijvoorbeeld Proximus of Telenet.' },
        { type: 'p', text: 'Hebt u de codes nog niet? Sla de eerste drie stappen dan over. Op het einde komt u hier terug.' },
        { type: 'warn', text: 'Raad de pincode nooit. Na drie foute pogingen is uw simkaart geblokkeerd.' },
        { type: 'p', text: 'Hebt u de codes? Zet uw gsm dan eens uit en weer aan. Lees eerst alles.' },
        { type: 'home-icon' },
      ],
      // iPhone: support.apple.com/nl-be/118259. Android: Pixel uses volume up, Samsung volume down (androidworld.nl, samsung.com/be). Read on 29 December 2026.
      ios: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Houd de zijknop en een volumeknop samen ingedrukt, tot er een schuif verschijnt. Heeft uw iPhone een ronde knop onderaan? Houd dan alleen de zijknop ingedrukt.',
            'Versleep de schuif, en wacht een halve minuut.',
            'Houd de zijknop ingedrukt tot u het appeltje ziet.',
          ],
        },
        ...NA_DE_HERSTART,
      ],
      android: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Houd de zijknop een paar seconden ingedrukt. Opent er iets anders, zoals een assistent? Houd dan de zijknop samen met een volumeknop ingedrukt.',
            'Kies ‘Opnieuw opstarten’, of iets dat daarop lijkt.',
          ],
        },
        ...NA_DE_HERSTART,
      ],
    },
    {
      title: 'Zet de pincode van uw simkaart aan',
      // Without the lock, the pincode can't be changed either.
      skips: [{ steps: 2, later: true }],
      blocks: [],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Mobiel netwerk', 'Simpincode', 'Simpincode: aan'] },
        ESIM,
        ...SIMPINCODE,
      ],
      android: [...simSlot('Zet daar het slot van uw simkaart aan.'), ...SIMPINCODE],
    },
    {
      // Robbe, 29 December 2026: many simkaarten come with an easy pincode. Mobile Vikings: 1111 by default (support.vikingco.com).
      // BASE: not '1111' or your year of birth (base.be). 'Wijzig pincode' and 'Pin simkaart wijzigen': kpn.com, ben.nl. 'Pincode van simkaart wijzigen': Android itself.
      title: 'Is de pincode van uw simkaart makkelijk te raden?',
      skips: [{ label: 'Mijn pincode is al goed' }],
      blocks: [
        { type: 'p', text: 'Een nieuwe simkaart heeft vaak een makkelijke pincode, zoals 0000, 1111 of 1234. Een dief probeert die eerst.' },
        { type: 'p', text: 'Hebt u zo’n code? Kies dan nu een eigen code van 4 cijfers. Is uw pincode niet makkelijk te raden? Dan mag u ze houden, en slaat u deze stap over.' },
        { type: 'warn', text: 'Niet: uw geboortejaar, uw huisnummer, of een code die u al gebruikt voor uw scherm, uw bankkaart of itsme.' },
        { type: 'p', text: 'Schrijf de nieuwe code eerst in uw wachtwoordboekje, op de bladzijde ‘Gsm’. Zet erbij: simkaart.' },
      ],
      ios: [{ type: 'path', drawn: true, items: ['Instellingen', 'Mobiel netwerk', 'Simpincode', 'Wijzig pincode'] }, ESIM, ...NIEUWE_PINCODE],
      // 'sim' finds the line itself on a OnePlus ('Pincode voor simkaart wijzigen', Robbe's phone, 29 December 2026), and 'Simlock' on standard Android.
      android: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: sim.',
            'Tik op de regel over het wijzigen van de pincode. Die heet bijvoorbeeld ‘Pincode voor simkaart wijzigen’ of ‘Pin simkaart wijzigen’. Soms moet u er daarna nog eens op tikken.',
            'Ziet u die regel niet? Tik dan op ‘Simlock’, of op de regel over het vergrendelen van uw simkaart. Daar staat ze ook.',
          ],
        },
        SIM_NIET_GEVONDEN,
        ...NIEUWE_PINCODE,
      ],
    },
    {
      title: 'Geef uw voicemail een code',
      blocks: [
        { type: 'p', text: 'Open de app Telefoon, en bel uw eigen voicemail: houd op het toetsenbord de 1 ingedrukt. In het keuzemenu kunt u bij de meeste providers een eigen code kiezen.' },
        { type: 'tip', text: 'Vindt u het niet? Zoek op de website van uw provider naar ‘voicemail code’, of vraag het in de winkel.' },
        { type: 'p', text: 'Waarom? Sommige diensten bellen een code in plaats van ze te sms’en. Zonder code op uw voicemail kan een oplichter die code soms beluisteren.' },
        { type: 'ok', text: 'uw voicemail een eigen code heeft, en die in uw boekje staat.' },
      ],
    },
    {
      title: 'Uw klantenaccount bij uw provider',
      blocks: [
        { type: 'p', text: 'Bij Proximus, Telenet, BASE, Orange, Mobile Vikings, Scarlet of een andere provider hebt u een klantenaccount, in een app of op de website. Wie daar binnen kan, kan soms een nieuwe simkaart op uw nummer bestellen.' },
        { type: 'path', items: ['Open de app of website van uw provider (typ het adres zelf)', 'Meld u aan', 'Zoek ‘Mijn profiel’, ‘Instellingen’ of ‘Beveiliging’', 'Geef het een uniek wachtwoord, en zet een tweede slot aan als dat kan'] },
        { type: 'tip', text: 'Hebt u geen klantenaccount? Dan hoeft u er nu geen te maken. Ga verder.' },
      ],
    },
    {
      title: 'Herken een simswap',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Heeft uw gsm plots geen bereik meer (‘Geen service’), terwijl anderen in de buurt wel bereik hebben? Of krijgt u een sms dat uw simkaart vervangen is, terwijl u niets vroeg?' },
        { type: 'p', text: 'Bel dan meteen uw provider met een andere telefoon. Bel daarna Fraudstop: 078 170 170.' },
        { type: 'p', text: 'Het nummer van uw provider staat op uw noodkaart. Koos u uw provider nog niet? Doe het dan hier:' },
        { type: 'provider-form' },
        { type: 'warn', text: 'Geef nooit een code door aan iemand die zegt dat hij van uw provider is. Uw provider vraagt nooit om een code uit een sms.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm-nummer is beter beschermd',
  doneText: [
    'Na het opnieuw opstarten vraagt uw gsm de pincode van uw simkaart. Typ ze zorgvuldig: na drie foute pogingen hebt u de PUK-code nodig.',
    'Geen bereik meer zonder reden? Bel uw provider met een andere telefoon. Het nummer staat op uw noodkaart.',
  ],
  checkedOn: null,
};

export const hoofdaccount: Mission = {
  id: 'hoofdaccount',
  room: 'voordeur',
  title: 'Controleer uw Apple- of Google-account',
  minutes: 15,
  why: [
    'Uw gsm is gekoppeld aan een account: een Apple-account bij een iPhone, een Google-account bij een Android-gsm.',
    'Daarin zitten uw foto’s, contacten, back-ups en vaak ook uw wachtwoorden. Het is dus net zo belangrijk als uw e-mail.',
  ],
  changes: ['In uw dagelijks gebruik verandert er niets. U ziet wie en wat er toegang heeft, en u ruimt op wat niet klopt.'],
  needs: ['Uw gsm', 'Het wachtwoord van uw Apple- of Google-account'],
  steps: [
    {
      title: 'Kent u het wachtwoord van dit account?',
      blocks: [
        { type: 'p', text: 'Veel mensen kennen het wachtwoord van hun Apple- of Google-account niet meer: het werd ooit in de winkel ingesteld. U hebt het nodig als uw gsm kwijt is, of als u een nieuwe koopt.' },
        { type: 'p', text: 'Weet u het niet meer? Verander het dan nu, terwijl uw gsm nog werkt. Schrijf het nieuwe eerst op, en typ het daarna over.' },
        { type: 'p', text: 'Zet het in uw wachtwoordboekje, op de bladzijde ‘Apple’ of ‘Gmail’. Het wachtwoord van uw Google-account is hetzelfde als dat van uw Gmail.' },
      ],
      ios: [{ type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging', 'Wijzig wachtwoord'] }, { type: 'p', text: 'Uw iPhone vraagt daarbij alleen de code van uw iPhone.' }],
      android: [{ type: 'path', drawn: true, items: ['Instellingen', 'Google (soms: ‘Google services’)', 'Tik bovenaan op uw naam', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Wachtwoord'] }, { type: 'p', text: 'Google vraagt eerst uw huidige wachtwoord. Kent u het niet meer? Tik dan op ‘Wachtwoord vergeten?’ of ‘Probeer het op een andere manier’. Lukt dat niet? Meld u op deze gsm niet af, en vraag hulp aan iemand die u vertrouwt.' }],
    },
    {
      title: 'Kijk naar uw toestellen',
      blocks: [{ type: 'p', text: 'U ziet alle toestellen die met dit account verbonden zijn. Staat er een toestel dat u niet kent, of een oude gsm of tablet die u niet meer hebt? Tik erop en verwijder het.' }],
      ios: [{ type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Schuif naar beneden: uw toestellen'] }],
      android: [{ type: 'path', drawn: true, items: ['Instellingen', 'Google (soms: ‘Google services’)', 'Tik bovenaan op uw naam', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Je apparaten', 'Alle apparaten beheren'] }],
    },
    {
      title: 'Wie ziet wat van u?',
      blocks: [{ type: 'p', text: 'Kijk met wie u iets deelt: uw locatie, foto’s, agenda of wachtwoorden. Stop wat u niet meer wilt delen.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Privacy en beveiliging', 'Veiligheidscontrole', 'Beheer delen en toegang'] },
        { type: 'p', text: 'Uw iPhone toont stap voor stap met wie u wat deelt. U kunt per persoon of per app kiezen om te stoppen.' },
      ],
      android: [
        { type: 'link', label: 'Open de beveiligingscheck van Google', href: 'https://myaccount.google.com/security-checkup' },
        { type: 'p', text: 'Google toont met een geel of rood teken wat beter kan. Volg de stappen die Google voorstelt.' },
      ],
    },
    {
      title: 'Kloppen uw herstelgegevens?',
      blocks: [
        { type: 'p', text: 'Uw herstelgegevens zijn uw weg terug, als u ooit uw wachtwoord vergeet. Kijk of uw gsm-nummer en eventueel een tweede e-mailadres kloppen.' },
        { type: 'p', text: 'Een nummer dat u niet meer hebt? Voeg eerst het nieuwe toe, en verwijder pas daarna het oude. U krijgt een code op het nieuwe nummer: die typt u zelf in.' },
      ],
      ios: [{ type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging', 'Twee-factor-authenticatie'] }, { type: 'p', text: 'Onder de lijst met uw toestellen ziet u uw vertrouwde telefoonnummers. Kloppen ze nog?' }],
      android: [{ type: 'path', drawn: true, items: ['Instellingen', 'Google (soms: ‘Google services’)', 'Tik bovenaan op uw naam', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Inloggen bij Google', 'Hersteltelefoonnummer of Herstelmailadres'] }],
    },
    {
      title: 'Een herstelcontact (iPhone)',
      blocks: [
        { type: 'p', text: 'Op een iPhone kunt u iemand die u vertrouwt aanduiden als herstelcontact. Raakt u ooit buitengesloten, dan kan die persoon u een code geven om weer binnen te raken. Die persoon ziet niets van uw gegevens.' },
      ],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging', 'Herstelcontacten (oudere iOS: ‘Accountherstel’)', 'Voeg herstelcontact toe'] },
        { type: 'p', text: 'De andere persoon moet ook een iPhone hebben. Hij of zij krijgt een bericht en moet het aanvaarden.' },
      ],
      android: [{ type: 'p', text: 'Op een Android-gsm bestaat dit niet. Uw herstelgegevens uit de vorige stap zijn genoeg.' }],
    },
    {
      title: 'Klaar?',
      blocks: [{ type: 'ok', text: 'u het wachtwoord van uw account kent (of in uw boekje hebt), alle toestellen herkent en uw herstelgegevens kloppen.' }],
    },
  ],
  doneTitle: 'Uw hoofdaccount is nagekeken',
  doneText: ['Kijk uw Apple- of Google-account één keer per jaar opnieuw na, en altijd als u een nieuwe gsm koopt of een oude weggeeft. U vindt deze opdracht terug in de Voordeur.'],
  checkedOn: null,
};

export const lekken: Mission = {
  id: 'lekken',
  room: 'voordeur',
  title: 'Is uw e-mailadres gelekt?',
  minutes: 15,
  why: [
    'Websites worden soms gehackt. Dan komen e-mailadressen en wachtwoorden op straat, en proberen oplichters die overal uit.',
    'Dat overkomt bijna iedereen: het is niet uw schuld. Wat telt, is dat een gelekt wachtwoord nergens meer werkt.',
  ],
  changes: ['U weet of uw adres in een lek zat.', 'Wachtwoorden die gelekt zijn, vervangt u door nieuwe.'],
  needs: ['Uw gsm', 'Uw e-mailadres', 'Uw wachtwoordboekje'],
  steps: [
    {
      title: 'Controleer uw adres',
      blocks: [
        { type: 'p', text: 'De website ‘Have I Been Pwned’ houdt bij welke adressen in een lek zaten. Ze is gratis, wereldwijd bekend en betrouwbaar. Ze is wel in het Engels.' },
        { type: 'link', label: 'Open haveibeenpwned.com', href: 'https://haveibeenpwned.com' },
        { type: 'path', items: ['Typ uw e-mailadres in het grote vak', 'Tik op ‘Check’'] },
        { type: 'list', items: ['Groen, ‘Good news — no pwnage found’: uw adres is in geen enkel bekend lek gevonden.', 'Rood, ‘Oh no — pwned!’: uw adres zat in een lek. Schuif naar beneden: u ziet welke websites, en wat er gelekt is.'] },
        { type: 'warn', text: 'Typ daar nooit een wachtwoord. Alleen uw e-mailadres.' },
      ],
    },
    {
      title: 'Laat uw gsm uw wachtwoorden nakijken',
      blocks: [{ type: 'p', text: 'Bewaart uw gsm uw wachtwoorden? Dan zegt hij ook welke gelekt zijn, of welke u op meerdere plaatsen gebruikt. Vraagt uw gsm uw code, vinger of gezicht? Dat is in orde.' }, { type: 'p', text: 'Gebruikt u een aparte wachtwoordapp? Kijk dan in die app. Veel wachtwoordapps hebben zelf zo’n controle, soms alleen als u betaalt.' }],
      ios: [{ type: 'path', drawn: true, items: ['Open de app Wachtwoorden', 'Beveiliging'] }],
      android: [
        { type: 'path', drawn: true, items: ['Open de app Wachtwoorden', 'Tik onderaan op ‘Checken’'] },
        { type: 'p', text: 'Hebt u die app nog niet? Ze is gratis. In de Play Store heet ze ‘Google Wachtwoordmanager’:' },
        ...GOOGLE_PASSWORDS,
      ],
    },
    {
      title: 'Geef gelekte wachtwoorden een nieuw wachtwoord',
      blocks: [
        { type: 'p', text: 'Zag u in de vorige stappen een website waar uw wachtwoord gelekt is? Of een wachtwoord dat u op meerdere plaatsen gebruikt? Dan geeft u die website een nieuw wachtwoord. Uw account blijft bestaan, alleen het wachtwoord verandert.' },
        { type: 'p', text: 'In deze volgorde:' },
        { type: 'list', ordered: true, items: ['Uw e-mail, zoals in de opdracht ‘Geef uw e-mail een uniek wachtwoord’.', 'Webwinkels en websites waar uw bankkaart bewaard is.', 'De rest.'] },
        { type: 'path', items: ['Ga naar de website (typ het adres zelf)', 'Meld u aan', '‘Mijn account’ of ‘Profiel’', 'Wachtwoord wijzigen'] },
        { type: 'p', text: 'Uw gsm kan een sterk wachtwoord voor u maken. Tik op de website in het vakje voor het nieuwe wachtwoord, en gebruik het voorstel. Op een Android-gsm lukt dat in de browser Chrome. Krijgt u geen voorstel? Neem dan vier losse woorden, met streepjes ertussen.' },
        { type: 'p', text: 'Uw gsm kan ook helpen: in de wachtwoordcheck uit de vorige stap staat bij een gelekt wachtwoord vaak een knop om het te wijzigen.' },
        { type: 'tip', text: 'Uw bank: daar meldt u zich meestal aan met itsme, uw bankapp of een kaartlezer, niet met een wachtwoord. Daar hoeft u niets te veranderen.' },
        { type: 'p', text: 'Een website die u niet meer gebruikt? Dan is het beter om uw account daar te sluiten (opdracht ‘Ruim oude accounts op’, op de Zolder).' },
        { type: 'tip', text: 'Niets gevonden in de vorige stappen? Dan hoeft u niets te veranderen. Ga verder.' },
        { type: 'tip', text: 'Te veel in één keer? Doe vandaag uw e-mail en de webwinkels. De rest mag later.' },
        { type: 'ok', text: 'de websites uit de vorige stappen een nieuw wachtwoord hebben, en dat nieuwe wachtwoord in uw gsm of uw boekje staat.' },
      ],
    },
    {
      title: 'Laat u verwittigen bij een nieuw lek',
      blocks: [
        { type: 'path', items: ['Ga naar haveibeenpwned.com', 'Tik bovenaan op ‘Notify me’', 'Typ uw e-mailadres', 'Bevestig via de mail die u krijgt'] },
        { type: 'p', text: 'U krijgt dan gratis een mail als uw adres in een nieuw lek opduikt.' },
        { type: 'warn', text: 'Ook zo’n mail kan vals zijn. Klik dus niet op de link in de mail, maar open zelf haveibeenpwned.com om te kijken.' },
        { type: 'ok', text: 'u weet of uw adres gelekt is, en de belangrijkste gelekte wachtwoorden veranderd zijn.' },
      ],
    },
    {
      title: 'U krijgt een bericht: ‘Uw gegevens zijn gelekt’',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Zo’n bericht kan echt zijn: een bedrijf of een overheidsdienst moet u verwittigen als een lek gevaarlijk is voor u. Maar oplichters sturen het ook. Tik dus niet op een link in het bericht. Open zelf de website van het bedrijf of de dienst, en kijk of het lek daar ook staat.' },
        { type: 'p', text: 'Gaat het om een overheidsdienst, bijvoorbeeld de belastingen? Die stuurt een brief, of een bericht in My eBox. Typ zelf myebox.be in om dat na te kijken.' },
        { type: 'p', text: 'Is het echt? Kijk wat er gelekt is:' },
        {
          type: 'list',
          items: [
            'Uw wachtwoord: verander het daar, en overal waar u het nog gebruikt.',
            'Uw bankkaart: bel Fraudstop, 078 170 170, en kijk uw betalingen na.',
            'Uw rekeningnummer: kijk een paar maanden lang of er geen vreemde betalingen op uw rekening staan.',
            'Een kopie van uw identiteitskaart: volg de stappen achter de knop hieronder.',
            'Uw naam, adres of telefoonnummer: die kunt u niet veranderen. Verwacht wel valse berichten en telefoontjes van mensen die veel over u weten.',
          ],
        },
        { type: 'link', label: 'Er is een kopie van mijn identiteitskaart gelekt', href: '#/hulp/identiteit' },
        { type: 'tip', text: 'Nog geen bericht gekregen? Dan hoeft u nu niets te doen. U vindt deze stap later terug.' },
      ],
    },
  ],
  doneTitle: 'U weet waar u staat',
  doneText: ['Een lek is niet uw schuld. Wat telt, is dat het oude wachtwoord nergens meer werkt.'],
  checkedOn: null,
};

export const VOORDEUR: Mission[] = [wachtwoorden, emailWachtwoord, emailSlot, emailControle, hoofdaccount, gsmNummer, lekken];
