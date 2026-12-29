import type { Mission } from '../types';

/** Kluis: bank, payments, investments. Belgian context: Fraudstop 078 170 170, name check on transfers, Wero. */

export const bankMeldingen: Mission = {
  id: 'bank-meldingen',
  room: 'kluis',
  title: 'Krijg een melding bij elke betaling',
  minutes: 10,
  why: [
    'Met een melding bij elke betaling ziet u een vreemde betaling binnen de minuut, en niet pas weken later op uw rekeninguittreksel.',
    'Hoe sneller u belt, hoe groter de kans dat het geld nog tegengehouden kan worden.',
  ],
  changes: ['U krijgt een berichtje van uw bankapp bij elke betaling of overschrijving.', 'U meldt zich aan met uw vingerafdruk of gezicht, zodat niemand uw code ziet.'],
  needs: ['Uw gsm', 'De app van uw bank, of uw bankkaart en kaartlezer om ze te installeren', 'Om het uit te proberen: een kleine betaling met uw kaart. Dat mag ook later.'],
  notUsed: 'Ik gebruik geen bankapp',
  steps: [
    {
      title: 'Gebruik de echte app van uw bank',
      blocks: [
        { type: 'p', text: 'Oplichters maken namaak-apps met hetzelfde logo als uw bank. Daarom installeert u de app alleen via de knop hieronder, of zelf uit de App Store of de Play Store.' },
        { type: 'bank-app' },
        { type: 'p', text: 'Hebt u de app al? Tik dan toch op de knop. Staat er in de winkel ‘Open’, ‘Openen’ of ‘Updaten’? Dan hebt u de echte app al. Installeren hoeft niet opnieuw.' },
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
      blocks: [{ type: 'p', text: 'In de vorige stap koos u in uw bankapp welke meldingen u wilt krijgen. Uw gsm moet die ook mogen tonen. Dat kijkt u nu na, in de instellingen van uw gsm.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Meldingen', 'Tik op uw bankapp', 'Sta meldingen toe: aan'] },
        { type: 'p', text: 'Aan is groen. Stond de schakelaar al aan? Dan hoeft u niets te veranderen.' },
        { type: 'p', text: 'Staat uw bankapp niet in de lijst? Open dan eerst uw bankapp, en zet daar de meldingen aan zoals in de vorige stap. Vraagt uw iPhone of de app u meldingen mag sturen? Tik op ‘Sta toe’.' },
        { type: 'ok', text: 'de schakelaar bij uw bankapp groen is.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Meldingen (soms: ‘Meldingen en Snelle instellingen’)', 'App-meldingen', 'Uw bankapp: aan'] },
        { type: 'p', text: 'Ziet u meteen een lijst met apps, of staat er geen schakelaar? Tik dan op uw bankapp, en zet de meldingen daar aan.' },
        { type: 'tip', text: 'Staat uw bankapp er niet bij? De lijst toont soms alleen de apps van de laatste dagen. Kies dan ‘Alles beheren’ of ‘Alle’.' },
        { type: 'ok', text: 'de schakelaar bij uw bankapp aanstaat. Dan staat het bolletje rechts.' },
      ],
    },
    {
      title: 'Wat doet u bij een vreemde melding?',
      blocks: [
        { type: 'p', text: 'Probeer het eens: betaal iets kleins met uw kaart, bijvoorbeeld in de winkel. Krijgt u binnen een minuut een melding? Dan werkt het.' },
        { type: 'p', text: 'Ziet u ooit een betaling die u niet deed:' },
        { type: 'list', items: ['Bel meteen Fraudstop: 078 170 170, of de fraudelijn van uw bank (op uw noodkaart).', 'Blokkeer ook uw kaart in de app, als dat kan.', 'Doe daarna aangifte bij de politie.'] },
        { type: 'ok', text: 'u een melding kreeg bij uw laatste betaling. Wilt u dat later proberen? Tik toch op ‘Gelukt’, en let op bij uw volgende betaling.' },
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

export const bankControle: Mission = {
  id: 'bank-controle',
  room: 'kluis',
  title: 'Twee controles in uw bankapp',
  minutes: 10,
  why: [
    'Bedrijven met een domiciliëring halen zelf geld van uw rekening. Zit er een bij die u niet kent, dan betaalt u misschien al maanden voor niets.',
    'Oplichters bellen vaak in naam van een bank. Bij enkele banken ziet u in de app of het echt uw bank is die belt. Dan moet u wel weten waar u dat vindt.',
  ],
  changes: ['U weet welke bedrijven zelf geld van uw rekening mogen halen.', 'U weet hoe u nakijkt of het echt uw bank is die belt.'],
  needs: ['Uw gsm met de app van uw bank'],
  notUsed: 'Ik gebruik geen bankapp',
  steps: [
    {
      title: 'Kent u al uw domiciliëringen?',
      blocks: [
        { type: 'p', text: 'Met een domiciliëring haalt een bedrijf zelf geld van uw rekening, bijvoorbeeld voor uw elektriciteit. Kijk één keer of u ze allemaal kent.' },
        { type: 'path', items: ['Open uw bankapp en meld u aan', 'Zoek ‘Domiciliëringen’', 'Bekijk de lijst'] },
        { type: 'p', text: 'Vindt u de lijst niet? Vraag ze in uw bankkantoor of aan de klantendienst.' },
        { type: 'p', text: 'Staat er een bedrijf tussen dat u niet kent?' },
        {
          type: 'list',
          items: [
            'Vraag uw bank om de domiciliëring te stoppen.',
            'Ging er al geld weg? U kunt het tot 8 weken later terugvragen aan uw bank. Gaf u nooit toestemming? Dan hebt u 13 maanden.',
          ],
        },
        { type: 'tip', text: 'Hebt u een abonnement bij dat bedrijf? Zeg het dan ook daar op. Alleen de domiciliëring stoppen is niet genoeg.' },
        { type: 'ok', text: 'u elk bedrijf in de lijst kent.' },
      ],
    },
    {
      title: 'Belt uw bank echt? Zoek de knop in uw bankapp',
      blocks: [
        { type: 'p', text: 'Oplichters bellen vaak in naam van een bank. Soms staat zelfs het echte nummer van de bank op uw scherm. Bij enkele banken kijkt u in de app na of de bank u op dat moment echt belt.' },
        { type: 'bank-call' },
        { type: 'p', text: 'Belt er iemand van ‘de bank’, en kunt u het niet nakijken? Hang op, en bel zelf het nummer op uw noodkaart. Dat is altijd goed, bij elke bank.' },
        { type: 'warn', text: 'Bevestigt de app dat het uw bank is? Geef dan toch nooit een code of uw pincode. Uw bank vraagt die niet aan de telefoon.' },
        { type: 'ok', text: 'u weet waar de knop staat, of weet dat u ophangt en zelf belt.' },
      ],
    },
  ],
  doneTitle: 'Uw bankapp is nagekeken',
  doneText: [
    'Kijk uw domiciliëringen één keer per jaar opnieuw na.',
    'Belt er iemand van ‘de bank’? Hang op, en bel zelf het nummer op uw noodkaart.',
  ],
  checkedOn: null,
};

export const bankLimieten: Mission = {
  id: 'bank-limieten',
  room: 'kluis',
  title: 'Verlaag uw limieten',
  minutes: 10,
  why: [
    'Een limiet is het bedrag dat er per dag of per week van uw rekening kan gaan. Hoe lager, hoe minder een oplichter kan wegnemen.',
    'Belgische banken verlagen de standaardlimiet voor overschrijvingen, en laten u een paar uur wachten als u ze verhoogt. Die wachttijd beschermt u.',
  ],
  changes: [
    'Grote betalingen blijven mogelijk: u verhoogt de limiet even, en zet ze daarna terug.',
    'U weet hoe u uw kaart zelf blokkeert.',
  ],
  needs: ['Uw gsm met de app van uw bank'],
  notUsed: 'Ik gebruik geen bankapp',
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
        { type: 'p', text: 'Kijk eerst of de limiet per dag of per week geldt. Hoeveel betaalt u in die tijd hoogstens? Denk aan huur, boodschappen en rekeningen. Kies een limiet net daarboven.' },
        { type: 'p', text: 'Een limiet verlagen gaat meestal meteen. Uw bankapp vraagt dan uw code of vinger: dat is normaal.' },
        { type: 'tip', text: 'Verhoogt u later de limiet voor overschrijvingen? Dan geldt ze bij veel banken pas na minstens 4 uur. Dat is een bescherming: een oplichter kan zo niet meteen meer geld wegnemen.' },
        { type: 'ok', text: 'uw nieuwe limieten in de app staan.' },
      ],
    },
    {
      title: 'Stel uw kaart in',
      blocks: [
        { type: 'p', text: 'Bij veel banken kiest u zelf waarvoor uw kaart werkt. Zet uit wat u niet gebruikt. Dan heeft een dief minder aan uw kaart.' },
        { type: 'path', items: ['Open uw bankapp en meld u aan', 'Tik op uw kaart (of op ‘Kaarten’)', 'Zoek de instellingen van de kaart'] },
        { type: 'p', text: 'Zoek daar deze drie dingen. Elke bank noemt ze een beetje anders, en niet elke bank heeft ze alle drie:' },
        { type: 'list', items: ['Betalen in het buitenland: zet het uit als u niet reist.', 'Online betalen: zet het uit als u nooit iets koopt op internet.', 'Contactloos betalen: zet het uit als u dat niet wilt.'] },
        { type: 'p', text: 'Vraagt uw bankapp uw code of uw vinger? Dat is in orde: u bent zelf bezig.' },
        { type: 'tip', text: 'U kunt alles op dezelfde plaats weer aanzetten. Gaat u op reis? Doe het dan een paar dagen voor u vertrekt.' },
        { type: 'p', text: 'Vindt u het niet? Vraag het in uw bankkantoor of aan de klantendienst.' },
        { type: 'ok', text: 'alleen nog aanstaat wat u echt gebruikt.' },
      ],
    },
    {
      title: 'Zoek waar u uw kaart blokkeert',
      blocks: [
        { type: 'p', text: 'U blokkeert nu niets. U zoekt alleen op waar het kan, zodat u het in een noodgeval meteen vindt.' },
        { type: 'path', items: ['Open uw bankapp en meld u aan', 'Tik op uw kaart (of op ‘Kaarten’)', 'Zoek ‘Blokkeren’, ‘Kaart tijdelijk blokkeren’ of ‘Card Stop’'] },
        { type: 'warn', text: 'Probeer de knop nu niet uit. Na ‘definitief blokkeren’, ‘vervangen’ of ‘Card Stop’ hebt u een nieuwe kaart nodig.' },
        { type: 'ok', text: 'u weet waar de knop staat.' },
        { type: 'p', text: 'Vindt u het niet? Vraag het aan uw bank (in het kantoor of aan de klantendienst), in een digibank (bel 1700) of aan iemand die u vertrouwt.' },
      ],
    },
    {
      title: 'In een noodgeval',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Ziet u een betaling die u niet deed? Bel altijd meteen Fraudstop: 078 170 170. Dag en nacht. Uw kaart blokkeren is dan niet genoeg.' },
        { type: 'p', text: 'Is alleen uw kaart kwijt? Blokkeer ze in de app. Lukt dat niet, bijvoorbeeld omdat uw gsm ook gestolen is? Bel dan ook Fraudstop.' },
        { type: 'warn', text: 'Fraudstop is alleen voor noodgevallen, niet voor vragen over uw app. En vraagt iemand aan de telefoon om uw limiet te verhogen? Dat is altijd oplichting. Hang op.' },
      ],
    },
  ],
  doneTitle: 'Uw limieten beschermen u',
  doneText: ['Moet u eens een groot bedrag betalen? Verhoog de limiet zelf, in uw bankapp, en doe dat een dag vooraf. Zet ze daarna terug.'],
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
      readOnly: true,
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
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Bel de ontvanger zelf op, op een nummer dat al in uw contacten staat, of dat u zelf opzoekt op hun echte website. Vraag of het rekeningnummer klopt.' },
        { type: 'warn', text: 'Gaat u toch verder na een waarschuwing, en blijkt het oplichting? Dan krijgt u uw geld meestal niet terug. U werd immers gewaarschuwd.' },
        { type: 'warn', text: 'Zegt iemand vooraf: ‘U zult een waarschuwing zien, dat is normaal’? Dat is een leugen. Stop.' },
      ],
    },
    {
      title: 'Een nieuw rekeningnummer?',
      readOnly: true,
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
  changes: ['Uw betaalapps met een eigen account krijgen een uniek wachtwoord en een tweede slot.', 'U weet wat u bevestigt in uw bankapp, en hoe u een valse webwinkel herkent.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Welke betaalapps hebt u?',
      blocks: [
        { type: 'p', text: 'Payconiq bestaat niet meer onder die naam. De app heet nu Bancontact Pay. Daarnaast is er Wero, dat in de app van de meeste banken zit. Ze werken met uw eigen bankrekening en dezelfde beveiliging. U hoeft er niets extra voor te doen.' },
        { type: 'p', text: 'Gebruikt u PayPal of een andere betaalapp met een eigen account en wachtwoord? Geef die een uniek wachtwoord, en zet het tweede slot aan:' },
        { type: 'path', items: ['PayPal-app', 'Tik op uw foto of het tandwiel', 'Aanmelden en beveiliging', 'Verificatie in twee stappen'] },
        { type: 'tip', text: 'Gebruikt u geen PayPal? Ga dan verder.' },
      ],
    },
    {
      title: 'Lees wat u bevestigt',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Koopt u iets online, dan vraagt uw bankapp vaak om de betaling te bevestigen. Lees dan eerst twee dingen: het bedrag, en de naam van de winkel. Klopt een van de twee niet? Tik op ‘Weigeren’.' },
        { type: 'warn', text: 'Bevestig nooit iets in uw bankapp dat u niet zelf, op dat moment, gestart hebt. Ook niet ‘om een terugbetaling te ontvangen’ of ‘om uw rekening te beveiligen’.' },
      ],
    },
    {
      title: 'Om geld te ontvangen, doet u niets',
      readOnly: true,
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
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Drie vragen voor u betaalt bij een winkel die u niet kent:' },
        { type: 'list', items: ['Is de prijs veel te mooi, of staat er ‘alles moet weg’?', 'Kent niemand de winkel, of bestaat hij pas sinds kort?', 'Moet u overschrijven, liefst naar een buitenlandse rekening, in plaats van met uw kaart te betalen?'] },
        { type: 'p', text: 'Zoek de naam van de winkel samen met het woord ‘oplichting’ of ‘reviews’. Betaal liever met uw bankkaart of kredietkaart: dan kan uw bank soms nog helpen als het pakje niet komt.' },
      ],
    },
    {
      title: 'Let op met QR-codes',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Oplichters plakken soms een valse QR-code over een echte, bijvoorbeeld op een parkeerautomaat of een laadpaal. Of ze sturen er een per brief of mail.' },
        { type: 'p', text: 'Kijk na het scannen welke website of welke naam er verschijnt, vóór u iets invult of betaalt. Parkeert u? Gebruik liever de parkeerapp die u al hebt, of betaal aan de automaat.' },
      ],
    },
  ],
  doneTitle: 'U betaalt veilig met uw gsm',
  doneText: ['Om geld te ontvangen, hoeft u nooit iets te doen. Vraagt iemand toch een code, of moet u op een link tikken of iets scannen? Stop.'],
  checkedOn: null,
};

export const KLUIS: Mission[] = [bankMeldingen, bankLimieten, bankControle, naamcheck, betaalapps];
