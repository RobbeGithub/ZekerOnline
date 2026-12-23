import type { Mission } from '../types';

/** Kluis: bank, payments, investments. Belgian context: Fraudstop 078 170 170, name check on transfers, Wero. */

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
        { type: 'p', text: 'Oplichters maken namaak-apps met hetzelfde logo als uw bank. Daarom installeert u de app alleen via de knop hieronder, of zelf uit de App Store of de Play Store.' },
        { type: 'bank-app' },
        { type: 'p', text: 'Hebt u de app al? Kijk dan gewoon of het de juiste is: dezelfde naam en dezelfde maker. Installeren hoeft niet opnieuw.' },
        { type: 'p', text: 'Nieuw? Installeer de app en open ze. Uw bank legt zelf uit hoe u ze activeert, meestal met itsme of met uw bankkaart en kaartlezer.' },
        { type: 'warn', text: 'Installeer nooit een bankapp via een link in een sms, mail of WhatsApp. Ook niet als het bericht van uw bank lijkt te komen.' },
      ],
    },
    {
      title: 'Aanmelden met vingerafdruk of gezicht',
      blocks: [
        { type: 'path', items: ['Open uw bankapp en meld u aan', 'Tik op ‘Instellingen’, ‘Profiel’ of het tandwiel', 'Zoek ‘vingerafdruk’, ‘Face ID’ of ‘biometrie’', 'Zet het aan'] },
        { type: 'p', text: 'Uw bankapp vraagt daarbij uw geheime code van de app. Dat is in orde: u typt ze zelf in uw eigen app.' },
        { type: 'tip', text: 'Zo hoeft u uw code niet te typen op plaatsen waar iemand kan meekijken.' },
        { type: 'ok', text: 'uw bankapp opent met uw vinger of gezicht.' },
      ],
    },
    {
      title: 'Zet meldingen aan in de bankapp',
      blocks: [
        { type: 'path', items: ['Open uw bankapp en meld u aan', 'Tik op ‘Instellingen’, ‘Profiel’ of het tandwiel', 'Zoek ‘Meldingen’, ‘Berichten’ of ‘Notificaties’'] },
        { type: 'p', text: 'Elke bank doet het een beetje anders. Zet minstens deze meldingen aan:' },
        { type: 'list', items: ['elke betaling met uw kaart', 'elke overschrijving', 'aanmelden op een nieuw toestel'] },
        { type: 'tip', text: 'Vindt u het niet? Vraag het in uw bankkantoor of aan de klantendienst. Bel daarvoor niet naar Fraudstop: dat is alleen voor noodgevallen.' },
      ],
    },
    {
      title: 'Laat uw gsm de meldingen toe',
      blocks: [{ type: 'p', text: 'Uw gsm moet de bankapp ook toestaan om meldingen te tonen.' }],
      ios: [{ type: 'path', drawn: true, items: ['Instellingen', 'Meldingen', 'Tik op uw bankapp', 'Sta meldingen toe: aan'] }],
      android: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Meldingen (soms: ‘Meldingen en Snelle instellingen’)', 'App-meldingen', 'Uw bankapp: aan'] },
        { type: 'p', text: 'Ziet u meteen een lijst met apps, of staat er geen schakelaar? Tik dan op uw bankapp, en zet de meldingen daar aan.' },
        { type: 'tip', text: 'Staat uw bankapp er niet bij? De lijst toont soms alleen de apps van de laatste dagen. Kies dan ‘Alles beheren’ of ‘Alle’.' },
      ],
    },
    {
      title: 'Wat doet u bij een vreemde melding?',
      blocks: [
        { type: 'p', text: 'Probeer het eens: betaal iets kleins met uw kaart, bijvoorbeeld in de winkel. Krijgt u binnen een minuut een melding? Dan werkt het.' },
        { type: 'p', text: 'Ziet u ooit een betaling die u niet deed:' },
        { type: 'list', items: ['Blokkeer uw kaart in de app, als dat kan.', 'Bel Fraudstop: 078 170 170, of de fraudelijn van uw bank (op uw noodkaart).', 'Doe daarna aangifte bij de politie.'] },
        { type: 'ok', text: 'u een melding kreeg bij uw laatste betaling.' },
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
      blocks: [
        { type: 'path', items: ['Open uw bankapp en meld u aan', 'Tik op ‘Instellingen’, ‘Profiel’ of uw kaart', 'Zoek ‘Limieten’'] },
        { type: 'p', text: 'Er is meestal een limiet voor overschrijvingen, en een voor uw kaart (betalen en geld afhalen). Noteer wat er nu staat.' },
        { type: 'tip', text: 'Vindt u het niet? Typ ‘limiet’ in het zoekvak van de app, als er een is. Of vraag het in uw bankkantoor.' },
      ],
    },
    {
      title: 'Kies wat u echt nodig hebt',
      blocks: [
        { type: 'p', text: 'Hoeveel betaalt u gewoonlijk per week? Denk aan huur, boodschappen en rekeningen. Kies een limiet net daarboven.' },
        { type: 'p', text: 'Een limiet verlagen gaat meestal meteen. Uw bankapp vraagt dan uw code of vinger: dat is normaal.' },
        { type: 'tip', text: 'Een wachttijd als u de limiet verhoogt, is een bescherming. Zo hebt u tijd om na te denken.' },
        { type: 'ok', text: 'uw nieuwe limieten in de app staan.' },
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
      title: 'Zoek waar u uw kaart blokkeert',
      blocks: [
        { type: 'p', text: 'U blokkeert nu niets. U zoekt alleen op waar het kan, zodat u het in een noodgeval meteen vindt.' },
        { type: 'path', items: ['Open uw bankapp en meld u aan', 'Tik op uw kaart (of op ‘Kaarten’)', 'Zoek ‘Blokkeren’, ‘Kaart tijdelijk vergrendelen’ of ‘Card Stop’'] },
        { type: 'tip', text: 'Kan uw kaart ‘tijdelijk vergrendeld’ worden? Dan mag u het eens proberen en meteen weer ontgrendelen. Zo weet u hoe het werkt. ‘Definitief blokkeren’ probeert u niet: dan krijgt u een nieuwe kaart.' },
        { type: 'p', text: 'Vindt u het niet? Vraag het aan uw bank (in het kantoor of aan de klantendienst), in een digibank (bel 1700) of aan iemand die u vertrouwt.' },
      ],
    },
    {
      title: 'In een noodgeval',
      blocks: [
        { type: 'p', text: 'Is uw kaart kwijt of gestolen, of ziet u een betaling die u niet deed? Dan blokkeert u ze meteen in de app.' },
        { type: 'p', text: 'Lukt dat niet, bijvoorbeeld omdat uw gsm ook gestolen is? Bel dan Fraudstop: 078 170 170. Dag en nacht.' },
        { type: 'warn', text: 'Fraudstop is alleen voor noodgevallen, niet voor vragen over uw app. En vraagt iemand aan de telefoon om uw limiet te verhogen? Dat is altijd oplichting. Hang op.' },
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
  minutes: 10,
  why: [
    'De meeste bankfraude in België begint met een telefoontje van ‘uw bank’, ‘Card Stop’ of ‘de fraudedienst’. De beller is vriendelijk, weet uw naam en soms zelfs uw rekeningnummer, en heeft haast.',
    'Er zijn vier dingen die een echte bank nooit vraagt. En er is één manier om veilig terug te bellen.',
  ],
  needs: ['10 minuten'],
  steps: [
    {
      title: 'Vier dingen die nooit gebeuren',
      blocks: [
        {
          type: 'list',
          items: [
            'Geld overzetten naar een ‘veilige rekening’, ‘een reserverekening’ of ‘uw nieuwe rekening’.',
            'Codes doorgeven: van uw kaartlezer, uw bankapp, itsme of een sms. Of iets bevestigen in uw app omdat de beller dat vraagt.',
            'Een app installeren zodat ‘een medewerker kan meekijken’.',
            'Uw bankkaart of pincode meegeven aan een koerier, of in een envelop steken.',
          ],
        },
        { type: 'warn', text: 'Vraagt iemand een van deze vier? Dan is het oplichting. Hoe echt het ook lijkt.' },
      ],
    },
    {
      title: 'Het nummer op uw scherm bewijst niets',
      blocks: [
        { type: 'p', text: 'Oplichters kunnen een vals nummer laten verschijnen: het echte nummer van uw bank, of zelfs ‘KBC’ of ‘Politie’. Dat heet ‘spoofing’. Ook een sms kan tussen de echte berichten van uw bank verschijnen.' },
        { type: 'p', text: 'En ze weten vaak al iets over u: uw naam, uw adres, uw bank. Dat komt uit gelekte gegevens. Het bewijst niet dat ze van de bank zijn.' },
      ],
    },
    {
      title: 'Zo belt u veilig terug',
      blocks: [
        { type: 'list', items: ['Haak in. U mag dat altijd, ook midden in een zin.', 'Wacht een minuut, of bel met een ander toestel. Bij sommige vaste telefoons blijft de lijn even open: dan hoort u de oplichter opnieuw.', 'Bel zelf het nummer op de achterkant van uw bankkaart, of op uw noodkaart.', 'Vraag of er echt iets aan de hand is.'] },
        { type: 'p', text: 'Een echte bankmedewerker vindt dat altijd goed. Een oplichter probeert u aan de lijn te houden: ‘Niet inhaken, anders verliest u alles.’ Dat is het teken.' },
      ],
    },
    {
      title: 'Oefen: echt of oplichting?',
      blocks: [
        {
          type: 'example',
          from: 'Oproep, het nummer van uw bank op het scherm',
          message: '“Hier de fraudedienst. Er zijn verdachte betalingen op uw rekening. Om uw geld te beschermen, zetten we het samen over naar een veilige rekening. Blijf aan de lijn.”',
          answer: 'scam',
          explain: 'Een veilige rekening bestaat niet. Het nummer op het scherm kan vals zijn. Haak in en bel zelf terug.',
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
          from: 'Sms van “Bank”',
          message: 'Uw bankkaart vervalt vandaag. Verleng ze hier om blokkering te voorkomen: bank-kaart-verlengen.be',
          answer: 'scam',
          explain: 'Een nieuwe kaart komt vanzelf met de post. Een bank stuurt geen link om iets te ‘verlengen’.',
        },
        {
          type: 'example',
          from: 'Melding van uw eigen bankapp',
          message: 'Betaling van € 23,40 met uw kaart bij de supermarkt.',
          answer: 'real',
          explain: 'Een melding over een betaling die u zelf deed, zonder link en zonder vraag. Kent u de betaling niet? Open zelf uw bankapp en kijk daar.',
        },
      ],
    },
    {
      title: 'Is het toch gebeurd?',
      blocks: [
        { type: 'p', text: 'Schaam u niet: oplichters zijn professionals, en het overkomt ook slimme mensen. Snel handelen helpt: soms kan het geld nog tegengehouden worden.' },
        { type: 'list', items: ['Bel meteen Fraudstop: 078 170 170, of de fraudelijn van uw bank.', 'Doe aangifte bij de politie en vraag het nummer van het pv.'] },
        { type: 'link', label: 'Er ging iets mis: wat nu?', href: '#/hulp' },
      ],
    },
  ],
  doneTitle: 'U kent de trucs',
  doneText: ['Belt iemand ‘van de bank’ en vraagt hij geld, een code of een app? Haak in en bel zelf uw bank, met het nummer op de achterkant van uw kaart. Wie haast maakt, is verdacht.'],
  checkedOn: null,
};

export const naamcheck: Mission = {
  id: 'naamcheck',
  room: 'kluis',
  title: 'De naamcontrole bij overschrijvingen',
  minutes: 5,
  why: [
    'Sinds oktober 2025 kijkt uw bank bij elke overschrijving of de naam van de ontvanger past bij het rekeningnummer.',
    'Oplichters sturen vaak een rekeningnummer dat bij iemand anders hoort. De naamcontrole verraadt dat, als u erop let.',
  ],
  needs: ['5 minuten'],
  steps: [
    {
      title: 'Wat ziet u bij een overschrijving?',
      blocks: [
        { type: 'p', text: 'U vult de naam en het rekeningnummer in. Nog voor u bevestigt, toont uw bank een van deze drie berichten. De woorden verschillen per bank:' },
        {
          type: 'list',
          items: [
            'De naam klopt: u mag verder.',
            'De naam klopt bijna: de bank toont de juiste naam. Kijk goed of dat de persoon of de firma is die u verwacht.',
            'De naam klopt niet: stop.',
          ],
        },
        { type: 'tip', text: 'Probeer het eens bij uw volgende gewone overschrijving, bijvoorbeeld een rekening van uw energieleverancier. Dan weet u hoe het eruitziet.' },
      ],
    },
    {
      title: 'De regel: klopt het niet, dan stopt u',
      blocks: [
        { type: 'p', text: 'Bel de ontvanger zelf op, op een nummer dat al in uw contacten staat, of dat u zelf opzoekt op hun echte website. Vraag of het rekeningnummer klopt.' },
        { type: 'warn', text: 'Gaat u toch verder na een waarschuwing, en blijkt het oplichting? Dan krijgt u uw geld meestal niet terug. U werd immers gewaarschuwd.' },
        { type: 'warn', text: 'Zegt iemand vooraf: ‘U zult een waarschuwing zien, dat is normaal’? Dat is een leugen. Stop.' },
      ],
    },
    {
      title: 'Een nieuw rekeningnummer?',
      blocks: [
        { type: 'p', text: 'Krijgt u een mail of brief van een firma, uw verhuurder of een vakman: ‘Ons rekeningnummer is veranderd’? Bel hen dan eerst op, op het nummer dat al in uw contacten of op een oude factuur staat. Niet op het nummer in die mail.' },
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
  doneText: ['Klopt de naam niet? Dan betaalt u niet, tot u de ontvanger zelf hebt gebeld en het rekeningnummer klopt.'],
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
  changes: ['Uw betaalapps met een eigen account krijgen een eigen wachtwoord en een tweede slot.', 'U weet wat u bevestigt in uw bankapp, en hoe u een valse webwinkel herkent.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Welke betaalapps hebt u?',
      blocks: [
        { type: 'p', text: 'Payconiq bestaat niet meer onder die naam. De app heet nu Bancontact Pay. Daarnaast is er Wero, dat in de app van de meeste banken zit. Ze werken met uw eigen bankrekening en dezelfde beveiliging. U hoeft er niets extra voor te doen.' },
        { type: 'p', text: 'Gebruikt u PayPal of een andere betaalapp met een eigen account en wachtwoord? Geef die een eigen wachtwoord, en zet het tweede slot aan:' },
        { type: 'path', items: ['PayPal-app', 'Tik op uw foto of het tandwiel', 'Aanmelden en beveiliging', 'Verificatie in twee stappen'] },
        { type: 'tip', text: 'Gebruikt u geen PayPal? Ga dan verder.' },
      ],
    },
    {
      title: 'Lees wat u bevestigt',
      blocks: [
        { type: 'p', text: 'Koopt u iets online, dan vraagt uw bankapp vaak om de betaling te bevestigen. Lees dan eerst twee dingen: het bedrag, en de naam van de winkel. Klopt een van de twee niet? Tik op ‘Weigeren’.' },
        { type: 'warn', text: 'Bevestig nooit iets in uw bankapp dat u niet zelf, op dat moment, gestart hebt. Ook niet ‘om een terugbetaling te ontvangen’ of ‘om uw rekening te beveiligen’.' },
      ],
    },
    {
      title: 'Om geld te ontvangen, doet u niets',
      blocks: [
        { type: 'p', text: 'Verkoopt u iets? De koper betaalt u. U hoeft daarvoor nooit een code te scannen, een link te openen, kaartgegevens in te vullen of iets te bevestigen.' },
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
        { type: 'p', text: 'Drie vragen voor u betaalt bij een winkel die u niet kent:' },
        { type: 'list', items: ['Is de prijs veel te mooi, of staat er ‘alles moet weg’?', 'Kent niemand de winkel, of bestaat hij pas sinds kort?', 'Moet u overschrijven, liefst naar een buitenlandse rekening, in plaats van met uw kaart te betalen?'] },
        { type: 'p', text: 'Zoek de naam van de winkel samen met het woord ‘oplichting’ of ‘reviews’. Betaal liever met uw bankkaart of kredietkaart: dan kan uw bank soms nog helpen als het pakje niet komt.' },
      ],
    },
    {
      title: 'Let op met QR-codes',
      blocks: [
        { type: 'p', text: 'Oplichters plakken soms een valse QR-code over een echte, bijvoorbeeld op een parkeerautomaat of een laadpaal. Of ze sturen er een per brief of mail.' },
        { type: 'p', text: 'Kijk na het scannen welke website of welke naam er verschijnt, vóór u iets invult of betaalt. Parkeert u? Gebruik liever de parkeerapp die u al hebt, of betaal aan de automaat.' },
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
            'Een advertentie, een nepartikel met een bekende Belg, of een WhatsApp-groep met ‘experts’ die snelle winst beloven, soms met ‘AI-trading’.',
            'U begint met een klein bedrag, vaak € 250. Een vriendelijke ‘adviseur’ belt u en helpt u. U ziet uw geld ‘groeien’ op een website.',
            'U legt er meer bij. Soms vraagt de adviseur een app te installeren ‘om te helpen’.',
            'Wilt u geld terug, dan moet u eerst ‘belastingen’ of ‘kosten’ betalen. Het geld komt nooit terug.',
          ],
        },
        { type: 'tip', text: 'Een bekende Belg die in een advertentie zegt hoe hij rijk werd? Die advertentie is altijd vals. Bekende mensen doen dat niet.' },
      ],
    },
    {
      title: 'Controleer altijd bij de FSMA',
      blocks: [
        { type: 'p', text: 'De FSMA is de Belgische toezichthouder op beleggingen. Op haar website staat welke bedrijven mogen werken in België, en een lijst met waarschuwingen voor bedrijven die oplichters zijn.' },
        { type: 'link', label: 'Open de waarschuwingen van de FSMA', href: 'https://www.fsma.be/nl/waarschuwingen-administratieve-sancties' },
        { type: 'p', text: 'Typ de naam van het bedrijf of de website in het zoekvak.' },
        { type: 'list', items: ['Staat het bij de waarschuwingen? Betaal niet.', 'Staat het er niet? Dat betekent niet dat het veilig is. Nieuwe oplichters staan er nog niet op. Vraag raad aan uw eigen bank, in het kantoor.'] },
      ],
    },
    {
      title: 'Pas op voor ‘herstel’',
      blocks: [
        { type: 'p', text: 'Wie opgelicht is, wordt vaak opnieuw gebeld: door iemand die zegt dat hij uw geld kan terughalen, tegen betaling. Soms doet hij zich voor als de FSMA, de politie, een advocaat of Europol.' },
        { type: 'warn', text: 'De FSMA en de politie vragen nooit geld om uw geld terug te halen. Wie dat vraagt, is dezelfde oplichter.' },
      ],
    },
    {
      title: 'Hebt u crypto?',
      blocks: [
        { type: 'p', text: 'Uw herstelzin (de 12 of 24 woorden) is de sleutel tot uw crypto. Wie die woorden heeft, heeft uw crypto. Bewaar ze op papier, thuis, bij uw reservesleutels.' },
        { type: 'warn', text: 'Typ die woorden nooit op een website, en geef ze aan niemand. Ook niet aan ‘de helpdesk’ of ‘de beurs’. Geen enkele echte dienst vraagt ze.' },
        { type: 'tip', text: 'Hebt u geen crypto? Dan mag u deze stap overslaan.' },
      ],
    },
  ],
  doneTitle: 'U herkent beleggingsfraude',
  doneText: [
    'Een goed beleggingsadvies komt nooit via een advertentie, een WhatsApp-groep of een onbekende beller.',
    'Wilt u beleggen, of krijgt u een aanbod? Vraag eerst raad aan uw eigen bank, in het kantoor.',
  ],
  checkedOn: null,
};

export const KLUIS: Mission[] = [bankMeldingen, bankLimieten, bankNooit, naamcheck, betaalapps, beleggen];
