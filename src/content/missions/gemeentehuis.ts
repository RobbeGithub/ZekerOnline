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
        { type: 'p', text: 'Uw itsme-code heeft 5 cijfers. Gebruik niet dezelfde code als voor uw bankkaart of uw gsm.' },
        { type: 'warn', text: 'Niemand mag uw itsme-code kennen. Ook uw bank, de overheid en itsme vragen er nooit naar.' },
      ],
    },
    {
      title: 'Bevestig alleen wat u zelf begon',
      blocks: [
        { type: 'p', text: 'Vraagt itsme om iets te bevestigen? Lees altijd wat het is, en voor wie. Begon u er niet zelf mee, op dit moment? Tik dan op ‘Weigeren’.' },
        {
          type: 'example',
          from: 'Oproep van ‘de bank’',
          message: '“Om uw rekening te beveiligen, krijgt u zo meteen een vraag in itsme. Bevestig die alstublieft.”',
          answer: 'scam',
          explain: 'U bevestigt dan iets voor de oplichter, bijvoorbeeld een aanmelding op zijn gsm. Hang op en bel uw bank zelf.',
        },
      ],
    },
    {
      title: 'Gsm kwijt of gestolen?',
      blocks: [
        { type: 'p', text: 'Blokkeer uw itsme meteen via de website van itsme. Dat kan op elke computer of gsm.' },
        { type: 'link', label: 'Blokkeer itsme', href: 'https://my.itsme.be/nl/block' },
        { type: 'tip', text: 'Zet dit adres op uw noodkaart.' },
      ],
    },
    {
      title: 'Een nieuwe gsm?',
      blocks: [
        { type: 'p', text: 'itsme werkt maar op één gsm tegelijk. Op een nieuwe gsm installeert u de app opnieuw en activeert u ze opnieuw, met uw identiteitskaart of via uw bank. De app legt uit hoe.' },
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
          explain: 'itsme vraagt u niets via een link in een sms. Moet uw identiteit worden bijgewerkt? Dan ziet u dat in de itsme-app zelf.',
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
  minutes: 10,
  why: [
    'Valse berichten over een terugbetaling van belastingen, een premie of een boete zijn heel gewoon. Ze zien er officieel uit.',
    'Als u weet waar echte overheidspost staat, herkent u de valse meteen.',
  ],
  changes: ['U krijgt een mail als er nieuwe overheidspost is, en u leest ze op de echte plek.'],
  needs: ['Uw gsm met itsme, of uw identiteitskaart met kaartlezer'],
  steps: [
    {
      title: 'Waar staat echte overheidspost?',
      blocks: [
        {
          type: 'list',
          items: [
            'My eBox: de brievenbus van de federale overheid.',
            'Mijn Burgerprofiel: berichten van de Vlaamse overheid.',
            'MyMinfin: uw belastingen.',
          ],
        },
        { type: 'p', text: 'U logt daar in met itsme of uw identiteitskaart. Een sms of mail met een link naar ‘uw terugbetaling’ is vals.' },
      ],
    },
    {
      title: 'Typ het adres altijd zelf',
      blocks: [
        { type: 'p', text: 'Open de website door het adres zelf te typen, of via een bladwijzer die u zelf maakte.' },
        { type: 'link', label: 'Open MyGov.be', href: 'https://www.mygov.be' },
        { type: 'link', label: 'Open MyMinfin', href: 'https://www.myminfin.be' },
      ],
    },
    {
      title: 'Laat u verwittigen',
      blocks: [
        { type: 'p', text: 'In My eBox kunt u uw e-mailadres invullen. Dan krijgt u een mail als er nieuwe post is. Die mail bevat zelf geen geheime informatie: u logt altijd zelf in om te lezen.' },
        { type: 'link', label: 'Open My eBox', href: 'https://myebox.be' },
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
          explain: 'Zo’n mail vraagt niets van u. Twijfelt u toch? Typ zelf myebox.be in plaats van op een link te tikken.',
        },
      ],
    },
  ],
  doneTitle: 'U kent de echte weg',
  doneText: [
    'Binnenkort kunt u uw identiteit ook tonen met de MyGov.be-app, de Belgische versie van de Europese digitale portefeuille. Installeer die alleen uit de App Store of de Play Store.',
  ],
  checkedOn: null,
};

export const eid: Mission = {
  id: 'eid',
  room: 'gemeentehuis',
  title: 'Bescherm uw identiteitskaart',
  minutes: 5,
  why: [
    'Met een kopie van uw identiteitskaart kan een oplichter in uw naam een rekening openen, een lening aanvragen of een abonnement afsluiten.',
  ],
  changes: ['U geeft nog alleen een kopie met een duidelijke vermelding, en enkel aan wie het echt nodig heeft.'],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Een kopie? Altijd met een vermelding',
      blocks: [
        { type: 'p', text: 'Moet u een kopie geven, bijvoorbeeld aan een verhuurder? Schrijf er schuin over: ‘Kopie voor [naam], [datum], enkel voor [waarvoor]’.' },
        { type: 'tip', text: 'Is uw rijksregisternummer niet nodig? Maak het onleesbaar op de kopie.' },
      ],
    },
    {
      title: 'Nooit naar onbekenden',
      blocks: [
        { type: 'p', text: 'Een koper op 2dehands, een ‘werkgever’ die u nooit zag, of een ‘verhuurder’ die vooraf een foto van uw kaart én een selfie vraagt? Dat is identiteitsfraude.' },
      ],
    },
    {
      title: 'Kwijt of gestolen?',
      blocks: [
        { type: 'p', text: 'Bel meteen DOC STOP: 00800 2123 2123. Gratis, dag en nacht. Uw kaart wordt dan geblokkeerd.' },
        { type: 'p', text: 'Lukt dat nummer niet? Bel +32 2 518 21 23. Ga daarna naar uw gemeente voor een nieuwe kaart. Gestolen? Doe ook aangifte bij de politie.' },
        { type: 'warn', text: 'Een kaart die als verloren gemeld is, blijft ongeldig, ook als u ze terugvindt.' },
      ],
    },
    {
      title: 'De pincode van uw kaart',
      blocks: [
        { type: 'p', text: 'De pincode van uw identiteitskaart bewaart u niet bij de kaart. Schrijf ze in uw boekje thuis, niet in uw portefeuille.' },
      ],
    },
  ],
  doneTitle: 'Uw identiteit is beter beschermd',
  doneText: ['DOC STOP staat ook op uw noodkaart: 00800 2123 2123.'],
  checkedOn: null,
};

export const GEMEENTEHUIS: Mission[] = [itsme, overheid, eid];
