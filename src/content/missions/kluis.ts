import type { Mission } from '../types';

/** Kluis: bank, payments, investments. Belgian context: Fraudstop 078 170 170, name check on transfers, Wero. */

export const bankNummer: Mission = {
  id: 'bank-nummer',
  room: 'kluis',
  title: 'Bewaar het echte nummer van uw bank',
  minutes: 5,
  why: [
    'Oplichters bellen vaak ‘namens de bank’, ‘Card Stop’ of ‘de politie’. Ze kunnen zelfs een echt nummer op uw scherm laten verschijnen.',
    'Kent u het echte nummer, en belt u altijd zelf, dan kunnen ze u niet beetnemen.',
  ],
  changes: ['Het echte nummer van uw bank staat in uw contacten en op uw noodkaart.'],
  needs: ['Uw bankkaart', 'Uw gsm'],
  steps: [
    {
      title: 'Zoek het echte nummer',
      blocks: [
        { type: 'p', text: 'Het staat op de achterkant van uw bankkaart, of op de website van uw bank. Typ het adres van de website zelf in.' },
        { type: 'warn', text: 'Neem nooit een nummer over uit een sms, mail of advertentie.' },
      ],
    },
    {
      title: 'Zet het in uw contacten',
      blocks: [{ type: 'p', text: 'Geef het contact een duidelijke naam, zoals: Mijn bank (echt).' }],
      ios: [{ type: 'path', items: ['Telefoon', 'Contacten', '+'] }],
      android: [{ type: 'path', items: ['Contacten', '+'] }],
    },
    {
      title: 'Zet het op uw noodkaart',
      blocks: [{ type: 'card-form' }],
    },
    {
      title: 'De gouden regel: ophangen en zelf bellen',
      blocks: [
        { type: 'p', text: 'Belt iemand van ‘de bank’ en gaat het over geld, codes of een verdachte betaling? Hang op. Wacht even. Bel zelf het nummer uit uw contacten.' },
        {
          type: 'example',
          from: 'Oproep: Mijn bank (echt)',
          message: '“Goedemiddag, de fraudedienst hier. Er is een verdachte betaling op uw rekening. Om uw geld te beschermen, moet u het nu naar een veilige rekening overzetten.”',
          answer: 'scam',
          explain: 'Ook al staat er ‘Mijn bank’ op uw scherm: een bank vraagt nooit om geld over te zetten. Oplichters kunnen elk nummer op uw scherm laten verschijnen. Hang op en bel zelf.',
        },
      ],
    },
  ],
  doneTitle: 'U kent het echte nummer',
  doneText: [
    'Twijfelt u ooit aan een oproep, mail of sms van uw bank? Hang op of sluit het bericht. Bel zelf het nummer uit uw contacten.',
    'Een echte bankmedewerker vindt dat altijd goed.',
  ],
  checkedOn: null,
};

export const bankMeldingen: Mission = {
  id: 'bank-meldingen',
  room: 'kluis',
  title: 'Zie elke betaling meteen',
  minutes: 10,
  why: [
    'Met een melding bij elke betaling ziet u een vreemde betaling binnen de minuut, en niet pas weken later op uw rekeninguittreksel.',
    'Hoe sneller u belt, hoe groter de kans dat het geld nog tegengehouden kan worden.',
  ],
  changes: ['U krijgt een berichtje van uw bankapp bij elke betaling of overschrijving.', 'U meldt zich aan met uw vingerafdruk of gezicht, zodat niemand uw code ziet.'],
  needs: ['Uw gsm', 'De app van uw bank, of uw bankkaart en kaartlezer om ze te installeren'],
  steps: [
    {
      title: 'Gebruik de echte app van uw bank',
      blocks: [
        { type: 'p', text: 'Installeer de app alleen uit de App Store of de Play Store. Kijk bij de maker: daar moet de naam van uw bank staan.' },
        { type: 'warn', text: 'Installeer nooit een bankapp via een link in een sms, mail of WhatsApp.' },
      ],
    },
    {
      title: 'Aanmelden met vingerafdruk of gezicht',
      blocks: [
        { type: 'p', text: 'Zoek in de instellingen van uw bankapp naar ‘vingerafdruk’, ‘Face ID’ of ‘biometrie’ en zet het aan.' },
        { type: 'tip', text: 'Zo hoeft u uw code niet te typen op plaatsen waar iemand kan meekijken.' },
      ],
    },
    {
      title: 'Zet meldingen aan in de bankapp',
      blocks: [
        { type: 'p', text: 'Zoek in uw bankapp naar ‘Meldingen’ of ‘Notificaties’. Elke bank doet het anders. Kies minstens:' },
        { type: 'list', items: ['elke betaling met uw kaart', 'elke overschrijving', 'aanmelden op een nieuw toestel'] },
      ],
    },
    {
      title: 'Laat uw gsm de meldingen toe',
      blocks: [{ type: 'p', text: 'Uw gsm moet de bankapp ook toestaan om meldingen te tonen.' }],
      ios: [{ type: 'path', items: ['Instellingen', 'Meldingen', 'uw bankapp', 'Sta meldingen toe'] }],
      android: [{ type: 'path', items: ['Instellingen', 'Meldingen', 'App-meldingen', 'uw bankapp'] }],
    },
    {
      title: 'Wat doet u bij een vreemde melding?',
      blocks: [
        { type: 'list', items: ['Blokkeer uw kaart in de app, als dat kan.', 'Bel Fraudstop: 078 170 170, of het echte nummer van uw bank.', 'Doe daarna aangifte bij de politie.'] },
      ],
    },
  ],
  doneTitle: 'U ziet elke betaling meteen',
  doneText: [
    'Krijgt u een melding van een betaling die u niet deed? Bel meteen Fraudstop: 078 170 170. Dag en nacht.',
    'Een melding is geen reden om ergens op te tikken. Open zelf uw bankapp om te kijken.',
  ],
  checkedOn: null,
};

export const bankLimieten: Mission = {
  id: 'bank-limieten',
  room: 'kluis',
  title: 'Zet uw limieten laag',
  minutes: 10,
  why: [
    'Een limiet is het bedrag dat er per dag of per week van uw rekening kan vertrekken. Hoe lager, hoe minder een oplichter kan wegnemen.',
    'Belgische banken zetten de standaardlimieten nu lager, en laten u wachten als u ze verhoogt. Dat wachten beschermt u.',
  ],
  changes: [
    'Grote betalingen blijven mogelijk: u verhoogt de limiet even, en zet ze daarna terug.',
    'U weet hoe u uw kaart zelf blokkeert.',
  ],
  needs: ['Uw gsm met de app van uw bank'],
  steps: [
    {
      title: 'Bekijk uw limieten',
      blocks: [{ type: 'p', text: 'Zoek in uw bankapp naar ‘Limieten’. Er is meestal een limiet voor overschrijvingen en een voor uw kaart.' }],
    },
    {
      title: 'Kies wat u echt nodig hebt',
      blocks: [
        { type: 'p', text: 'Hoeveel betaalt u gewoonlijk per week? Denk aan huur, boodschappen en rekeningen. Kies een limiet net daarboven.' },
        { type: 'tip', text: 'Een wachttijd als u de limiet verhoogt, is een bescherming. Zo hebt u tijd om na te denken.' },
      ],
    },
    {
      title: 'Stel uw kaart in',
      blocks: [
        { type: 'p', text: 'Zoek in uw bankapp naar de instellingen van uw kaart. Zet uit wat u niet gebruikt:' },
        { type: 'list', items: ['betalen in het buitenland, als u niet reist', 'online betalen, als u nooit online koopt', 'een lagere limiet voor contactloos betalen'] },
      ],
    },
    {
      title: 'Weet hoe u uw kaart blokkeert',
      blocks: [
        { type: 'p', text: 'Zoek in uw bankapp naar ‘kaart blokkeren’ of ‘kaart tijdelijk vergrendelen’. Lukt dat niet: bel 078 170 170.' },
        { type: 'warn', text: 'Vraagt iemand aan de telefoon om uw limiet te verhogen? Dat is altijd oplichting. Hang op.' },
      ],
    },
  ],
  doneTitle: 'Uw limieten beschermen u',
  doneText: ['Moet u eens een groot bedrag betalen? Verhoog de limiet zelf, in uw bankapp, en zet ze daarna terug.'],
  checkedOn: null,
};

export const bankNooit: Mission = {
  id: 'bank-nooit',
  room: 'kluis',
  title: 'Wat uw bank nooit vraagt',
  minutes: 5,
  why: [
    'Oplichters doen zich voor als uw bank, Card Stop, de politie of de FSMA. Ze zijn vriendelijk, overtuigend en hebben haast.',
    'Er zijn vier dingen die een echte bank nooit vraagt. Kent u die, dan herkent u bijna elke truc.',
  ],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Vier dingen die nooit gebeuren',
      blocks: [
        {
          type: 'list',
          items: [
            'Geld overzetten naar een ‘veilige rekening’.',
            'Codes doorgeven: van uw kaartlezer, uw bankapp, itsme of een sms.',
            'Een app installeren zodat ‘een medewerker kan meekijken’.',
            'Uw bankkaart meegeven aan een koerier, of in een envelop steken.',
          ],
        },
        { type: 'warn', text: 'Vraagt iemand een van deze vier? Dan is het oplichting. Hoe echt het ook lijkt.' },
      ],
    },
    {
      title: 'Oefen: echt of oplichting?',
      blocks: [
        {
          type: 'example',
          from: 'Sms van “Bank”',
          message: 'Uw bankkaart vervalt vandaag. Verleng ze hier om blokkering te voorkomen: bank-kaart-verlengen.be',
          answer: 'scam',
          explain: 'Een nieuwe kaart komt vanzelf met de post. Een bank stuurt geen link om iets te ‘verlengen’.',
        },
        {
          type: 'example',
          from: 'Oproep',
          message: '“Hier Card Stop. Uw kaart is gekopieerd. Een collega komt ze vanavond bij u ophalen, steek ze in een envelop met uw pincode.”',
          answer: 'scam',
          explain: 'Niemand komt ooit uw kaart ophalen. Uw pincode geeft u aan niemand.',
        },
        {
          type: 'example',
          from: 'Melding van uw eigen bankapp',
          message: 'Betaling van € 23,40 met uw kaart bij de supermarkt.',
          answer: 'real',
          explain: 'Een melding over een betaling die u zelf deed, zonder link en zonder vraag. Twijfelt u? Open zelf de app.',
        },
      ],
    },
    {
      title: 'Is het toch gebeurd?',
      blocks: [
        { type: 'p', text: 'Schaam u niet: oplichters zijn professionals. Snel handelen helpt.' },
        { type: 'link', label: 'Er ging iets mis: wat nu?', href: '#/hulp' },
      ],
    },
  ],
  doneTitle: 'U kent de trucs',
  doneText: ['Twijfelt u? Hang op en bel zelf uw bank, met het nummer uit uw contacten. Wie haast maakt, is verdacht.'],
  checkedOn: null,
};

export const naamcheck: Mission = {
  id: 'naamcheck',
  room: 'kluis',
  title: 'De naamcontrole bij overschrijvingen',
  minutes: 5,
  why: [
    'Sinds oktober 2025 kijkt uw bank bij een overschrijving of de naam van de ontvanger past bij het rekeningnummer.',
    'Oplichters sturen vaak een rekeningnummer dat bij iemand anders hoort. De naamcontrole verraadt dat, als u erop let.',
  ],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Wat ziet u bij een overschrijving?',
      blocks: [
        { type: 'p', text: 'Na het invullen ziet u een van deze drie berichten. De woorden verschillen per bank:' },
        {
          type: 'list',
          items: [
            'De naam klopt: u mag verder.',
            'De naam klopt bijna: de bank toont de juiste naam. Kijk goed of dat de persoon is die u verwacht.',
            'De naam klopt niet: stop.',
          ],
        },
      ],
    },
    {
      title: 'De regel: klopt het niet, dan stopt u',
      blocks: [
        { type: 'p', text: 'Bel de ontvanger zelf op, op een nummer dat u al had. Vraag of het rekeningnummer klopt.' },
        { type: 'warn', text: 'Zegt iemand vooraf: ‘U zult een waarschuwing zien, dat is normaal’? Dat is een leugen. Stop.' },
        {
          type: 'example',
          from: 'WhatsApp, nieuw nummer',
          message: 'Hoi mama, ik heb een nieuw nummer. Kun je snel deze rekening betalen? De naam klopt niet, het is de rekening van een vriend.',
          answer: 'scam',
          explain: 'Een nieuw nummer, haast, en een naam die niet klopt. Bel uw kind op het oude nummer.',
        },
      ],
    },
  ],
  doneTitle: 'U let op de naam',
  doneText: ['Klopt de naam niet? Dan betaalt u niet, tot u zelf hebt nagebeld.'],
  checkedOn: null,
};

export const betaalapps: Mission = {
  id: 'betaalapps',
  room: 'kluis',
  title: 'Betaalapps en online winkelen',
  minutes: 10,
  why: [
    'Betalen met uw gsm is handig, en meestal veilig. Oplichters gebruiken het wel graag: met valse betaalverzoeken, QR-codes en webwinkels die niet bestaan.',
  ],
  changes: ['Uw betaalapps hebben een eigen wachtwoord en een tweede slot.', 'U weet hoe u een valse webwinkel herkent.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Wero, Bancontact en PayPal',
      blocks: [
        { type: 'p', text: 'Payconiq verdwijnt. In de plaats komen Wero en de Bancontact-app. Die werken via uw eigen bank, met dezelfde beveiliging.' },
        { type: 'p', text: 'Gebruikt u PayPal of een andere betaalapp met een eigen account? Geef die een eigen wachtwoord en zet het tweede slot aan, in de instellingen bij ‘Beveiliging’.' },
      ],
    },
    {
      title: 'Om geld te ontvangen, doet u niets',
      blocks: [
        { type: 'p', text: 'Verkoopt u iets? De koper betaalt u. U hoeft daarvoor nooit een code te scannen, een link te openen of iets te bevestigen.' },
        {
          type: 'example',
          from: 'Koper via 2dehands',
          message: 'Ik heb al betaald! Klik hier en vul uw kaartgegevens in om het geld te ontvangen.',
          answer: 'scam',
          explain: 'Om geld te ontvangen, vult u nooit kaartgegevens in. Dit is een valse pagina die uw rekening leeghaalt.',
        },
      ],
    },
    {
      title: 'Is die webwinkel echt?',
      blocks: [
        { type: 'list', items: ['Is de prijs veel te mooi?', 'Is de winkel pas sinds kort bekend?', 'Moet u overschrijven naar een buitenlandse rekening?'] },
        { type: 'p', text: 'Zoek de naam van de winkel samen met het woord ‘oplichting’ of ‘reviews’. Betaal liever met uw kaart of met Bancontact, dan kan uw bank soms nog helpen.' },
      ],
    },
    {
      title: 'Let op met QR-codes',
      blocks: [
        { type: 'p', text: 'Oplichters plakken soms een valse QR-code over een echte, bijvoorbeeld op een parkeerautomaat.' },
        { type: 'tip', text: 'Kijk na het scannen welke website of welke naam er verschijnt, vóór u betaalt.' },
      ],
    },
  ],
  doneTitle: 'U betaalt veilig met uw gsm',
  doneText: ['Geld ontvangen vraagt nooit iets van u. Vraagt iemand toch een code, link of scan? Stop.'],
  checkedOn: null,
};

export const beleggen: Mission = {
  id: 'beleggen',
  room: 'kluis',
  title: 'Beleggen en crypto: herken de fraude',
  minutes: 10,
  why: [
    'Beleggingsfraude kost Belgen elk jaar tientallen miljoenen euro. Per slachtoffer gaat het vaak om tienduizenden euro’s.',
    'Het begint meestal met een advertentie op Facebook of Instagram, met de naam van een bekende Belg, een bank of een krant.',
  ],
  needs: ['10 minuten'],
  steps: [
    {
      title: 'Zo gaat het meestal',
      blocks: [
        {
          type: 'list',
          items: [
            'Een advertentie of WhatsApp-groep met ‘experts’ die snelle winst beloven, soms met ‘AI-trading’.',
            'U begint met een klein bedrag. U ziet het ‘groeien’ op een website.',
            'U legt er meer bij. Wilt u geld terug, dan moet u eerst ‘belastingen’ of ‘kosten’ betalen.',
            'Het geld komt nooit terug.',
          ],
        },
      ],
    },
    {
      title: 'Controleer altijd bij de FSMA',
      blocks: [
        { type: 'p', text: 'De FSMA is de Belgische toezichthouder. Op haar website ziet u of een bedrijf mag werken in België, en welke bedrijven oplichters zijn.' },
        { type: 'link', label: 'Open fsma.be', href: 'https://www.fsma.be' },
        { type: 'tip', text: 'Gebruik de zoekfunctie op de website. Staat het bedrijf er niet bij als toegelaten? Betaal niet.' },
      ],
    },
    {
      title: 'Pas op voor ‘herstel’',
      blocks: [
        { type: 'p', text: 'Wie opgelicht is, wordt vaak opnieuw gebeld: door iemand die zegt dat hij uw geld kan terughalen, tegen betaling. Soms doet hij zich voor als de FSMA, de politie of een advocaat.' },
        { type: 'warn', text: 'De FSMA en de politie vragen nooit geld om uw geld terug te halen.' },
      ],
    },
    {
      title: 'Hebt u crypto?',
      blocks: [
        { type: 'p', text: 'Uw herstelzin (de 12 of 24 woorden) is de sleutel tot uw crypto. Bewaar ze op papier, thuis.' },
        { type: 'warn', text: 'Typ die woorden nooit op een website en geef ze aan niemand. Ook niet aan ‘de helpdesk’.' },
      ],
    },
  ],
  doneTitle: 'U herkent beleggingsfraude',
  doneText: [
    'Een goed beleggingsadvies komt nooit via een advertentie, een WhatsApp-groep of een onbekende beller.',
    'Twijfelt u? Vraag raad aan uw eigen bank, in het kantoor.',
  ],
  checkedOn: null,
};

export const KLUIS: Mission[] = [bankNummer, bankMeldingen, bankLimieten, bankNooit, naamcheck, betaalapps, beleggen];
