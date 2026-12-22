import type { Mission } from '../types';

/** Gemeentehuis: itsme, government sites (MyGov.be, My eBox, Mijn Burgerprofiel, MyMinfin), the eID card. */

export const itsme: Mission = {
  id: 'itsme',
  room: 'gemeentehuis',
  title: 'Uw digitale sleutel: itsme of MyGov.be',
  minutes: 10,
  why: [
    'Met een digitale sleutel bewijst u online wie u bent. In België zijn er vooral twee: itsme, en MyGov.be van de federale overheid.',
    'Wie u ertoe krijgt om iets te bevestigen met uw sleutel, kan in uw naam veel doen. Daarom zijn ze een geliefd doelwit van oplichters.',
  ],
  changes: ['U weet wat u wel en niet bevestigt.', 'U weet wat u doet als uw gsm kwijt is.'],
  needs: ['Uw gsm'],
  choose: {
    question: 'Welke digitale sleutel gebruikt u?',
    options: [
      { id: 'itsme', label: 'itsme', hint: 'Voor de overheid, uw bank, uw ziekenfonds en meer' },
      { id: 'mygov', label: 'MyGov.be', hint: 'De app van de federale overheid' },
      { id: 'beide', label: 'Allebei' },
      { id: 'geen', label: 'Geen van beide', hint: 'Ik meld me aan met mijn identiteitskaart en een kaartlezer, of nooit' },
    ],
  },
  steps: [
    {
      title: 'Wat is het verschil?',
      blocks: [
        { type: 'list', items: [
          'itsme werkt bij de overheid, maar ook bij uw bank, uw ziekenfonds, uw verzekeraar en veel andere diensten. Het werd gemaakt door Belgische banken en telecombedrijven.',
          'MyGov.be is een gratis app van de federale overheid. Sinds oktober 2025 kunt u er ook mee aanmelden bij sommige overheidswebsites, zoals My eBox, Tax-on-web, My Pension en Mijn Gezondheid. Niet bij uw bank.',
        ] },
        { type: 'p', text: 'Ze werken op dezelfde manier: op uw gsm bevestigt u met een eigen code. Op een computer scant u met de app een QR-code.' },
        { type: 'tip', text: 'De overheid raadt MyGov.be aan als extra mogelijkheid, niet om itsme te vervangen. U mag ze allebei hebben.' },
      ],
    },
    {
      title: 'Wilt u er een?',
      only: ['geen'],
      blocks: [
        { type: 'p', text: 'Dat hoeft niet. U kunt zich bij de overheid altijd blijven aanmelden met uw identiteitskaart en een kaartlezer.' },
        { type: 'p', text: 'Wilt u het makkelijker? MyGov.be is gratis en van de overheid zelf. U hebt nodig:' },
        { type: 'list', items: ['een smartphone met Android 10 of hoger, of iOS 16 of hoger;', 'om de app één keer te activeren: uw identiteitskaart met een kaartlezer en uw pincode, of itsme.'] },
        { type: 'p', text: 'Hulp nodig bij het activeren? Een digibank helpt u gratis. Bel 1700 om er een in de buurt te vinden.' },
        { type: 'link', label: 'Uitleg van de overheid over MyGov.be', href: 'https://mygov.be' },
        { type: 'tip', text: 'Installeert u ze? Lees daarna de stappen hieronder: die gelden dan ook voor u.' },
      ],
    },
    {
      title: 'Is het de echte app?',
      only: ['mygov', 'beide', 'geen'],
      blocks: [
        { type: 'p', text: 'Zoek in de App Store of de Play Store naar ‘MyGov.be’. Kijk onder de naam bij de maker: dat moet de Belgische federale overheid zijn (FOD BOSA).' },
        { type: 'warn', text: 'Installeer de app nooit via een link in een sms, mail of WhatsApp, ook niet als die zegt dat ze ‘van de overheid’ komt.' },
        { type: 'tip', text: 'Er bestaan ook andere overheidsapps met gelijkaardige namen. Kijk dus goed naar ‘MyGov.be’ en naar de maker.' },
      ],
    },
    {
      title: 'Uw code is van u alleen',
      only: ['itsme', 'mygov', 'beide'],
      blocks: [{ type: 'warn', text: 'Niemand mag uw code kennen. Uw bank, de overheid, itsme en MyGov.be vragen er nooit naar. Schrijf ze liefst nergens op. Vergeet u ze, dan activeert u de app gewoon opnieuw.' }],
      byChoice: {
        itsme: [
          { type: 'p', text: 'Uw itsme-code heeft 5 cijfers. Is ze hetzelfde als een andere code, of een makkelijke code zoals 12345 of uw geboortejaar? Verander ze:' },
          { type: 'path', items: ['Open itsme', 'Tik op uw profiel of het tandwiel', 'Beveiliging (of: Instellingen)', 'Mijn itsme-code wijzigen'] },
          { type: 'p', text: 'itsme vraagt eerst uw huidige code. Dat is in orde: u typt ze in uw eigen app.' },
        ],
        mygov: [
          { type: 'p', text: 'Bij MyGov.be koos u een eigen pincode toen u de app activeerde. Gebruik die voor niets anders, ook niet voor uw bankkaart of uw gsm.' },
        ],
        beide: [
          { type: 'p', text: 'Gebruik voor itsme en MyGov.be twee verschillende codes, en ook andere dan die van uw bankkaart en uw gsm.' },
          { type: 'p', text: 'Uw itsme-code veranderen:' },
          { type: 'path', items: ['Open itsme', 'Tik op uw profiel of het tandwiel', 'Beveiliging (of: Instellingen)', 'Mijn itsme-code wijzigen'] },
        ],
      },
    },
    {
      title: 'Aanmelden met een QR-code',
      only: ['itsme', 'mygov', 'beide'],
      blocks: [
        { type: 'p', text: 'Meldt u zich aan op een computer? Dan toont de website een QR-code: een vierkantje met zwarte blokjes. U opent de app op uw gsm, scant de code, kijkt welke dienst het is, en bevestigt met uw code.' },
        { type: 'p', text: 'itsme werkt sinds 2026 steeds vaker zo, in plaats van uw gsm-nummer te typen.' },
        { type: 'warn', text: 'Scan alleen een QR-code op een website die u zelf opende, op uw eigen computer. Nooit een QR-code die iemand u stuurt of toont, bijvoorbeeld tijdens een telefoongesprek of in een mail.' },
        { type: 'p', text: 'Lees in de app altijd voor welke dienst het is, voor u bevestigt. Staat er iets anders dan waar u zich wilde aanmelden? Weiger.' },
      ],
    },
    {
      title: 'Bevestig alleen wat u zelf begon',
      only: ['itsme', 'mygov', 'beide'],
      blocks: [
        { type: 'p', text: 'Vraagt de app om iets te bevestigen? Lees twee dingen: wat het is (aanmelden, ondertekenen, gegevens delen) en voor wie. Begon u er niet zelf mee, op dit moment? Tik dan op ‘Weigeren’.' },
        { type: 'tip', text: 'Komt er een vraag in itsme terwijl u aan de telefoon bent? Dan toont itsme een extra waarschuwing. Neem die ernstig: haak in.' },
        {
          type: 'example',
          from: 'Oproep van ‘de bank’',
          message: '“Om uw rekening te beveiligen, krijgt u zo meteen een vraag in itsme. Bevestig die alstublieft.”',
          answer: 'scam',
          explain: 'U bevestigt dan iets voor de oplichter, bijvoorbeeld een aanmelding op zijn toestel. Haak in en bel uw bank zelf, met het nummer op de achterkant van uw kaart.',
        },
        {
          type: 'example',
          from: 'Oproep van ‘de FOD Financiën’',
          message: '“Ik stuur u een QR-code via WhatsApp. Scan die met MyGov.be, dan kan ik uw terugbetaling vrijgeven.”',
          answer: 'scam',
          explain: 'Wie u een QR-code stuurt om te scannen, wil zich in uw naam aanmelden. Een terugbetaling vraagt nooit iets van u.',
        },
      ],
    },
    {
      title: 'Gsm kwijt of gestolen?',
      only: ['itsme', 'mygov', 'beide'],
      blocks: [],
      byChoice: {
        itsme: [
          { type: 'p', text: 'Blokkeer uw itsme meteen via de website van itsme. Dat kan op elke computer of gsm, ook die van iemand anders. U hebt uw gsm-nummer en uw identiteitskaart nodig.' },
          { type: 'link', label: 'Open de blokkeerpagina van itsme', href: 'https://my.itsme.be/nl/block' },
          { type: 'p', text: 'Probeer niets nu: u blokkeert alleen als het echt moet. Het adres staat al op uw noodkaart.' },
        ],
        mygov: [
          { type: 'p', text: 'MyGov.be is beveiligd met uw eigen pincode: zonder die code kan niemand de gegevens in de app lezen.' },
          { type: 'p', text: 'Zet de app op uw verloren gsm toch uit. Op de website van MyGov.be beheert u uw geactiveerde apps. U meldt u daar aan met uw identiteitskaart en een kaartlezer, of met itsme.' },
          { type: 'link', label: 'Open mygov.be', href: 'https://mygov.be' },
          { type: 'tip', text: 'Lukt het niet? Gebruik het contactformulier op mygov.be. Wis uw gsm ook op afstand (opdracht ‘Bescherm uw gsm tegen verlies en diefstal’): dan verdwijnt de app mee.' },
        ],
        beide: [
          { type: 'p', text: 'Blokkeer eerst itsme, via de website van itsme. Dat kan op elke computer of gsm. U hebt uw gsm-nummer en uw identiteitskaart nodig.' },
          { type: 'link', label: 'Open de blokkeerpagina van itsme', href: 'https://my.itsme.be/nl/block' },
          { type: 'p', text: 'Zet daarna MyGov.be uit op mygov.be, waar u uw geactiveerde apps beheert. U meldt u aan met uw identiteitskaart en een kaartlezer.' },
          { type: 'link', label: 'Open mygov.be', href: 'https://mygov.be' },
        ],
      },
    },
    {
      title: 'Een nieuwe gsm?',
      only: ['itsme', 'mygov', 'beide'],
      blocks: [
        { type: 'p', text: 'itsme en MyGov.be werken maar op één gsm. Op een nieuwe gsm installeert u de app opnieuw uit de App Store of de Play Store, en activeert u ze opnieuw. De app legt uit hoe.' },
        { type: 'p', text: 'Zet de app op uw oude gsm daarna uit. Bij MyGov.be: open de app, tik op ‘Profiel’ en kies ‘Verbinding en profiel’ om ze te deactiveren.' },
        { type: 'tip', text: 'Geeft u uw oude gsm weg of verkoopt u hem? Wis hem eerst helemaal. Dan verdwijnen itsme en MyGov.be ook.' },
      ],
    },
    {
      title: 'Valse berichten',
      blocks: [
        {
          type: 'example',
          from: 'Sms van “itsme”',
          message: 'Uw itsme-account vervalt over 24 uur. Bevestig uw gegevens via itsme-verlengen.be',
          answer: 'scam',
          explain: 'itsme vraagt u niets via een link in een sms. Moet uw identiteitskaart worden bijgewerkt in itsme? Dan ziet u dat in de itsme-app zelf.',
        },
        {
          type: 'example',
          from: 'Sms van “MyGov.be”',
          message: 'Uw digitale sleutel wordt gedeactiveerd. Activeer ze opnieuw via mygov-activatie.be',
          answer: 'scam',
          explain: 'Het echte adres is mygov.be, zonder iets ervoor of erachter. De overheid stuurt geen link om uw sleutel te activeren.',
        },
        { type: 'ok', text: 'u weet dat u alleen bevestigt wat u zelf, op dat moment, begon.' },
      ],
    },
  ],
  doneTitle: 'U gebruikt uw digitale sleutel veilig',
  doneText: [
    'Bevestig in itsme of MyGov.be alleen wat u zelf, op dat moment, gestart hebt.',
    'Scan alleen een QR-code op een website die u zelf opende.',
  ],
  checkedOn: null,
};

export const overheid: Mission = {
  id: 'overheid',
  room: 'gemeentehuis',
  title: 'Overheid online: echt of vals?',
  minutes: 15,
  why: [
    'Valse berichten over een terugbetaling van belastingen, een premie of een boete zijn heel gewoon. Ze zien er officieel uit.',
    'Als u weet waar echte overheidspost staat, herkent u de valse meteen.',
  ],
  changes: ['U krijgt een mail als er nieuwe overheidspost is, en u leest ze op de echte plek.'],
  needs: ['Uw gsm met itsme of MyGov.be, of uw identiteitskaart met een kaartlezer en de pincode van uw kaart'],
  steps: [
    {
      title: 'Waar staat echte overheidspost?',
      blocks: [
        {
          type: 'list',
          items: [
            'My eBox: de brievenbus van de overheid. Brieven van de FOD Financiën, de pensioendienst en andere diensten komen daar.',
            'Mijn Burgerprofiel: uw gegevens en berichten bij de Vlaamse overheid.',
            'MyMinfin: uw belastingen.',
          ],
        },
        { type: 'p', text: 'U logt daar in met itsme, MyGov.be of uw identiteitskaart. Een sms of mail met een link naar ‘uw terugbetaling’ is vals.' },
      ],
    },
    {
      title: 'Meld u eens aan in My eBox',
      blocks: [
        { type: 'p', text: 'Open My eBox met de knop hieronder. Kies hoe u zich aanmeldt: met itsme, met MyGov.be, of met uw identiteitskaart (eID).' },
        { type: 'link', label: 'Open My eBox', href: 'https://myebox.be' },
        { type: 'p', text: 'Uw app vraagt dan om te bevestigen, soms door een QR-code te scannen. Dat is in orde: u begon er zelf mee, op een website die u zelf opende. Kijk wel even of er ‘My eBox’ of ‘CSAM’ staat.' },
        { type: 'ok', text: 'u uw eBox ziet, met de berichten die er al staan.' },
      ],
    },
    {
      title: 'Laat u verwittigen',
      blocks: [
        { type: 'p', text: 'In My eBox kunt u uw e-mailadres invullen. Dan krijgt u een mail als er nieuwe post is.' },
        { type: 'path', items: ['My eBox', 'Tik op uw naam of ‘Profiel’ rechtsboven', 'Meldingen (of: Instellingen)', 'Vul uw e-mailadres in en bevestig'] },
        { type: 'p', text: 'U krijgt daarna een mail om uw adres te bevestigen. U vroeg er zelf om, dus u mag ze openen.' },
        { type: 'tip', text: 'Die meldingsmail bevat zelf geen geheime informatie. Om te lezen, logt u altijd zelf in.' },
      ],
    },
    {
      title: 'Typ het adres altijd zelf',
      blocks: [
        { type: 'p', text: 'Open overheidswebsites door het adres zelf te typen, of via een bladwijzer die u zelf maakte. Echte Belgische overheidswebsites eindigen meestal op .be en vaak op .fgov.be of vlaanderen.be.' },
        { type: 'link', label: 'Open MyGov.be', href: 'https://www.mygov.be' },
        { type: 'link', label: 'Open MyMinfin', href: 'https://www.myminfin.be' },
        { type: 'link', label: 'Over Mijn Burgerprofiel', href: 'https://www.vlaanderen.be/uw-overheid/mijn-burgerprofiel' },
      ],
    },
    {
      title: 'Oefen: echt of vals?',
      blocks: [
        {
          type: 'example',
          from: 'Sms van “FOD Financiën”',
          message: 'U hebt recht op een terugbetaling van € 247,60. Vul uw bankgegevens in voor 15/12: myminfin-terugbetaling.be',
          answer: 'scam',
          explain: 'Een terugbetaling komt vanzelf op de rekening die de overheid al kent. Ze vraagt nooit uw bankgegevens via een link.',
        },
        {
          type: 'example',
          from: 'Mail van My eBox',
          message: 'U hebt een nieuw document in uw eBox. Meld u aan op myebox.be om het te lezen.',
          answer: 'real',
          explain: 'Zo’n mail vraagt niets van u. Wilt u het document lezen? Typ zelf myebox.be in plaats van op een link te tikken.',
        },
        {
          type: 'example',
          from: 'Sms van “Politie”',
          message: 'U reed te snel. Betaal uw boete van € 53 vandaag, anders verdubbelt ze: boete-betalen-be.com',
          answer: 'scam',
          explain: 'Een echte verkeersboete komt per brief of in uw eBox, nooit met een link in een sms.',
        },
      ],
    },
  ],
  doneTitle: 'U kent de echte weg',
  doneText: ['Vraagt een brief of bericht ‘van de overheid’ om te betalen, gegevens in te vullen of op een link te tikken? Log zelf in op My eBox, of bel de dienst op het nummer van hun echte website.'],
  checkedOn: null,
};

export const eid: Mission = {
  id: 'eid',
  room: 'gemeentehuis',
  title: 'Bescherm uw identiteitskaart',
  minutes: 10,
  why: [
    'Met een kopie van uw identiteitskaart kan een oplichter in uw naam een rekening openen, een lening aanvragen of een abonnement afsluiten.',
  ],
  changes: ['U geeft nog alleen een kopie met een duidelijke vermelding, en enkel aan wie het echt nodig heeft.', 'U weet wie uw gegevens in het Rijksregister bekeek.'],
  needs: ['Uw identiteitskaart', 'itsme of MyGov.be, of een kaartlezer met de pincode van uw kaart'],
  steps: [
    {
      title: 'Een kopie? Altijd met een vermelding',
      blocks: [
        { type: 'p', text: 'Moet u een kopie geven, bijvoorbeeld aan een verhuurder of een notaris? Schrijf er schuin over, dwars door de foto: ‘Kopie voor [naam], [datum], enkel voor [waarvoor]’.' },
        { type: 'tip', text: 'Is uw rijksregisternummer niet nodig? Maak het onleesbaar op de kopie. Vraag het bij twijfel.' },
        { type: 'p', text: 'Een bank, een winkel of een gsm-winkel mag uw kaart soms inlezen. Een kopie bewaren mag lang niet altijd. Vraag gerust waarom.' },
      ],
    },
    {
      title: 'Nooit naar onbekenden',
      blocks: [
        { type: 'p', text: 'Een koper op 2dehands, een ‘werkgever’ die u nooit zag, of een ‘verhuurder’ die vooraf een foto van uw kaart én een selfie vraagt? Dat is identiteitsfraude. Met die foto’s openen ze rekeningen in uw naam.' },
        { type: 'p', text: 'Staat er een foto van uw kaart op uw gsm? Verwijder hem, of zet hem achter een extra slot (opdracht ‘Uw foto’s: wie ziet wat?’, in het Bureau).' },
      ],
    },
    {
      title: 'Kijk wie uw gegevens bekeek',
      blocks: [
        { type: 'p', text: 'Met ‘Mijn dossier’ van de FOD Binnenlandse Zaken ziet u wat het Rijksregister over u weet: uw adres, uw gezin. En u ziet welke diensten uw gegevens de laatste maanden raadpleegden.' },
        { type: 'link', label: 'Open Mijn dossier', href: 'https://www.ibz.rrn.fgov.be/nl/burger/rijksregister-en-bevolking/rijksregister/mijn-dossier' },
        { type: 'p', text: 'Meld u aan met itsme, MyGov.be of uw identiteitskaart (niet elke overheidswebsite biedt MyGov.be aan). Kies daarna ‘Wie heeft mijn gegevens geraadpleegd’ of een gelijkaardige knop.' },
        { type: 'tip', text: 'Uw gemeente, uw ziekenfonds en uw bank zijn normaal. Ziet u iets heel vreemds? Vraag uitleg aan de dienst zelf, of aan uw gemeente.' },
      ],
    },
    {
      title: 'Kwijt of gestolen?',
      blocks: [
        { type: 'p', text: 'Bel meteen DOC STOP: 00800 2123 2123. Gratis, dag en nacht. Uw kaart wordt dan geblokkeerd, zodat niemand ze nog kan gebruiken.' },
        { type: 'p', text: 'Lukt dat nummer niet, bijvoorbeeld in het buitenland? Bel +32 2 518 21 23. Ga daarna naar uw gemeente voor een nieuwe kaart. Gestolen? Doe ook aangifte bij de politie.' },
        { type: 'warn', text: 'Een kaart die als verloren gemeld is, blijft ongeldig, ook als u ze terugvindt.' },
      ],
    },
    {
      title: 'De pincode van uw kaart',
      blocks: [
        { type: 'p', text: 'Bij uw identiteitskaart hoort een pincode van 4 cijfers, en een PUK-code. Die kreeg u per brief. U hebt de pincode nodig om met een kaartlezer in te loggen, of om itsme of MyGov.be te activeren.' },
        { type: 'p', text: 'Bewaar de pincode niet bij de kaart, en niet in uw portefeuille. Schrijf ze in uw wachtwoordboekje thuis.' },
        { type: 'tip', text: 'Pincode vergeten, of drie keer fout getypt? Ga naar uw gemeente. Daar vraagt u nieuwe codes aan.' },
      ],
    },
  ],
  doneTitle: 'Uw identiteit is beter beschermd',
  doneText: ['DOC STOP staat ook op uw noodkaart: 00800 2123 2123.'],
  checkedOn: null,
};

export const GEMEENTEHUIS: Mission[] = [itsme, overheid, eid];
