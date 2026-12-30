import type { Block, Mission } from '../types';

/**
 * The first missions everyone sees. Written with the full step pattern:
 * where you start, what may be asked, one tap per line, what success looks like.
 */

export const noodkaart: Mission = {
  id: 'noodkaart',
  room: 'noodkit',
  title: 'Maak uw noodkaart',
  minutes: 10,
  why: [
    'Als er iets misgaat, telt elke minuut. Dan hebt u geen tijd om het juiste nummer op te zoeken. En bel nooit het nummer uit een verdacht bericht: dat is vaak van de oplichter zelf.',
    'Met een noodkaart hebt u de echte nummers bij de hand: van Fraudstop, uw bank, uw provider en iemand die u vertrouwt. In uw gsm, en op papier.',
  ],
  changes: [
    'De echte nummers staan in uw contacten. Belt er ooit iemand ‘namens de bank’? Dan hangt u op, en belt u zelf het nummer dat u nu bewaart.',
    'U hebt een kaart op papier, die ook werkt als uw gsm kwijt of stuk is.',
  ],
  needs: ['Uw gsm', 'Het telefoonnummer van iemand die u vertrouwt', 'Een printer, of een pen en een stevig blaadje papier'],
  steps: [
    {
      title: 'Deze nummers staan al op uw kaart',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Deze nummers zijn voor iedereen hetzelfde. U hoeft ze niet in te vullen.' },
        { type: 'numbers' },
        { type: 'tip', text: 'U hoeft nu niemand te bellen. Ga gewoon verder.' },
      ],
    },
    {
      title: 'Uw bank, en iemand die u vertrouwt',
      blocks: [
        { type: 'p', text: 'Kies uw bank in de lijst. De Huisbewaarder vult dan het echte fraudenummer van uw bank in.' },
        { type: 'p', text: 'Staat uw bank er niet bij? Kies ‘Een andere bank’ en vul het telefoonnummer van uw bank in.' },
        { type: 'p', text: 'Vul daaronder de naam en het nummer in van iemand die u vertrouwt.' },
        { type: 'card-form' },
        { type: 'tip', text: 'Wat u hier invult, blijft op uw gsm. De Huisbewaarder stuurt het nergens naartoe. U kunt het later altijd aanpassen.' },
      ],
    },
    {
      title: 'Uw provider',
      blocks: [
        { type: 'p', text: 'Uw provider is het bedrijf waar u uw gsm-abonnement of uw herlaadkaart hebt, bijvoorbeeld Proximus of Telenet. Is uw gsm ooit kwijt of gestolen? Dan belt u dat bedrijf met een andere telefoon, en laat u uw simkaart blokkeren.' },
        { type: 'p', text: 'Kies uw provider in de lijst. De Huisbewaarder zet het juiste nummer op uw noodkaart.' },
        { type: 'provider-form' },
        { type: 'tip', text: 'Weet u het niet? Kijk in uw bankapp of op uw rekeninguittreksel: welk bedrijf haalt er elke maand geld af voor uw gsm?' },
      ],
    },
    {
      title: 'Zet de nummers in uw contacten',
      blocks: [
        { type: 'p', text: 'Met deze knop zet u de nummers in de contacten van uw gsm:' },
        { type: 'contacts' },
      ],
      ios: [
        { type: 'p', text: 'Komt u in een andere app terecht? Open De Huisbewaarder daarna opnieuw: u gaat verder waar u was.' },
        {
          type: 'more',
          label: 'Dat lukt niet',
          blocks: [
            { type: 'p', text: 'Lukt die knop niet? Zet de nummers dan met de hand in uw contacten. Geef het nummer van uw bank deze naam: ‘{bankcontact}’. Belt dat nummer u ooit op, dan ziet u meteen wat u doet: ophangen, en zelf bellen.' },
            { type: 'path', items: ['Open de app Telefoon', 'Contacten (onderaan)', '+ (rechtsboven)', 'Vul naam en nummer in', 'Gereed'] },
          ],
        },
        { type: 'ok', text: 'u deze nummers terugvindt in uw contacten.' },
      ],
      android: [
        { type: 'p', text: 'Komt u in uw contacten terecht? Kom daarna terug met de terugknop van uw gsm. Hebt u geen terugknop? Veeg dan vanaf de rand van het scherm naar binnen.' },
        {
          type: 'more',
          label: 'Dat lukt niet',
          blocks: [
            { type: 'p', text: 'Lukt die knop niet? Zet de nummers dan met de hand in uw contacten. Geef het nummer van uw bank deze naam: ‘{bankcontact}’. Belt dat nummer u ooit op, dan ziet u meteen wat u doet: ophangen, en zelf bellen.' },
            { type: 'path', items: ['Open de app Contacten', '+ (onderaan of rechtsboven)', 'Vul naam en nummer in', 'Bewaar'] },
          ],
        },
        { type: 'ok', text: 'u deze nummers terugvindt in uw contacten.' },
      ],
    },
    {
      title: 'De gouden regel: ophangen en zelf bellen',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Oplichters bellen vaak ‘namens de bank’, ‘Card Stop’ of ‘de politie’. Ze kunnen zelfs een echt nummer, of de naam uit uw contacten, op uw scherm laten verschijnen.' },
        { type: 'p', text: 'Daarom: gaat een gesprek over geld, codes of een verdachte betaling? Hang op. Wacht een minuut: soms blijft de lijn nog even open. Bel dan zelf het nummer dat u net bewaard hebt.' },
        {
          type: 'example',
          from: 'Oproep: {bankcontact}',
          message: '“Goedemiddag, de fraudedienst hier. Er is een verdachte betaling op uw rekening. Om uw geld te beschermen, moet u het nu naar een veilige rekening overzetten.”',
          answer: 'scam',
          explain: 'Ook al staat er de naam van uw bank op uw scherm: een bank vraagt nooit om geld over te zetten. Hang op en bel zelf.',
        },
        { type: 'tip', text: 'Een echte bankmedewerker vindt het altijd goed dat u ophangt en zelf belt.' },
      ],
    },
    {
      title: 'Bewaar uw kaart op papier',
      blocks: [
        { type: 'p', text: 'Open uw noodkaart. Tik daar op ‘Afdrukken’. Leg de kaart thuis op een vaste plek, bijvoorbeeld bij uw andere belangrijke papieren.' },
        { type: 'link', label: 'Open uw noodkaart', href: '#/noodkaart' },
        { type: 'tip', text: 'Geen printer? Schrijf de nummers over op een kaartje, of vraag het in de bibliotheek of een digibank (bel 1700).' },
        { type: 'ok', text: 'u de kaart op papier hebt, en de nummers in uw contacten staan.' },
      ],
    },
  ],
  doneTitle: 'Uw noodkaart is klaar',
  doneText: [
    'Belt er iemand over uw bank? Hang op, en bel zelf: uw bank, of Fraudstop (078 170 170). Fraudstop verbindt u door met uw eigen bank.',
    'Gaat er ooit iets mis? Tik onderaan op ‘Er ging iets mis’, of neem uw kaart erbij.',
  ],
  checkedOn: null,
};

export const oplichting: Mission = {
  id: 'oplichting',
  room: 'brievenbus',
  title: 'Leer de regels tegen oplichting',
  minutes: 15,
  why: [
    'De meeste mensen worden niet ‘gehackt’, maar overtuigd. Oplichters doen zich voor als uw bank, de politie, bpost, Microsoft of zelfs uw kind.',
    'Ze gebruiken altijd dezelfde trucs. Kent u die, dan herkent u bijna elke poging.',
  ],
  changes: ['Er verandert niets aan uw gsm. U leert vijf korte regels, en u oefent met echte voorbeelden.'],
  needs: ['Ongeveer 15 minuten', 'Eventueel iemand van uw familie, voor het codewoord'],
  steps: [
    {
      title: 'Regel 1: haast is een alarmsignaal',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Oplichters zetten u onder druk, zodat u niet rustig nadenkt. Ze zeggen bijvoorbeeld:' },
        { type: 'list', items: ['“Het moet vandaag nog, anders is uw geld weg.”', '“Uw rekening wordt binnen het uur geblokkeerd.”', '“Mama, ik zit in de problemen, ik heb nu geld nodig.”', '“Zeg dit tegen niemand, ook niet tegen uw bank.”'] },
        { type: 'p', text: 'Een echte bank, de politie of uw familie geeft u altijd de tijd om op te hangen en zelf te bellen.' },
      ],
    },
    {
      title: 'Regel 2: geef nooit een code of wachtwoord door',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Met een code bevestigt u iets: een betaling, een aanmelding, een nieuw toestel. Wie uw code krijgt, kan dat in uw naam doen. Wie uw wachtwoord krijgt, kan in uw account.' },
        { type: 'p', text: 'Dit geeft u nooit aan iemand anders, ook niet aan de telefoon en ook niet in een bericht:' },
        {
          type: 'list',
          items: [
            'uw bankkaart: niemand van de bank of de politie komt ze bij u thuis ophalen',
            'de pincode van uw bankkaart, en de code die uw kaartlezer toont',
            'uw itsme-code',
            'een code die u per sms of mail krijgt, bijvoorbeeld van WhatsApp of uw bank',
            'een code uit een authenticator-app, zoals Google Authenticator of Microsoft Authenticator',
            'uw reservecodes',
            'uw wachtwoorden',
          ],
        },
        { type: 'p', text: 'Vraagt iemand u om iets te bevestigen in itsme, uw bankapp of een authenticator-app? Doe het niet. Dat is hetzelfde als een code geven.' },
        { type: 'warn', text: 'Ook niet als de beller zegt dat hij van de bank, de politie, Card Stop of Microsoft is. Zij vragen nooit een code of wachtwoord.' },
        { type: 'tip', text: 'Een code of wachtwoord intypen mag alleen als u er zelf mee begon, bijvoorbeeld om u aan te melden. Begon het met een telefoontje, een bericht of een link? Typ dan niets in, ook niet in uw eigen WhatsApp of bankapp.' },
      ],
    },
    {
      title: 'Regel 3: zet nooit geld ‘veilig’',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Een bekende truc: iemand ‘van de bank’ of ‘van de politie’ zegt dat uw geld in gevaar is. U moet het snel overzetten naar een ‘veilige rekening’.' },
        { type: 'p', text: 'Die rekening is van de oplichter. Uw geld is weg.' },
        { type: 'warn', text: 'Een bank laat u nooit geld overzetten om het te beschermen. Ook niet ‘tijdelijk’.' },
      ],
    },
    {
      title: 'Regel 4: installeer nooit een app voor een beller',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Een ‘helpdesk’ vraagt u soms een app te installeren, zoals AnyDesk, TeamViewer of QuickSupport. Daarmee ziet de oplichter uw scherm en kan hij uw gsm of computer bedienen, ook uw bankapp.' },
        { type: 'warn', text: 'Geen bank, geen politie en geen Microsoft vraagt u om zo’n app te installeren. Hang op.' },
        { type: 'p', text: 'Bevestig ook nooit iets in itsme of in uw bankapp dat u niet zelf, op dat moment, gestart hebt.' },
      ],
    },
    {
      title: 'Regel 5: stop, hang op, bel zelf',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Wanneer? Iemand belt, sms’t, mailt of stuurt een WhatsApp, en:' },
        { type: 'list', items: ['vraagt geld, een code, uw gegevens of een app, of', 'zegt dat het dringend is, of dat u niemand iets mag vertellen.'] },
        { type: 'p', text: 'Ook als het nummer of de naam echt lijkt.' },
        { type: 'p', text: 'Wat doet u? Hang op, of antwoord niet. Wacht een minuut, of gebruik een ander toestel: bij sommige vaste telefoons blijft de lijn even open.' },
        { type: 'p', text: 'Bel daarna het echte nummer. Dat vindt u zo:' },
        {
          type: 'list',
          items: [
            'uw bank: het nummer op uw noodkaart, of op de website van uw bank, die u zelf opent;',
            'een familielid: het nummer dat al in uw contacten staat;',
            'een bedrijf of de overheid: het nummer op hun echte website, die u zelf opent;',
            'de politie: 101. Vraag of het echt de politie was die u belde. Daarvoor mag u dat nummer bellen.',
          ],
        },
        { type: 'p', text: 'Krijgt u een bericht als ‘Dag mama, mijn gsm is stuk, dit is mijn nieuw nummer’? Dat is een bekende truc: een oplichter doet zich voor als uw kind, en vraagt daarna geld. Antwoord niet, en bel uw kind op het nummer dat u al had. Neemt niemand op? Bel iemand anders van de familie, en betaal intussen niets.' },
        { type: 'warn', text: 'Bel nooit het nummer waarmee u gebeld werd, en nooit een nummer uit het bericht zelf.' },
      ],
    },
    {
      title: 'Oefen: is dit oplichting?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Lees elk bericht en kies: echt, of oplichting?' },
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
          explain: 'Een onverwachte vraag om te betalen via een link. Verwacht u een pakket? Open dan zelf de app of de website van bpost.',
        },
        {
          type: 'example',
          from: 'Uw tandarts',
          message: 'Herinnering: uw afspraak is morgen om 10 uur. Tot dan!',
          answer: 'real',
          explain: 'Er wordt niets gevraagd: geen geld, geen code, geen link. Zulke berichten zijn meestal echt.',
        },
        {
          // FSMA, press release of 1 October 2026: an investment that a celebrity or politician recommends online is almost always fraud.
          type: 'example',
          from: 'Reclame op Facebook, met een bekende Belg',
          message: 'Zo verdien ik € 3.000 per week. Begin vandaag, met € 250!',
          answer: 'scam',
          explain: 'Beleg nooit via reclame of een WhatsApp-groep, ook niet als een bekende Belg het aanraadt. Zijn foto wordt misbruikt. Het begint met een klein bedrag, en u ziet uw geld niet terug.',
        },
      ],
    },
    {
      title: 'Spreek een familiecodewoord af',
      skips: [{ label: 'Dat doe ik later', later: true }],
      blocks: [
        { type: 'p', text: 'Oplichters kunnen tegenwoordig een stem namaken. Spreek daarom met uw familie een geheim woord af. Belt of schrijft iemand ‘van de familie’ om geld? Vraag dan naar het codewoord. Kent die persoon het niet? Hang op, en bel het nummer dat u al had.' },
        { type: 'tip', text: 'Spreek het woord af als u elkaar ziet of aan de telefoon, nooit via een bericht. Kies iets wat niemand online kan vinden, bijvoorbeeld de naam van een oude knuffel.' },
        { type: 'ok', text: 'u met minstens één familielid een codewoord hebt afgesproken.' },
      ],
    },
  ],
  doneTitle: 'U kent de regels',
  doneText: [
    'Haast, een vraag om een code, om geld of om een app: dan hangt u op, en belt u zelf.',
    'Weet u niet zeker of een bericht of telefoontje echt is? Tik onderaan op ‘Is dit oplichting?’.',
  ],
  checkedOn: null,
};

/** An update restarts the phone, so the app is gone from the screen. */
const TERUG_NA_UPDATE: Block[] = [
  { type: 'p', text: 'Tijdens een update kan het scherm een paar minuten zwart zijn. Dat is normaal: laat uw gsm gewoon liggen, aan de lader. U verliest niets: uw foto’s en berichten blijven staan.' },
  { type: 'home-icon' },
  { type: 'p', text: 'Na de herstart is De Huisbewaarder even weg. Open de app dan weer, zoals u altijd doet, of typ dehuisbewaarder.be in uw browser. Ziet u ‘U was hiermee bezig’? Tik daar op ‘Verder’: u gaat verder waar u was.' },
];

/**
 * After a restart only the code works, not a finger or a face. Who forgot it can only have the phone wiped (Robbe, 29 December 2026).
 * Tapping 'Schermvergrendeling' asks for the code before anything else: ChooseLockGeneric.java in Android's own code.
 * Short on purpose, and always the full name: "de code van uw gsm" or "de pincode van uw simkaart" (Robbe, 30 December 2026).
 */
const CODE_ONBEKEND: Block[] = [
  { type: 'warn', text: 'Kent u er een niet? Installeer dan nog geen update, en zet uw gsm niet uit. Anders raakt u er misschien niet meer in.' },
  {
    type: 'more',
    label: 'Ik ken een code niet: wat nu?',
    blocks: [
      { type: 'p', text: 'De code van uw gsm: probeer hooguit drie keer. Lukt het niet? Maak dan eerst een back-up (opdracht ‘Maak een back-up van uw gsm’), en vraag hulp aan iemand die u vertrouwt. Wacht niet te lang: uw gsm kan ook vanzelf opnieuw opstarten, bijvoorbeeld als de batterij leeg is.' },
      { type: 'p', text: 'De pincode van uw simkaart: raad ze nooit. Na drie foute pogingen is uw simkaart geblokkeerd. In de opdracht ‘Bescherm uw gsm-nummer’ leest u waar u ze vindt, en of uw simkaart er een heeft.' },
      { type: 'link', label: 'Open ‘Bescherm uw gsm-nummer’', href: '#/missie/gsm-nummer' },
    ],
  },
  { type: 'ok', text: 'u de code van uw gsm kent, en ook de pincode van uw simkaart, als ze er een heeft.' },
];

export const updates: Mission = {
  id: 'updates',
  room: 'ramen',
  title: 'Houd uw gsm up-to-date',
  minutes: 15,
  why: [
    'Elke maand worden er nieuwe gaten in de beveiliging van gsm’s ontdekt. Een update dicht die gaten, voordat criminelen ze kunnen gebruiken.',
    'Een gsm zonder updates is als een huis met een slot waarvan iedereen weet hoe het opengaat.',
  ],
  changes: [
    'Uw gsm en uw apps werken zichzelf voortaan bij, meestal ’s nachts aan de lader.',
    'Af en toe start uw gsm daarvoor opnieuw op. Dat is normaal. Daarna vraagt hij altijd de code van uw gsm, en soms ook de pincode van uw simkaart.',
  ],
  needs: ['Uw gsm', 'Een lader en wifi', 'Uw wachtwoordboekje', 'Ongeveer 15 minuten. Een update zelf kan langer duren.'],
  steps: [
    {
      title: 'Kent u deze twee codes?',
      // Also past the date of the last update: without the update it's old, and she'd think that she needs a new phone.
      skips: [{ label: 'Ik ken een van de codes niet', steps: 5, later: true, help: true }],
      blocks: [
        { type: 'p', text: 'Na een update start uw gsm opnieuw op. Dan hebt u twee codes nodig:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'De code van uw gsm. Daarmee opent u uw gsm. Na het opstarten werkt uw vinger of gezicht nog niet.',
            'De pincode van uw simkaart. Uw gsm vraagt die alleen na het opstarten. Niet elke simkaart heeft er een.',
          ],
        },
        { type: 'p', text: 'U vindt ze in uw wachtwoordboekje, op de bladzijde ‘Gsm’. U schreef ze op bij ‘Zet een slot op uw gsm’ en bij ‘Bescherm uw gsm-nummer’.' },
        { type: 'p', text: 'Gebruikt u altijd uw vinger of gezicht? Probeer de code van uw gsm dan nu eerst uit.' },
      ],
      ios: [
        {
          type: 'more',
          label: 'Zo probeert u de code van uw gsm uit',
          blocks: [
            { type: 'path', drawn: true, items: ['Instellingen', 'Face ID en toegangscode (of Touch ID en toegangscode)'] },
            { type: 'p', text: 'Uw iPhone vraagt meteen die code. Typ ze, en ga daarna terug. U verandert niets.' },
          ],
        },
        ...CODE_ONBEKEND,
      ],
      android: [
        {
          type: 'more',
          label: 'Zo probeert u de code van uw gsm uit',
          blocks: [
            {
              type: 'list',
              ordered: true,
              items: [
                'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: schermvergrendeling.',
                // On a OnePlus the search opens 'Apparaatontgrendeling' first, with the same line again (Robbe's phone, 29 December 2026).
                'Tik op de regel ‘Schermvergrendeling’. Soms staat er nog een woord bij, zoals ‘Type schermvergrendeling’. Ziet u daarna weer die regel? Tik er nog eens op.',
                'Uw gsm vraagt nu die code. Typ ze, en ga daarna terug. U verandert niets.',
              ],
            },
            { type: 'p', text: 'Vraagt uw gsm niets? Zet dan het scherm uit en weer aan, en typ uw code in plaats van uw vinger te gebruiken.' },
          ],
        },
        ...CODE_ONBEKEND,
      ],
    },
    {
      title: 'Kijk of er een update klaarstaat',
      blocks: [{ type: 'p', text: 'Installeer een update alleen als u de code van uw gsm kent, en ook de pincode van uw simkaart als die er een heeft.' }],
      ios: [
        ...TERUG_NA_UPDATE,
        { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'Software-update'] },
        { type: 'p', text: 'Staat er ‘Werk nu bij’ of ‘Download en installeer’? Tik erop. Uw gsm vraagt dan uw code. Dat is in orde: het is uw eigen gsm die vraagt.' },
        { type: 'ok', text: 'er staat ‘iOS is bijgewerkt’ of ‘Uw software is bijgewerkt’.' },
      ],
      android: [
        ...TERUG_NA_UPDATE,
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen (het tandwiel). Tik bovenaan op het vergrootglas of het zoekvak, en typ: update.',
            'Tik op de regel over de updates van uw gsm. Die heet bijvoorbeeld ‘Software-update’, ‘Software bijwerken’ of ‘Systeemupdates’.',
            'Kijk of er een update klaarstaat. Soms tikt u daarvoor eerst op ‘Controleren op updates’ of ‘Downloaden en installeren’.',
            'Is er een update? Tik op ‘Nu installeren’ of ‘Installeren’. Uw gsm haalt de update binnen en start daarna opnieuw op.',
          ],
        },
        {
          type: 'more',
          label: 'Ik vind het niet',
          blocks: [
            { type: 'p', text: 'Vindt u de regel niet? Soms tikt u eerst op ‘Systeem en updates’. Of schuif door de lijst in Instellingen: de updates staan er zelf in, of onder ‘Systeem’.' },
            { type: 'p', text: 'Ziet u alleen ‘Google Play-systeemupdate’? Dat is iets anders, die hebt u hier niet nodig.' },
          ],
        },
        { type: 'ok', text: 'er staat dat uw software up-to-date is.' },
      ],
    },
    {
      title: 'Zet automatische updates aan',
      blocks: [{ type: 'p', text: 'Uw gsm kan zelf naar updates zoeken en ze binnenhalen. U hoeft er dan niet meer aan te denken. Kijk of dat bij u aanstaat.' }, { type: 'p', text: 'Doe dit alleen als u de codes van uw gsm kent (stap 1).' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'Software-update', 'Automatische updates'] },
        { type: 'p', text: 'Zet de schakelaar ‘Installeer automatisch’ aan. Aan is groen. Staat hij al aan? Dan hoeft u niets te veranderen.' },
        { type: 'p', text: 'Ziet u nog andere schakelaars, of staan er andere woorden? Dat is zo op een oudere iPhone. Zet dan alle schakelaars op dit scherm aan.' },
        { type: 'ok', text: 'elke schakelaar op dit scherm groen is.' },
        { type: 'p', text: 'Wat gebeurt er voortaan? Is er een update, dan krijgt u eerst een melding. Uw iPhone installeert de update daarna ’s nachts, als hij aan de lader ligt en wifi heeft.' },
        { type: 'tip', text: 'Na een update vraagt uw iPhone zijn eigen code, en soms ook de pincode van uw simkaart.' },
      ],
      android: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Open opnieuw de pagina met de updates, zoals in de vorige stap.',
            'Zoek een regel met het woord ‘automatisch’, bijvoorbeeld ‘Automatisch downloaden via wifi’ of ‘Automatisch bijwerken’.',
            'Ziet u die niet? Tik rechtsboven op het tandwiel of op de drie puntjes ⋮. Vaak zit het daarachter.',
            'Zet alles aan wat updates automatisch downloadt of installeert. Een schakelaar staat aan als het bolletje rechts staat.',
          ],
        },
        { type: 'p', text: 'Vindt u nergens het woord ‘automatisch’? Dan hoeft u niets aan te zetten. Volgens Google komen de meeste updates op een Android-gsm vanzelf.' },
        { type: 'ok', text: 'de schakelaar aanstaat. Heeft uw gsm geen schakelaar? Dan is deze stap ook klaar.' },
        { type: 'p', text: 'Wat gebeurt er voortaan? Soms installeert uw gsm een update vanzelf, ’s nachts. Soms krijgt u eerst een melding, met de vraag om de update te installeren of om opnieuw op te starten. Doe dat op een moment dat u uw gsm even niet nodig hebt, bijvoorbeeld voor u gaat slapen.' },
        { type: 'tip', text: 'Leg uw gsm tijdens een update aan de lader. Daarna vraagt hij de code van uw gsm, en soms ook de pincode van uw simkaart.' },
      ],
    },
    {
      title: 'Krijgt uw gsm nog beveiligingsupdates?',
      blocks: [
        { type: 'p', text: '‘Up-to-date’ betekent alleen dat er niets nieuws klaarstaat. Het zegt niet of de fabrikant uw gsm nog bijwerkt. Een oude gsm kan altijd ‘up-to-date’ zijn, en toch al jaren geen beveiligingsupdates meer krijgen.' },
        { type: 'system-check' },
      ],
      ios: [
        { type: 'p', text: 'Zelf nakijken:' },
        { type: 'path', drawn: { look: true }, items: ['Instellingen', 'Algemeen', 'Over (oudere iOS: ‘Info’)', 'iOS-versie'] },
        { type: 'p', text: 'Staat er iOS 27? Dan is uw iPhone helemaal bijgewerkt. Kan uw iPhone niet naar de nieuwste versie, ook niet bij Software-update? Dan krijgt hij binnenkort geen updates meer. Denk stilaan aan een nieuwe.' },
      ],
      android: [
        { type: 'p', text: 'Zelf nakijken: zoek de datum van de laatste beveiligingsupdate.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen en tik op de regel over uw toestel. Die heet bijvoorbeeld ‘Over de telefoon’, ‘Over apparaat’ of ‘Telefoon info’, en staat vaak helemaal onderaan.',
            'Zoek daar ‘Android-beveiligingsupdate’. Schuif naar beneden als u het niet meteen ziet.',
            'Staat het er niet? Tik dan op ‘Android-versie’, ‘Versie’ of ‘Software-informatie’, en zoek het daar.',
          ],
        },
        { type: 'p', text: 'Onder die woorden staat een datum, bijvoorbeeld 1 november 2026. Is die minder dan zes maanden oud? Dan is alles in orde.' },
        { type: 'p', text: 'Is de datum ouder? Hebt u de update van stap 2 nog niet geïnstalleerd, dan zegt dat nog niets. Zoek dan eerst nog eens naar updates. Blijft de datum daarna meer dan zes maanden oud? Dan krijgt uw gsm geen beveiligingsupdates meer. In de volgende stap leest u wat u dan het best doet.' },
        { type: 'ok', text: 'u de datum gevonden hebt.' },
      ],
    },
    {
      title: 'Wat als uw gsm geen updates meer krijgt?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Was alles in orde in de vorige stap? Dan hoeft u dit niet te lezen, en gaat u verder.' },
        { type: 'p', text: 'Krijgt uw gsm geen updates meer? Dan is hij niet meteen onveilig, maar het risico groeit elke maand. Tot u een nieuwe hebt:' },
        { type: 'list', items: ['Installeer geen nieuwe apps meer.', 'Laat de apps die u hebt wel bijwerken.', 'Doe uw bankzaken liever op een ander toestel.'] },
        { type: 'tip', text: 'Koopt u een nieuwe gsm? In de EU moeten nieuwe modellen sinds juni 2025 minstens vijf jaar updates krijgen, gerekend vanaf het moment dat het model niet meer verkocht wordt. Vraag in de winkel hoe lang uw keuze updates krijgt.' },
        { type: 'p', text: 'Weet u niet of uw gsm nog updates krijgt? Vraag het gratis in een digibank (bel 1700) of in de winkel waar u hem kocht.' },
      ],
    },
    {
      title: 'Laat ook uw apps automatisch bijwerken',
      blocks: [{ type: 'p', text: 'Ook apps, zoals WhatsApp en uw bankapp, krijgen beveiligingsupdates.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Apps', 'App Store', 'App-updates: aan'] },
        { type: 'p', text: 'Zet ‘App-updates’ aan. Op een oudere iPhone staat App Store meteen in Instellingen, zonder ‘Apps’.' },
        { type: 'p', text: 'Staat ‘Gebruik mobiele data’ hier ook? Zet het aan als u een grote databundel hebt. Anders wachten de updates tot u op wifi zit. Beide zijn in orde.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Open de Play Store', 'Tik rechtsboven op uw foto of letter', 'Instellingen', 'Netwerkvoorkeuren', 'Apps automatisch updaten'] },
        { type: 'p', text: 'U krijgt een paar keuzes. Dit zijn de belangrijkste (de woorden verschillen soms een beetje):' },
        { type: 'list', items: ['Via elk netwerk: apps werken zich ook bij via uw mobiele data (4G of 5G). Updates komen sneller, maar gebruiken een deel van uw databundel.', 'Alleen via wifi: apps werken zich alleen bij op wifi, bijvoorbeeld thuis. Dat kost geen mobiele data, maar updates wachten tot u op wifi zit.'] },
        { type: 'tip', text: 'Hebt u wifi thuis? Kies ‘Alleen via wifi’. Geen wifi thuis, of een onbeperkte databundel? Kies ‘Via elk netwerk’. Allebei zijn veilig. Alleen ‘Apps niet automatisch updaten’ is een slechte keuze.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm houdt zichzelf voortaan bij',
  doneText: [
    'Krijgt u een melding over een update? Open dan zelf Instellingen, en kijk of ze klaarstaat. Zo ja, dan mag u ze gerust installeren.',
    'Echte updates komen nooit via een sms, een e-mail of een pop-up op een website. Zo’n bericht is altijd vals.',
  ],
  checkedOn: null,
};

const TERUG_TIP: Block = { type: 'tip', text: 'Leest u De Huisbewaarder in een browser, zoals Chrome of Safari? Tik dan op het kaartje van die browser. Vindt u het niet? Open De Huisbewaarder opnieuw zoals u altijd doet: u gaat verder waar u was.' };

/** Someone who always uses a finger or face, and never needed the code. */
const OUDE_CODE_VERGETEN: Block = { type: 'warn', text: 'Kent u uw oude code niet meer, omdat u altijd uw vinger of gezicht gebruikt? Probeer hooguit drie keer. Zet uw gsm dan niet uit: na een herstart werkt alleen de code. Maak eerst een back-up (opdracht ‘Maak een back-up van uw gsm’), en vraag hulp aan iemand die u vertrouwt.' };

/** Only after the change: otherwise the booklet can hold a code that isn't on the phone. */
const SCHRIJF_DE_CODE: Block = { type: 'p', text: 'Gelukt? Schrijf de nieuwe code nu in uw wachtwoordboekje thuis, op de bladzijde ‘Gsm’. Leg ze nooit op een briefje bij uw gsm.' };

export const schermslot: Mission = {
  id: 'schermslot',
  room: 'ramen',
  title: 'Zet een slot op uw gsm',
  minutes: 15,
  why: [
    'Op uw gsm staan uw berichten, foto’s, bankapp en e-mail. Zonder slot kan iedereen die uw gsm vindt of steelt daar zomaar bij.',
    'Een code, uw vingerafdruk of uw gezicht houdt hen buiten.',
  ],
  changes: [
    'U opent uw gsm voortaan met een code, of met uw vingerafdruk of gezicht. De code blijft altijd de reservesleutel.',
    'Uw gsm gaat vanzelf op slot als u hem even laat liggen.',
    'De tekst van een bericht verschijnt pas als u uw gsm opent.',
  ],
  needs: ['Uw gsm', 'Een code van 6 cijfers die u kunt onthouden', 'Uw wachtwoordboekje'],
  steps: [
    {
      // The first task that sends people to another app. Android: support.google.com/android/answer/9079646 and 9079644 (Dutch). iPhone: support.apple.com/118408. Read on 29 December 2026.
      // The middle button is always the home button. The other two can change places, and the shapes differ: a square is 'home' on one phone and 'open apps' on another (samsung.com/nl, and Robbe's phone, 30 December 2026). So never name a shape for it.
      title: 'Oefen eerst: naar Instellingen, en terug',
      blocks: [
        { type: 'p', text: 'In veel opdrachten gaat u even naar een andere app, zoals Instellingen. De Huisbewaarder blijft intussen openstaan. Oefen nu één keer hoe u weggaat, en hoe u terugkomt. Lees eerst alles.' },
      ],
      ios: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Zo gaat u naar uw beginscherm: veeg vanaf de onderrand van het scherm omhoog. Heeft uw iPhone een ronde knop onderaan? Druk daar één keer op.',
            'Open de app Instellingen (het tandwiel). Verander er niets.',
            'Zo komt u terug: veeg vanaf de onderrand omhoog tot in het midden van het scherm, en houd uw vinger daar even stil. Met een ronde knop: druk er twee keer snel na elkaar op.',
            'U ziet de apps die openstaan, als kaartjes naast elkaar. Veeg tot u De Huisbewaarder ziet, en tik erop.',
          ],
        },
        TERUG_TIP,
        { type: 'ok', text: 'u deze uitleg weer ziet.' },
      ],
      android: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Zo gaat u naar uw startscherm: tik op de middelste van de drie knoppen, helemaal onderaan uw scherm. Staan daar geen knoppen? Veeg dan vanaf de onderrand van het scherm omhoog.',
            'Open de app Instellingen (het tandwiel). Verander er niets.',
            'Zo komt u terug: kijk naar de knop links en de knop rechts van het midden. Eén van die twee is een pijltje of een driehoekje dat naar links wijst. Tik op de andere. Geen knoppen? Veeg vanaf de onderrand omhoog, en houd uw vinger even stil voor u hem optilt.',
            'U ziet de apps die openstaan, als kaartjes naast elkaar. Veeg tot u De Huisbewaarder ziet, en tik erop.',
          ],
        },
        TERUG_TIP,
        { type: 'ok', text: 'u deze uitleg weer ziet.' },
      ],
    },
    {
      title: 'Kies een goede code voor uw gsm',
      // Only for a code that is on the phone: someone who just has one in mind still has to do the next step (Robbe, 30 December 2026).
      skips: [{ label: 'Er staat al een goede code op mijn gsm: naar stap 4', steps: 2 }],
      blocks: [
        { type: 'p', text: 'Het gaat om de code waarmee u uw gsm opent. Die bestaat ook als u meestal uw vinger of gezicht gebruikt.' },
        { type: 'p', text: 'Staat er al een code op uw gsm? Is ze minstens 6 cijfers lang, kan niemand ze raden, en kent u ze nog? Houd ze dan. Schrijf ze in uw wachtwoordboekje thuis, op de bladzijde ‘Gsm’, en ga naar stap 4.' },
        { type: 'p', text: 'Staat er nog geen code op, of is ze te kort of makkelijk te raden? Kies dan nu een nieuwe: 6 cijfers die niemand kan raden, maar die u wel onthoudt. In de volgende stap zet u ze op uw gsm.' },
        { type: 'warn', text: 'Niet: 123456, 000000, 111111, uw geboortejaar, uw huisnummer of uw bankkaartcode.' },
        { type: 'p', text: 'Neem voor uw gsm, uw bankkaart, uw bankapp en itsme telkens een andere code. Kent iemand er één, dan blijft de rest op slot.' },
      ],
    },
    {
      title: 'Zet het slot aan',
      skips: [{ label: 'Ik ken mijn oude code niet meer', later: true, help: true }],
      blocks: [
        { type: 'p', text: 'Zet nu de code die u net koos op uw gsm. Had u al een code of een patroon? Dan vervangt u die.' },
        OUDE_CODE_VERGETEN,
      ],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Face ID en toegangscode (of Touch ID en toegangscode)', 'Zet code aan'] },
        { type: 'p', text: 'Had u al een code? Dan staat er in de plaats een regel om uw code te wijzigen. Tik daarop.' },
        { type: 'p', text: 'Typ uw nieuwe code twee keer. Uw iPhone vraagt soms eerst uw oude code: dat is in orde.' },
        SCHRIJF_DE_CODE,
        { type: 'ok', text: 'uw iPhone ‘Zet code uit’ toont. Dat betekent dat ze aanstaat.' },
      ],
      android: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: schermvergrendeling.',
            // On a OnePlus the search opens 'Apparaatontgrendeling' first, with the same line again (Robbe's phone, 29 December 2026).
            'Tik op de regel ‘Schermvergrendeling’. Soms staat er nog een woord bij, zoals ‘Type schermvergrendeling’. Ziet u daarna weer die regel? Tik er nog eens op.',
            'Kies ‘Pincode’, of een andere keuze met cijfers. Vraagt uw gsm eerst uw oude code? Dat is in orde.',
            'Typ uw nieuwe code twee keer en tik op ‘Bevestigen’ of ‘OK’.',
          ],
        },
        { type: 'p', text: 'Vindt u zo niets? Kijk dan in Instellingen onder ‘Vergrendelscherm’ of ‘Beveiliging en privacy’.' },
        SCHRIJF_DE_CODE,
        { type: 'ok', text: 'er bij ‘Schermvergrendeling’ staat dat u een pincode gebruikt. Soms staat er ‘Numeriek’.' },
      ],
    },
    {
      title: 'Ontgrendelen met uw vingerafdruk of gezicht',
      skips: [{}],
      blocks: [
        { type: 'p', text: 'Gebruikt u al uw vinger of gezicht? Dan is deze stap klaar.' },
        { type: 'p', text: 'Niet verplicht, wel handig: dan hoeft u niet telkens uw code te typen, en ziet niemand ze over uw schouder. Wilt u het niet? Sla deze stap dan over.' },
        { type: 'p', text: 'Uw vingerafdruk of gezicht blijft op uw gsm zelf. Ze worden nergens naartoe gestuurd.' },
        { type: 'p', text: 'Uw code blijft de reservesleutel. Uw gsm vraagt ze altijd na het opnieuw opstarten, en als uw vinger of gezicht een paar keer niet herkend wordt. Onthoud ze dus goed.' },
      ],
      ios: [
        { type: 'p', text: 'iPhone met Face ID (geen ronde knop onderaan):' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Face ID en toegangscode', 'Configureer Face ID'] },
        { type: 'p', text: 'iPhone met een ronde knop onderaan (Touch ID):' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Touch ID en toegangscode', 'Voeg een vingerafdruk toe'] },
        { type: 'tip', text: 'Bij Touch ID: voeg uw twee duimen toe, of de vinger waarmee u uw gsm meestal vasthoudt.' },
      ],
      android: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: vingerafdruk.',
            'Tik op de regel over ontgrendelen met uw vingerafdruk. Die heet bijvoorbeeld ‘Vingerafdruk’, ‘Vingerafdrukken’, ‘Pixel Imprint’ of ‘Ontgrendelen via gezichtsherkenning en met vingerafdruk’.',
            'Uw gsm vraagt nu uw code. Dat is in orde.',
            'Leg uw vinger een paar keer op de sensor, zoals uw gsm toont.',
          ],
        },
        { type: 'p', text: 'Vindt u niets? Kijk onder ‘Beveiliging en privacy’. Staat het daar ook niet? Dan heeft uw gsm geen vingerafdruklezer, en slaat u deze stap over.' },
        { type: 'tip', text: 'Kies liever uw vingerafdruk dan uw gezicht. Op veel Android-gsm’s gebruikt gezichtsherkenning alleen de gewone camera en is ze minder veilig. Voeg uw twee duimen toe.' },
      ],
    },
    {
      title: 'Laat uw gsm snel op slot gaan',
      blocks: [{ type: 'p', text: 'Uw gsm moet vanzelf op slot gaan als u hem even laat liggen, bijvoorbeeld op café of in de wachtzaal.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Weergave (oudere iOS: ‘Beeldscherm en helderheid’)', 'Automatisch slot'] },
        { type: 'p', text: 'Kies 1 of 2 minuten. Een iPhone gaat meteen op slot zodra het scherm uitgaat.' },
        { type: 'p', text: 'Vindt u het niet? Zoek in Instellingen naar ‘automatisch slot’.' },
      ],
      android: [
        { type: 'p', text: 'Uw gsm gaat op slot kort nadat het scherm vanzelf donker wordt. U kiest zelf na hoeveel tijd het scherm donker wordt.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open Instellingen en tik op de regel over het scherm. Die heet bijvoorbeeld ‘Scherm’, ‘Display’ of ‘Weergave en helderheid’.',
            'Zoek de regel die zegt na hoeveel tijd het scherm uitgaat, bijvoorbeeld ‘Time-out voor scherm’ of ‘Automatisch scherm uitschakelen’. Er staat een aantal seconden of minuten bij.',
            'Tik erop en kies 1 of 2 minuten. Is het korter, dan wordt het scherm donker terwijl u nog leest. Is het langer, dan blijft uw gsm te lang open.',
          ],
        },
        { type: 'p', text: 'Probeer het meteen. Leg uw gsm neer en wacht tot het scherm donker wordt. Tel dan nog tot tien, en druk kort op de aan-uitknop aan de zijkant.' },
        { type: 'ok', text: 'uw gsm dan uw code, vinger of gezicht vraagt. Ziet u alleen de klok? Veeg dan omhoog.' },
        { type: 'p', text: 'Vraagt uw gsm niets? Dan wacht hij te lang voordat hij op slot gaat. Typ in het zoekvak van Instellingen: vergrendelen. Zoek een regel zoals ‘Automatisch vergrendelen’ of ‘Vergrendelen na time-out voor scherm’, en kies ‘Onmiddellijk’ of ‘5 seconden’.' },
      ],
    },
    {
      title: 'Verberg de tekst van uw berichten',
      blocks: [
        { type: 'p', text: 'Krijgt u een sms met een code? Dan is die vaak te lezen op uw scherm, ook als uw gsm op slot is. Wie uw gsm in handen heeft, kan ze dan gebruiken.' },
        { type: 'p', text: 'Met deze instelling ziet u wel dat er een bericht is. De tekst verschijnt pas als u uw gsm opent.' },
      ],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Meldingen', 'Toon voorvertoningen'] },
        { type: 'p', text: 'Kies ‘Indien ontgrendeld’.' },
      ],
      android: [
        { type: 'path', items: ['Instellingen', 'Meldingen', 'Meldingen op vergrendelscherm'] },
        { type: 'p', text: 'Kies de regel die gevoelige inhoud verbergt als uw gsm op slot is. Zoek naar de woorden ‘gevoelige’ of ‘inhoud verbergen’.' },
        { type: 'p', text: 'Vindt u het niet? Typ ‘vergrendelscherm’ in het zoekvak van Instellingen. Lukt het ook dan niet, ga dan verder: uw gsm zit al op slot.' },
      ],
    },
    {
      title: 'Een handige gewoonte',
      blocks: [
        { type: 'p', text: 'Legt u uw gsm neer? Druk één keer kort op de aan-uitknop aan de zijkant. Uw gsm gaat dan meteen op slot.' },
        { type: 'ok', text: 'uw gsm na een tweede druk op die knop uw code, vinger of gezicht vraagt. Ziet u alleen de klok? Veeg dan omhoog.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm zit op slot',
  doneText: [
    'U opent uw gsm voortaan met uw code, vinger of gezicht.',
    'Na het opnieuw opstarten vraagt uw gsm altijd uw code. Dat is normaal.',
    'Vraagt iemand ooit naar de code van uw gsm, ‘om te helpen’? Geef ze niet. Typ de code liever zelf in, terwijl die persoon u met de rest helpt.',
  ],
  checkedOn: null,
};
