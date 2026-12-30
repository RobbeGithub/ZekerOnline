import { NUMBERS } from './numbers';
import type { WrongOption } from './practice';

/**
 * "Leren" in the practice corner: how scammers work, one trick per screen.
 *
 * What belongs here: recognising a threat. Locking something (a setting, a password, a limit) is a mission.
 *
 * Rules for a topic:
 * - One screen, about a minute: how it goes, two to four signs, what to do. One idea per line.
 * - The question can be answered with what is on the same screen, and isn't in the practice test.
 * - Addresses and numbers: only the ones in senders.ts and numbers.ts. Never invent a new false address.
 * - Never say that something is safe.
 * `npm run check:practice` guards most of this.
 *
 * Sources (24 December 2026): money mules: politie.be (brochure geldezels), Febelfin, Belfius. Blackmail: VRT NWS with the
 * federal police (10 November 2025), Child Focus, Test Aankoop. Romance fraud: FOD Economie through VRT NWS, BNP Paribas
 * Fortis, KBC. One-cent trick: VRT NWS, federal police. Fourteen days to change your mind: FOD Economie.
 * Investment fraud, false friends, calls from "the bank", false mails and chatbots: the former missions `beleggen`,
 * `nepvrienden`, `bank-nooit`, `email-spam` and `ai-nooit`.
 */
export interface TopicQuestion {
  from?: string;
  message?: string;
  story?: string;
  question: string;
  right: string;
  wrong: WrongOption[];
  why: string;
}

export interface Topic {
  id: string;
  title: string;
  /** Zo gaat het */
  how: string;
  /** Zo herkent u het */
  signs: string[];
  /** Dit doet u */
  todo: string[];
  /** Goed om te weten */
  know?: string;
  links?: { label: string; href: string }[];
  question: TopicQuestion;
  /** Missions that lock the door this trick uses. At most two, shown after the question. */
  missions: string[];
  /** For search */
  keywords: string[];
}

const w = (text: string, why: string): WrongOption => ({ text, why });

export const TOPICS: Topic[] = [
  {
    id: 'links',
    title: 'Valse berichten met een link',
    how: 'U krijgt een sms, een mail of een WhatsApp-bericht over een pakje, een boete, uw bank of uw hotel. De link in het bericht opent een valse website. Daar willen oplichters uw geld of uw gegevens.',
    signs: [
      'U moet snel zijn: ‘vandaag nog’, of ‘binnen 24 uur’.',
      'Na de link moet u betalen, u aanmelden of uw kaartgegevens invullen.',
      'Het einde van het adres klopt niet. Echt is bpost.be. Vals is bpost-pakket-info.com.',
      'De naam van de afzender klopt, maar zijn adres niet. In een mail tikt u op de naam: dan ziet u het adres.',
    ],
    todo: [
      'Tik niet op de link.',
      'Open zelf de app, of typ zelf het adres van de website in.',
      'Weet u niet of het bericht echt is? Kijk het na bij ‘Is dit oplichting?’.',
      'Is het vals? Stuur het door naar verdacht@safeonweb.be, en verwijder het daarna.',
    ],
    know: 'Een slotje naast het adres betekent niet dat de website echt is. En soms weet een oplichter echt dat u een hotel boekte of een pakje verwacht.',
    links: [
      { label: 'Open ‘Is dit oplichting?’', href: '#/oplichting' },
      { label: 'Al iets ingevuld? Wat nu?', href: '#/hulp/link' },
    ],
    question: {
      from: 'Sms van “uw bank”',
      message: 'Uw bankapp vervalt vandaag. Tik hier om ze te vernieuwen.',
      question: 'Wat doet u?',
      right: 'Ik open zelf de app van mijn bank',
      wrong: [
        w('Ik tik op de link, want het is dringend', 'Haast is net het alarmsignaal. De link opent een valse website.'),
        w('Ik antwoord dat ik nu geen tijd heb', 'Antwoord niet. Dan weet de oplichter dat iemand zijn berichten leest.'),
      ],
      why: 'Is er echt iets met uw bankapp, dan ziet u het in de app zelf. De link in de sms hebt u daar niet voor nodig.',
    },
    missions: ['sms-oproepen', 'browser'],
    keywords: ['phishing', 'valse sms', 'valse mail', 'valse link', 'pakje', 'boete', 'hotel', 'booking', 'slotje', 'valse website herkennen', 'mail van bank', 'bpost mail', 'afzender', 'link in mail', 'spam'],
  },
  {
    id: 'wachtwoord',
    title: 'Uw gsm vult uw wachtwoord niet in',
    how: 'Bewaart uw gsm uw wachtwoorden? Dan onthoudt hij bij elk wachtwoord het echte adres van de website. Een oplichter kan een website precies namaken, maar niet het adres. Op een valse website vult uw gsm uw wachtwoord daarom niet in.',
    signs: [
      'Uw gsm vulde uw wachtwoord op die website vroeger wel in, en nu niet.',
      'U kwam er via een link in een sms, een mail of een WhatsApp-bericht.',
      'Het adres is een beetje anders dan u gewoon bent.',
    ],
    todo: [
      'Typ uw wachtwoord ook niet zelf in. Sluit de pagina.',
      'Open zelf de app, of typ zelf het adres van de website in.',
      'Vulde u het toch al in? Verander uw wachtwoord meteen, op de echte website.',
      'Vulde uw gsm daar nog nooit iets in? Dan zegt het niet veel, want het werkt niet op elke website. Kijk dan het adres na, letter per letter.',
    ],
    know: 'Een nieuw wachtwoord nodig? Uw gsm kan een sterk wachtwoord voor u maken. Tik op de website in het vakje voor het nieuwe wachtwoord. Op een Android-gsm lukt dat in de browser Chrome. Krijgt u geen voorstel? Neem vier losse woorden, met streepjes ertussen, en gebruik ze nergens anders.',
    links: [
      { label: 'Kijk het bericht na bij ‘Is dit oplichting?’', href: '#/oplichting' },
      { label: 'Wachtwoord al ingevuld? Wat nu?', href: '#/hulp/wachtwoord' },
    ],
    question: {
      story: 'U krijgt een sms over een pakje. De link opent een pagina waar u zich moet aanmelden. Uw gsm vult niets in.',
      question: 'Wat doet u?',
      right: 'Ik sluit de pagina en open zelf de app',
      wrong: [
        w('Ik typ mijn wachtwoord dan maar zelf', 'Is de pagina vals, dan geeft u uw wachtwoord aan de oplichter.'),
        w('Ik kies ‘wachtwoord vergeten’ op die pagina', 'Ook dan vult u gegevens in op een pagina die misschien vals is.'),
      ],
      why: 'U kwam er via een link, en uw gsm kent het adres niet. Dat zijn twee alarmsignalen samen.',
    },
    missions: ['wachtwoorden', 'lekken'],
    keywords: ['wachtwoord wordt niet ingevuld', 'gsm vult niets in', 'vult niet in', 'sterk wachtwoord maken', 'sterk wachtwoord voorstellen', 'valse website wachtwoord', 'zelfde wachtwoord'],
  },
  {
    id: 'bijlage',
    title: 'Valse facturen en bijlagen',
    how: 'U krijgt een mail met een bestand erbij: een factuur, een herinnering of een foto. Zo’n bestand heet een bijlage. Er kan een virus in zitten, of een factuur met het rekeningnummer van de oplichter.',
    signs: [
      'U bestelde niets, of u kent de afzender niet.',
      'U moet snel betalen, anders komen er kosten bij.',
      'Het bestand vraagt u om op ‘Inhoud inschakelen’ of ‘Bewerken inschakelen’ te klikken.',
    ],
    todo: [
      'Open de bijlage niet.',
      'Kijk zelf in de app of op de website van het bedrijf of er echt een factuur is.',
      'Kent u de afzender? Bel hem, en vraag of hij het bestand stuurde.',
    ],
    links: [{ label: 'Toch geopend? Wat nu?', href: '#/hulp/overname' }],
    know: 'Staat er op een factuur een nieuw rekeningnummer? Bel het bedrijf dan altijd eerst, op een nummer dat u al had.',
    question: {
      story: 'U krijgt een mail met een factuur van € 240, van een firma die u niet kent.',
      question: 'Wat doet u met de bijlage?',
      right: 'Ik open ze niet',
      wrong: [
        w('Ik open ze, om te zien wat ik kocht', 'Zo kan er een virus op uw computer komen.'),
        w('Ik stuur ze door naar mijn dochter', 'Dan loopt zij hetzelfde gevaar. Toon haar liever de mail op uw scherm.'),
      ],
      why: 'U kocht daar niets, dus u hoeft niets na te kijken. Stuur de mail door naar verdacht@safeonweb.be, en verwijder ze daarna.',
    },
    missions: ['computer', 'computer-back-up'],
    keywords: ['bijlage', 'factuur', 'valse factuur', 'bestand', 'virus in mail', 'document', 'inhoud inschakelen', 'gedownload'],
  },
  {
    id: 'bank',
    title: 'Telefoontjes van ‘de bank’',
    how: 'Iemand belt en zegt dat hij van uw bank, van Card Stop of van de politie is. Hij kent uw naam. Soms staat zelfs het echte nummer van uw bank op uw scherm. Er is zogezegd iets mis met uw rekening.',
    signs: [
      'U moet geld overschrijven naar een ‘veilige rekening’.',
      'De beller vraagt een code of uw pincode, of wil dat u een app installeert.',
      'Iemand zal uw bankkaart bij u thuis komen ophalen.',
      'U mag niet ophangen, of er met niemand over praten.',
    ],
    todo: [
      'Hang op. Dat mag altijd.',
      'Wacht een minuut, of neem een andere telefoon. Soms blijft de oplichter nog even aan de lijn.',
      'Bel zelf uw bank, op het nummer op uw noodkaart.',
    ],
    know: 'Een ‘veilige rekening’ bestaat niet. En niemand van uw bank komt ooit een kaart ophalen. BNP Paribas Fortis, ING en KBC tonen in hun app of ze u echt bellen.',
    links: [
      { label: 'Belt uw bank? Kijk hoe u het nakijkt', href: '#/oplichting/telefoon/banken' },
      { label: 'Bekijk uw noodkaart', href: '#/noodkaart' },
      { label: 'Gaf u al iets? Wat nu?', href: '#/hulp/geld' },
    ],
    question: {
      from: 'Oproep van “de politie”',
      message: '“Wij pakten een dief met uw rekeningnummer op zak. Een agent komt straks uw bankkaart ophalen.”',
      question: 'Wat doet u?',
      right: 'Ik geef niets mee en bel zelf 101',
      wrong: [
        w('Ik geef de kaart mee in een dichte envelop', 'Ook uit een dichte envelop kan een oplichter uw kaart halen.'),
        w('Ik vraag zijn naam, en geef de kaart dan mee', 'Een naam is snel verzonnen.'),
      ],
      why: 'De politie en de bank komen nooit een bankkaart ophalen. Staat er toch iemand aan de deur? Doe niet open, en bel 101.',
    },
    missions: ['noodkaart', 'bank-limieten'],
    keywords: ['bank belt', 'bank belde', 'gebeld door bank', 'bellen bank', 'fraudedienst', 'card stop belt', 'politie belt', 'veilige rekening', 'kaart ophalen', 'koerier kaart', 'spoofing', 'vals nummer', 'nummer bank op scherm', 'terugbellen'],
  },
  {
    id: 'codes',
    title: 'Codes, itsme en QR-codes',
    how: 'Een code, een bevestiging in itsme of een QR-code is een sleutel tot uw rekening of uw account. Oplichters hebben die sleutel nodig, en alleen u kunt ze geven. Daarom vragen ze ernaar, met een smoes.',
    signs: [
      'Iemand vraagt u een code voor te lezen of door te sturen. Ook als het een vriend lijkt.',
      'itsme, uw bankapp of een authenticator-app vraagt iets, terwijl u nergens mee bezig bent.',
      'U moet een QR-code scannen om geld te krijgen.',
      'Op een parkeerautomaat kleeft een sticker met een QR-code over een andere.',
    ],
    todo: [
      'Geef een code aan niemand. Typ er alleen een in als u er zelf mee begon, niet na een telefoontje, een bericht of een link.',
      'Weiger een vraag in itsme die u niet zelf begon.',
      'Parkeert u? Gebruik de parkeerapp die u al hebt, of betaal aan de automaat.',
    ],
    know: `Bevestigde u toch iets? Bel meteen Fraudstop: ${NUMBERS.fraudstop.value}. Blokkeer daarna ook itsme. Alleen itsme blokkeren is niet genoeg: dat houdt een betaling niet tegen.`,
    links: [{ label: 'Er ging iets mis: wat nu?', href: '#/hulp/code' }],
    question: {
      from: 'Oproep, onbekend nummer',
      message: '“Ik ken uw naam en uw adres. Lees nu even de code uit de sms voor, dan weet ik dat u het bent.”',
      question: 'Wat doet u?',
      right: 'Ik lees niets voor en hang op',
      wrong: [
        w('Ik lees de code voor, want hij kent mijn adres', 'Uw naam en adres zijn vaak al ergens gelekt. Ze bewijzen niets.'),
        w('Ik lees alleen de eerste drie cijfers voor', 'Geef ook geen stuk van een code. De beller vraagt daarna gewoon de rest.'),
      ],
      why: 'Een echte medewerker vraagt u nooit om een code voor te lezen.',
    },
    missions: ['itsme', 'whatsapp'],
    keywords: ['code', 'sms code', 'itsme', 'qr code', 'kaartlezer', 'code doorsturen', 'sticker parkeerautomaat', 'bevestigen'],
  },
  {
    id: 'meekijken',
    title: 'Hulp op afstand en valse virusmeldingen',
    how: 'Een beller ‘van Microsoft’ of ‘van Telenet’ zegt dat er iets mis is met uw computer. Of uw scherm wordt plots rood, met een sirene en een telefoonnummer. De ‘helper’ wil daarna meekijken op uw toestel.',
    signs: [
      'U moet een nummer bellen dat op uw scherm staat.',
      'U moet een app zoals AnyDesk of TeamViewer installeren.',
      'De helper vraagt u om uw bankapp te openen.',
    ],
    todo: [
      'Bel het nummer op het scherm niet. Sluit de pagina.',
      'Hang op, en installeer niets.',
      'Kijkt er al iemand mee? Zet het internet uit, en bel uw bank met een andere telefoon.',
    ],
    know: 'Laat u iemand helpen aan wie u het zelf vroeg, zoals uw zoon? Dat mag. Sluit wel eerst uw bankapp, en stop zelf de verbinding als hij klaar is.',
    links: [{ label: 'Er kijkt al iemand mee: wat nu?', href: '#/hulp/overname' }],
    question: {
      story: 'U vroeg uw dochter om hulp. Zij kijkt mee op uw computer, via een app die jullie samen kozen.',
      question: 'Wat doet u voor ze begint?',
      right: 'Ik sluit mijn bankapp',
      wrong: [
        w('Ik open mijn bankapp, dan ziet ze alles', 'Voor gewone hulp hoeft niemand uw bankapp te zien.'),
        w('Ik geef haar mijn pincode', 'Uw pincode is van u alleen. Ook wie u vertrouwt, heeft ze niet nodig.'),
      ],
      why: 'Hulp die u zelf vroeg, is in orde. Houd uw bank er wel buiten.',
    },
    missions: ['computer', 'apps-opruimen'],
    keywords: ['anydesk', 'teamviewer', 'microsoft belt', 'meekijken', 'virus melding', 'sirene', 'helpdesk', 'scherm delen'],
  },
  {
    id: 'familie',
    title: 'Valse familie en vrienden',
    how: '‘Dag mama, mijn gsm is stuk, dit is mijn nieuw nummer.’ Of een vriend vraagt op Facebook plots geld of een code. Achter zulke berichten zit vaak een oplichter, met een gekopieerde foto of een gestolen account. Ook een stem kan nagemaakt zijn.',
    signs: [
      'Een nieuw nummer, of een tweede vriendschapsverzoek van iemand die al uw vriend is.',
      'Een vraag om geld of om een code, met haast.',
      '‘Vertel het aan niemand.’',
    ],
    todo: [
      'Bel die persoon op het nummer dat al in uw contacten staat.',
      'Vraag naar uw familiecodewoord.',
      'Is het een vals profiel? Open het, tik op de drie puntjes (···) en kies ‘Melden’.',
    ],
    know: 'Krijgen uw vrienden rare berichten van u? Dan is uw eigen account misschien overgenomen. Facebook heeft daar een hulppagina voor.',
    links: [{ label: 'Open facebook.com/hacked', href: 'https://www.facebook.com/hacked' }],
    question: {
      from: 'Messenger, van een neef',
      message: 'Stem je even op mijn dochter in deze wedstrijd? Je moet alleen inloggen via deze link.',
      question: 'Wat doet u?',
      right: 'Ik tik niet op de link, en bel hem even',
      wrong: [
        w('Ik stem, want het is voor een kind', 'De wedstrijd bestaat niet. Op de valse pagina geeft u uw wachtwoord weg.'),
        w('Ik stuur de link door naar de hele familie', 'Dan lopen zij ook gevaar.'),
      ],
      why: 'Een wedstrijd waarvoor u zich moet aanmelden via een link, is een bekende truc. Het account van uw neef is misschien gestolen.',
    },
    missions: ['oplichting', 'whatsapp'],
    keywords: ['nepaccount', 'nep profiel', 'vriendschapsverzoek', 'vriend vraagt geld', 'facebook gehackt', 'account overgenomen', 'gekopieerd profiel', 'stemwedstrijd', 'nieuw nummer', 'mama', 'kleinkind', 'nagemaakte stem', 'stem nagemaakt', 'stemkloon', 'deepfake', 'profiel melden'],
  },
  {
    id: 'liefde',
    title: 'Online liefde',
    how: 'U leert iemand kennen op Facebook of op een datingsite. Er komen weken of maanden lieve berichten. Dan komt er een vraag om geld: voor een ticket, een operatie of de douane.',
    signs: [
      'Hij of zij wil nooit afspreken, en heeft altijd een uitleg.',
      'Er gebeurt telkens een ramp, en alleen u kunt helpen.',
      'U mag er niet over praten met uw familie.',
    ],
    todo: [
      'Stuur nooit geld naar iemand die u nog nooit in het echt zag.',
      'Praat erover met iemand die u vertrouwt.',
      'Stuur geen naaktfoto’s, en geen foto van uw identiteitskaart.',
      `Stuurde u al geld? Bel Fraudstop: ${NUMBERS.fraudstop.value}. Bewaar de berichten, en ga naar de politie.`,
    ],
    know: 'Voor de oplichter is dit zijn werk: hij weet precies wat hij moet schrijven. U hoeft zich nergens voor te schamen.',
    question: {
      story: 'Na drie maanden chatten wil uw online vriend u eindelijk bezoeken. Maar zijn portefeuille is net gestolen. Hij vraagt of u zijn ticket kunt voorschieten.',
      question: 'Wat doet u?',
      right: 'Ik betaal niets, ook geen ticket',
      wrong: [
        w('Ik boek het ticket zelf, dan geef ik geen geld', 'Ook dan bent u uw geld kwijt. En daarna komt er een nieuwe vraag.'),
        w('Ik stuur een foto van mijn bankkaart', 'Met die gegevens kan hij betalen op uw kosten.'),
      ],
      why: 'Een ramp net voor de eerste afspraak is een bekende truc. Praat erover met iemand die u vertrouwt.',
    },
    missions: ['delen'],
    keywords: ['liefde', 'verliefd', 'dating', 'datingsite', 'tinder', 'online vriend', 'datingfraude', 'vriendschapsfraude', 'relatie'],
  },
  {
    id: 'beleggen',
    title: 'Beleggen, en ‘wij halen uw geld terug’',
    how: 'Een advertentie met een bekende Belg, of een WhatsApp-groep met ‘experts’, belooft snelle winst. U begint met een klein bedrag, vaak € 250. Op een website ziet u uw geld groeien. Maar die cijfers zijn vals.',
    signs: [
      'Zekere of snelle winst. Die bestaat niet.',
      'Een vriendelijke ‘adviseur’ belt u, en vraagt telkens meer.',
      'Om uw geld terug te krijgen, moet u eerst ‘kosten’ of ‘belastingen’ betalen.',
      'Later belt er iemand die uw verloren geld kan terughalen, tegen betaling.',
    ],
    todo: [
      'Vraag eerst raad aan uw eigen bank, in het kantoor.',
      'Zoek de naam van het bedrijf bij de waarschuwingen van de FSMA. Staat de naam er niet bij? Dan kan het nog altijd oplichting zijn.',
      'Betaalde u al? Stort niets meer, en bel uw bank.',
    ],
    know: 'Hebt u crypto? Typ uw herstelzin (12 of 24 woorden) nooit op een website, en geef ze aan niemand. Ook niet aan ‘de helpdesk’.',
    links: [{ label: 'Open de waarschuwingen van de FSMA', href: 'https://www.fsma.be/nl/waarschuwingen-administratieve-sancties' }],
    question: {
      story: 'U verloor geld aan een valse belegging. Nu belt er een ‘advocaat’. Voor € 300 haalt hij alles terug.',
      question: 'Wat doet u?',
      right: 'Ik betaal niet, en vertel het aan de politie',
      wrong: [
        w('Ik betaal, want € 300 is minder dan ik verloor', 'Dan bent u ook die € 300 kwijt.'),
        w('Ik laat hem meekijken op mijn computer', 'Dan kan hij ook aan uw bankapp.'),
      ],
      why: 'Wie al eens opgelicht is, wordt vaak opnieuw gebeld. De politie en de FSMA vragen nooit geld om uw geld terug te halen.',
    },
    missions: ['bank-limieten'],
    keywords: ['beleggen', 'crypto', 'bitcoin', 'trading', 'fsma', 'investeren', 'snelle winst', 'advertentie bekende belg', 'herstelzin', 'beurs', 'geld terughalen', 'recovery'],
  },
  {
    id: 'tweedehands',
    title: 'Kopen en verkopen tweedehands',
    how: 'U zet iets te koop op 2dehands, Vinted of Marketplace. De ‘koper’ wil meteen betalen, met een link die hij u stuurt. Op die valse pagina geeft u de gegevens van uw bank weg.',
    signs: [
      'U moet iets invullen, scannen of bevestigen om geld te krijgen.',
      'U moet eerst 1 cent overschrijven, ‘om te zien of u echt bent’.',
      'De ander wil verder praten via WhatsApp.',
      'Iets is veel te goedkoop, en u moet vooraf betalen.',
    ],
    todo: [
      'Blijf praten in de app van 2dehands, Vinted of Marketplace.',
      'Tik niet op een link van een koper of een verkoper.',
      'Kijk in uw eigen bankapp of het geld er is. Geef pas daarna iets mee.',
    ],
    question: {
      from: 'Koper op Marketplace',
      message: 'Mijn koerier komt het straks halen. Betaalt u hem even € 20 via deze link? U krijgt het dubbel terug.',
      question: 'Wat doet u?',
      right: 'Ik betaal niets',
      wrong: [
        w('Ik betaal, want ik krijg het terug', 'U krijgt niets terug. En op de valse pagina gaf u de gegevens van uw bank.'),
        w('Ik betaal de helft nu, en de helft later', 'Ook dan betaalt u op een valse pagina.'),
      ],
      why: 'Wie iets verkoopt, betaalt niets. De koerier bestaat niet.',
    },
    missions: ['tweedehands'],
    keywords: ['2dehands', 'vinted', 'marketplace', 'verkopen', 'koper stuurt link', '1 cent', 'een cent', 'koerier', 'zoekertje'],
  },
  {
    id: 'webwinkel',
    title: 'Valse webwinkels en ‘gratis’ proefpakketten',
    how: 'Een advertentie toont een duur merk voor een heel lage prijs. U betaalt, en er komt niets. Of u bestelt een proefpakket dat bijna gratis is. Dan zit u vast aan een abonnement, en gaat er elke maand geld van uw rekening.',
    signs: [
      'De prijs is veel te mooi, en een klok telt af.',
      'U kunt alleen betalen met een overschrijving.',
      'In de kleine letters staat ‘abonnement’, ‘automatisch’ of ‘elke maand’.',
    ],
    todo: [
      'Zoek de naam van de winkel samen met het woord ‘oplichting’.',
      'Is het een Belgische winkel? Zoek ze op in de KBO, de lijst van de overheid met alle Belgische bedrijven.',
      'Zit u vast aan een abonnement? Zeg het schriftelijk op, en vraag uw bank hoe u de betalingen stopt.',
    ],
    know: 'Kocht u iets online in de Europese Unie? Meestal mag u de aankoop binnen 14 dagen ongedaan maken, zonder reden. Komt u er met de winkel niet uit? Meld het bij ConsumerConnect, van de overheid.',
    links: [
      { label: 'Zoek een bedrijf in de KBO', href: 'https://kbopub.economie.fgov.be/kbopub/zoeknaamexactform.html?lang=nl' },
      { label: 'Open consumerconnect.be', href: 'https://consumerconnect.be/nl' },
    ],
    question: {
      story: 'Een reclame belooft u een gratis crème. U betaalt alleen € 2,95 voor de verzending, met uw bankkaart.',
      question: 'Wat kijkt u eerst na?',
      right: 'Of er ergens ‘abonnement’ staat',
      wrong: [
        w('Hoe snel het pakje komt', 'Dat zegt niet wat u later nog moet betalen.'),
        w('Of er mooie reacties onder de reclame staan', 'Zulke reacties zijn makkelijk te verzinnen.'),
      ],
      why: 'Met die kleine betaling geeft u ook uw kaartgegevens. Hangt er een abonnement aan vast, dan betaalt u daarna elke maand.',
    },
    missions: ['betaalapps', 'bank-controle'],
    keywords: ['webshop', 'webwinkel', 'online winkelen', 'abonnement', 'proefpakket', 'gratis', 'opzeggen', 'terugsturen', 'kbo', 'consumerconnect', 'niets gekregen', 'valse winkel'],
  },
  {
    id: 'geldezel',
    title: '‘Mag het even via uw rekening?’',
    how: 'Iemand vraagt of er geld op uw rekening mag komen, en of u het dan doorstuurt. Of hij wil uw bankkaart even lenen. U mag er zelf iets van houden. Het geld is meestal gestolen. Wie eraan meedoet, heet een geldezel.',
    signs: [
      'U kunt geld verdienen zonder iets te doen.',
      'Een ‘job’ waarbij u geld ontvangt en doorstuurt.',
      'Er staat plots geld van een onbekende op uw rekening, en iemand vraagt u om het door te storten.',
    ],
    todo: [
      'Zeg nee, ook tegen iemand die u kent.',
      'Leen uw bankkaart, uw pincode en uw rekening aan niemand uit.',
      'Kreeg u geld van een onbekende? Stort niets door, en bel zelf uw bank.',
    ],
    know: 'Een geldezel kan gestraft worden, ook als hij niet wist dat het geld gestolen was. Deed u al mee? Vertel het meteen aan uw bank en aan de politie. Oplichters zoeken vaak jongeren: praat er ook over met uw kleinkinderen.',
    question: {
      story: 'De kleinzoon van uw buurvrouw wil uw bankkaart en uw pincode lenen, voor één dag. U krijgt er € 200 voor.',
      question: 'Wat doet u?',
      right: 'Ik geef mijn kaart niet',
      wrong: [
        w('Ik doe het, want ik ken de familie', 'Misschien wordt hij zelf gebruikt. U blijft verantwoordelijk voor uw rekening.'),
        w('Ik geef de kaart, maar niet de pincode', 'Leen uw bankkaart nooit uit, ook niet zonder pincode.'),
      ],
      why: 'Wie u betaalt om uw rekening te gebruiken, wil zelf niet gevonden worden. Meestal gaat het om gestolen geld.',
    },
    missions: ['bank-meldingen'],
    keywords: ['geldezel', 'muilezel', 'bankkaart lenen', 'rekening lenen', 'geld doorstorten', 'geld van onbekende', 'thuiswerk', 'snel geld verdienen', 'witwassen'],
  },
  {
    id: 'chantage',
    title: 'Dreigen met een foto of video',
    how: 'Iemand dreigt om een naaktfoto of een video van u te verspreiden, als u niet betaalt. Soms stuurde u die foto zelf, aan iemand die u online leerde kennen. Soms bestaat er helemaal geen foto, en krijgen duizenden mensen dezelfde mail.',
    signs: [
      'U moet snel betalen, vaak met crypto.',
      'Een mail zegt dat u gefilmd bent met uw eigen camera. Dat is bijna altijd verzonnen.',
      'Als ‘bewijs’ staat er een oud wachtwoord van u in de mail. Dat komt uit een datalek.',
    ],
    todo: [
      'Betaal niet. Wie betaalt, krijgt bijna altijd een nieuwe vraag.',
      'Kent u de persoon uit een chat? Maak schermafbeeldingen van de berichten en van het profiel. Stuur niets meer, en blokkeer die persoon.',
      'Ga naar de politie.',
      `Is het slachtoffer jonger dan 18? Bel Child Focus: ${NUMBERS.childfocus.value}. Gratis, dag en nacht.`,
    ],
    know: `U hebt niets misdaan. Blijf er niet alleen mee zitten. Praat met iemand die u vertrouwt, of bel ${NUMBERS.teleonthaal.label}: ${NUMBERS.teleonthaal.value}. Dag en nacht, anoniem.`,
    links: [
      { label: `Bel Child Focus: ${NUMBERS.childfocus.value}`, href: `tel:${NUMBERS.childfocus.tel}` },
      { label: `Bel ${NUMBERS.teleonthaal.label}: ${NUMBERS.teleonthaal.value}`, href: `tel:${NUMBERS.teleonthaal.tel}` },
    ],
    question: {
      from: 'Mail van een onbekende',
      message: 'Ik filmde u met uw eigen camera. Betaal € 800 in bitcoin, of iedereen krijgt de video. Ik ken uw wachtwoord: zonnebloem12.',
      question: 'Het is een oud wachtwoord van u. Wat doet u?',
      right: 'Ik betaal niet, en gebruik dat wachtwoord nergens meer',
      wrong: [
        w('Ik betaal, want hij kent mijn wachtwoord', 'Dat wachtwoord komt uit een datalek. Het bewijst niet dat er een video is.'),
        w('Ik antwoord dat ik naar de politie ga', 'Antwoord niet. Dan weet de oplichter dat iemand zijn mails leest.'),
      ],
      why: 'Dezelfde mail gaat naar duizenden mensen. Stuur ze door naar verdacht@safeonweb.be, en verwijder ze daarna.',
    },
    missions: ['lekken', 'delen'],
    keywords: ['chantage', 'afpersing', 'sextortion', 'blote foto', 'naaktfoto', 'dreigen', 'gefilmd', 'webcam', 'camera', 'child focus'],
  },
  {
    id: 'chatbot',
    title: 'Chatbots en valse AI-apps',
    how: 'Een chatbot, zoals ChatGPT, lijkt een gesprek met een vriend. Maar het is een dienst van een bedrijf, en wat u typt, kan bewaard worden. In de appwinkels staan ook namaak-apps die op ChatGPT lijken. Ze vragen vaak een duur abonnement.',
    signs: [
      'De maker van de app klopt niet. Echt zijn OpenAI (ChatGPT), Google (Gemini), Microsoft (Copilot), Anthropic (Claude) en Mistral AI (Mistral).',
      'De app vraagt meteen geld, bijvoorbeeld een bedrag per week.',
    ],
    todo: [
      'Kijk in de winkel onder de naam van de app: daar staat de maker.',
      'Typ geen wachtwoorden, codes of rekeningnummers. Stuur ook geen foto van uw identiteitskaart.',
      'Hulp nodig bij een brief? Laat namen, adressen en nummers weg. Die vult u daarna zelf in.',
      'Zoek een telefoonnummer altijd zelf op. Een chatbot kan zich vergissen.',
    ],
    know: 'Hebt u al een abonnement op een namaak-app? Zeg het op in de App Store of de Play Store, bij ‘Abonnementen’. Alleen de app verwijderen is niet genoeg.',
    question: {
      story: 'U zoekt ChatGPT in de Play Store. Bovenaan staat ‘AI Chat Pro’, van een maker die u niet kent. De eerste week is gratis, daarna betaalt u € 8 per week.',
      question: 'Wat doet u?',
      right: 'Ik installeer ze niet',
      wrong: [
        w('Ik neem de gratis week, en stop daarna', 'Vergeet u te stoppen, dan betaalt u elke week. En u weet niet wie uw gesprekken leest.'),
        w('Ik installeer ze, want ze staat in de Play Store', 'Ook in de Play Store staan namaak-apps. Kijk altijd naar de maker.'),
      ],
      why: 'De maker van ChatGPT is OpenAI. Staat er een andere naam, dan is het een andere app.',
    },
    missions: ['ai-apps'],
    keywords: ['ai', 'chatbot', 'chatgpt', 'nep app', 'namaak app', 'valse app', 'ai app', 'wat mag ik typen'],
  },
];

export const TOPICS_BY_ID: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

