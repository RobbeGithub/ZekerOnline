import type { Mission } from '../types';

/** Gemeentehuis: itsme, government sites (MyGov.be, My eBox, Mijn Burgerprofiel, MyMinfin), the eID card. */

export const itsme: Mission = {
  id: 'itsme',
  room: 'gemeentehuis',
  title: 'Gebruik itsme veilig',
  minutes: 10,
  why: [
    'Met itsme bewijst u wie u bent: bij de overheid, bij uw bank, bij uw ziekenfonds. U kunt er zelfs mee ondertekenen.',
    'Wie u ertoe krijgt om iets te bevestigen in itsme, kan dus veel doen in uw naam. Daarom is itsme een geliefd doelwit van oplichters.',
  ],
  changes: ['U weet wat u wel en niet bevestigt.', 'U weet hoe u itsme blokkeert als uw gsm kwijt is.'],
  needs: ['Uw gsm met de itsme-app'],
  notUsed: 'Ik heb geen itsme',
  steps: [
    {
      title: 'Uw itsme-code is van u alleen',
      blocks: [
        { type: 'p', text: 'Uw itsme-code heeft 5 cijfers. Het is een andere code dan die van uw bankkaart of uw gsm, en dat moet zo blijven.' },
        { type: 'p', text: 'Is ze hetzelfde als een andere code, of een makkelijke code zoals 12345 of uw geboortejaar? Verander ze:' },
        { type: 'path', items: ['Open itsme', 'Tik op uw profiel of het tandwiel', 'Beveiliging (of: Instellingen)', 'Mijn itsme-code wijzigen'] },
        { type: 'p', text: 'itsme vraagt eerst uw huidige code. Dat is in orde: u typt ze in uw eigen app.' },
        { type: 'warn', text: 'Niemand mag uw itsme-code kennen. Ook uw bank, de overheid en itsme vragen er nooit naar. Schrijf ze liefst nergens op. Vergeet u ze, dan activeert u itsme gewoon opnieuw.' },
      ],
    },
    {
      title: 'Bevestig alleen wat u zelf begon',
      blocks: [
        { type: 'p', text: 'Vraagt itsme om iets te bevestigen? Lees altijd twee dingen: wat het is (aanmelden, ondertekenen, gegevens delen) en voor wie. Begon u er niet zelf mee, op dit moment? Tik dan op ‘Weigeren’.' },
        {
          type: 'example',
          from: 'Oproep van ‘de bank’',
          message: '“Om uw rekening te beveiligen, krijgt u zo meteen een vraag in itsme. Bevestig die alstublieft.”',
          answer: 'scam',
          explain: 'U bevestigt dan iets voor de oplichter, bijvoorbeeld een aanmelding in uw bankapp op zijn gsm. Haak in en bel uw bank zelf.',
        },
      ],
    },
    {
      title: 'Gsm kwijt of gestolen?',
      blocks: [
        { type: 'p', text: 'Blokkeer uw itsme meteen via de website van itsme. Dat kan op elke computer of gsm, ook die van iemand anders. U hebt uw gsm-nummer en uw identiteitskaart nodig.' },
        { type: 'link', label: 'Open de blokkeerpagina van itsme', href: 'https://my.itsme.be/nl/block' },
        { type: 'p', text: 'Probeer niets nu: u blokkeert alleen als het echt moet. Het adres staat al op uw noodkaart.' },
      ],
    },
    {
      title: 'Een nieuwe gsm?',
      blocks: [
        { type: 'p', text: 'itsme werkt maar op één gsm tegelijk. Op een nieuwe gsm installeert u de app opnieuw uit de App Store of de Play Store, en activeert u ze opnieuw, met uw identiteitskaart of via uw bankapp. De app legt uit hoe.' },
        { type: 'tip', text: 'Geeft u uw oude gsm weg of verkoopt u hem? Wis hem eerst helemaal. Dan verdwijnt ook itsme.' },
      ],
    },
    {
      title: 'Valse itsme-berichten',
      blocks: [
        {
          type: 'example',
          from: 'Sms van “itsme”',
          message: 'Uw itsme-account vervalt over 24 uur. Bevestig uw gegevens via itsme-verlengen.be',
          answer: 'scam',
          explain: 'itsme vraagt u niets via een link in een sms. Moet uw identiteitskaart worden bijgewerkt in itsme? Dan ziet u dat in de itsme-app zelf.',
        },
      ],
    },
  ],
  doneTitle: 'U gebruikt itsme veilig',
  doneText: ['De regel: bevestig in itsme alleen wat u zelf, op dat moment, gestart hebt.'],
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
  needs: ['Uw gsm met itsme, of uw identiteitskaart met een kaartlezer en de pincode van uw kaart'],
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
        { type: 'p', text: 'U logt daar in met itsme of uw identiteitskaart. Een sms of mail met een link naar ‘uw terugbetaling’ is vals.' },
      ],
    },
    {
      title: 'Meld u eens aan in My eBox',
      blocks: [
        { type: 'p', text: 'Open My eBox met de knop hieronder. Kies ‘Aanmelden met itsme’ of ‘Aanmelden met eID’.' },
        { type: 'link', label: 'Open My eBox', href: 'https://myebox.be' },
        { type: 'p', text: 'itsme vraagt dan om te bevestigen. Dat is in orde: u begon er zelf mee, op een website die u zelf opende. Kijk wel even of er ‘My eBox’ of ‘CSAM’ staat.' },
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
  needs: ['Uw identiteitskaart', 'itsme, of een kaartlezer met de pincode van uw kaart'],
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
        { type: 'p', text: 'Meld u aan met itsme of uw identiteitskaart. Kies daarna ‘Wie heeft mijn gegevens geraadpleegd’ of een gelijkaardige knop.' },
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
        { type: 'p', text: 'Bij uw identiteitskaart hoort een pincode van 4 cijfers, en een PUK-code. Die kreeg u per brief. U hebt de pincode nodig om met een kaartlezer in te loggen, of om itsme te activeren.' },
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
