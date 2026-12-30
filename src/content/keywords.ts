/**
 * Everyday words people type when they look for help, per mission, emergency situation,
 * number and screen. The search also reads titles and step titles, so these lists add
 * what is NOT already in the text: plain words, brand names, Flemish words, and how
 * people describe a problem ("mijn bank belt"). Keep them lowercase; accents don't matter.
 */
export const MISSION_KEYWORDS: Record<string, string[]> = {
  wachtwoorden: ['wachtwoordmanager', 'password manager', 'wachtwoorden bewaren', 'wachtwoorden onthouden', 'wachtwoord opzoeken', 'wachtwoord zien', 'wachtwoord onthouden', 'automatisch invullen', 'sterk wachtwoord maken', 'wachtwoordkluis', 'sleutelhanger', 'samsung pass', 'google wachtwoorden', 'te veel wachtwoorden', 'automatische invulservice', 'wachtwoord wordt niet ingevuld', 'wachtwoordapp', 'andere wachtwoordapp', 'hoofdwachtwoord', 'master password', 'bitwarden', 'keeper', '1password', 'lastpass', 'dashlane', 'nordpass', 'proton pass'],
  'email-wachtwoord': ['wachtwoord', 'paswoord', 'wachtwoord vergeten', 'wachtwoord veranderen', 'gmail', 'outlook', 'hotmail', 'mail', 'email', 'inloggen', 'sterk wachtwoord', 'uniek wachtwoord', 'eigen wachtwoord', 'overal hetzelfde wachtwoord', 'wachtwoordboekje', 'herstelgegevens', 'hersteltelefoonnummer', 'herstelmailadres', 'wachtwoord van mijn mail vergeten'],
  'email-slot': ['tweestapsverificatie', 'twee stappen', '2fa', 'verificatie', 'authenticator', 'microsoft authenticator', 'reservecodes', 'backupcodes', 'code bij inloggen', 'gmail', 'outlook', 'hotmail', 'passkey', 'toegangssleutel', 'wachtwoordsleutel', 'geen sms van microsoft', 'sms code outlook'],
  'email-controle': ['gehackt', 'mail gehackt', 'iemand in mijn mail', 'meelezen', 'doorsturen', 'doorgestuurd', 'regels', 'filters', 'apparaten', 'aanmelding', 'vreemde aanmelding', 'gmail', 'outlook'],
  hoofdaccount: ['apple id', 'apple account', 'google account', 'icloud', 'nieuwe gsm', 'nieuwe telefoon', 'herstelcontact', 'wachtwoord apple', 'wachtwoord google'],
  'gsm-nummer': ['simkaart', 'sim', 'pincode sim', 'pincode simkaart wijzigen', 'puk', 'pukcode', 'simswap', 'voicemail', 'provider', 'proximus', 'telenet', 'orange', 'base', 'geen bereik', 'nummer gekaapt'],
  lekken: ['gelekt', 'datalek', 'lek', 'hack', 'have i been pwned', 'gestolen wachtwoord', 'wachtwoord gelekt', 'pwned', 'brief gegevens gelekt', 'bedrijf gehackt', 'gegevens gestolen bij bedrijf', 'overheid gehackt', 'belastingen gehackt', 'fiscus gehackt', 'fod financien gehackt', 'cyberaanval'],
  updates: ['update', 'updates', 'bijwerken', 'software', 'oude gsm', 'beveiligingsupdate', 'patch', 'android versie', 'ios versie', 'nieuwe versie'],
  schermslot: ['terug naar de huisbewaarder', 'wisselen tussen apps', 'van app wisselen', 'patroon', 'schermcode', 'code gsm', 'code vergeten', 'code gsm vergeten', 'vingerafdruk', 'gezicht', 'face id', 'touch id', 'ontgrendelen', 'vergrendelen', 'slot gsm', 'pincode gsm', 'meldingen verbergen', 'sms leesbaar op scherm', 'bericht op vergrendelscherm'],
  'toestel-kwijt': ['gsm kwijt', 'gsm gestolen', 'telefoon kwijt', 'telefoon gestolen', 'zoek mijn', 'find my', 'vind mijn apparaat', 'vind plek', 'diefstal', 'imei', 'verloren', 'tablet kwijt', 'smartphone kwijt'],
  'toestel-weg': ['oude gsm', 'gsm weggeven', 'gsm verkopen', 'gsm wegdoen', 'gsm wissen', 'oude computer', 'computer wegdoen', 'laptop verkopen', 'oude tablet', 'ipad verkopen', 'fabrieksinstellingen', 'resetten', 'harde schijf', 'recyclagepark', 'containerpark'],
  'apps-opruimen': ['apps', 'app verwijderen', 'anydesk', 'teamviewer', 'quicksupport', 'meekijken', 'overnemen', 'op afstand', 'vreemde app', 'virus gsm', 'play protect', 'automatisch blokkeren', 'auto blocker'],
  computer: ['pc', 'laptop', 'windows', 'windows 10', 'windows 11', 'mac', 'macbook', 'virus', 'antivirus', 'besmet', 'geblokkeerd', 'microsoft belt', 'norton', 'mcafee', 'firewall', 'bitlocker'],
  browser: ['chrome', 'edge', 'safari', 'firefox', 'internet', 'meldingen', 'pop-up', 'popup', 'reclame op scherm', 'extensie', 'safeonweb', 'valse website'],
  wifi: ['wifi', 'wi-fi', 'modem', 'router', 'internet thuis', 'wifi wachtwoord', 'gastnetwerk', 'proximus', 'telenet', 'openbare wifi', 'hotel wifi'],
  'slimme-toestellen': ['camera', 'deurbel', 'babyfoon', 'slimme tv', 'tv', 'speaker', 'alexa', 'google home', 'thermostaat', 'zonnepanelen', 'ring', 'smart home'],
  'bank-meldingen': ['bankapp', 'bank app', 'meldingen bank', 'melding betaling', 'kbc', 'belfius', 'ing', 'bnp', 'fortis', 'argenta', 'crelan', 'vingerafdruk bank'],
  'bank-controle': ['domiciliëring', 'domiciliëringen', 'automatische betaling', 'onbekend bedrijf haalt geld af', 'geld van mijn rekening halen', 'check je gesprek', 'belt mijn bank echt', 'controleer of de bank belt', 'kbc', 'cbc', 'ing', 'bnp', 'fortis'],
  'bank-limieten': ['limiet', 'limieten', 'kaart blokkeren', 'kaartlimiet', 'betaallimiet', 'buitenland', 'bankkaart', 'kaart vergrendelen'],
  naamcheck: ['overschrijving', 'overschrijven', 'naam klopt niet', 'naamcontrole', 'iban', 'rekeningnummer', 'rekeningnummer veranderd', 'factuur', 'verification of payee'],
  betaalapps: ['payconiq', 'bancontact', 'bancontact pay', 'wero', 'paypal', 'online winkelen', 'webshop', 'webwinkel', 'qr code', 'qr', 'parkeren', 'betalen gsm'],
  oplichting: ['oplichter', 'oplichters', 'fraude', 'opgelicht', 'bedrogen', 'scam', 'codewoord', 'familiecodewoord', 'kleinkind', 'nieuw nummer', 'hallo mama', 'haast', 'regels'],
  whatsapp: ['whatsapp', 'whats app', 'app berichten', 'tweestapsverificatie whatsapp', 'pincode whatsapp', 'groepen', 'gekoppelde apparaten', 'onbekende bellers', 'whatsapp gehackt'],
  'sms-oproepen': ['sms', 'pakje', 'pakket', 'bpost', 'postnl', 'dhl', 'boete', 'spam', 'bel me niet meer', 'telefoon verkoop', 'onbekend nummer', 'filter', 'phishing', 'nummer melden', 'vals nummer', 'fraude melden'],
  facebook: ['facebook', 'fb', 'messenger', 'privacy facebook', 'facebook gehackt', 'meta', 'meta ai', 'privacycontrole'],
  'sociale-media': ['instagram', 'insta', 'tiktok', 'linkedin', 'sociale media', 'privé account'],
  tweedehands: ['2dehands', 'tweedehands', 'vinted', 'marketplace', 'facebook marketplace', 'verkopen', 'kopen', 'koper', 'verkoper', 'zoekertjes'],
  delen: ['delen', 'vakantie', 'reis', 'quiz', 'geboortedatum', 'foto online', 'privacy'],
  'ai-apps': ['ai', 'chatgpt', 'chat gpt', 'gemini', 'copilot', 'claude', 'mistral', 'le chat', 'vibe', 'chatbot', 'kunstmatige intelligentie', 'training'],
  'foto-cloud': ['fotos', 'foto', 'google foto', 'icloud foto', 'album', 'gedeeld album', 'foto identiteitskaart', 'foto bankkaart', 'verborgen', 'vergrendelde map'],
  locatie: ['locatie', 'gevolgd', 'volgt', 'volgen', 'airtag', 'tracker', 'gps', 'waar ben ik', 'locatie delen', 'toestemming', 'camera', 'microfoon'],
  itsme: ['itsme', 'its me', 'itsme code', 'itsme blokkeren', 'mygov', 'my gov', 'mygov be', 'mygov app', 'digitale sleutel', 'csam', 'qr code', 'qr code scannen', 'bevestigen', 'aanmelden overheid', 'inloggen overheid', 'kaartlezer'],
  overheid: ['ebox', 'my ebox', 'mygov', 'myminfin', 'belastingen', 'terugbetaling', 'tax on web', 'burgerprofiel', 'overheid', 'boete', 'fod financien', 'premie'],
  eid: ['identiteitskaart', 'eid', 'id kaart', 'paspoort', 'kopie identiteitskaart', 'doc stop', 'rijksregister', 'pincode eid', 'kaartlezer'],
  'oude-accounts': ['oude accounts', 'account verwijderen', 'account sluiten', 'opruimen', 'abonnement', 'webwinkel account'],
  gdpr: ['gdpr', 'avg', 'privacy', 'gegevens wissen', 'gegevens opvragen', 'recht', 'brief', 'reclame stoppen', 'gegevensbeschermingsautoriteit', 'gba'],
  'zoek-uzelf': ['google mezelf', 'mijn naam', 'zoeken naam', 'robinson', 'reclame', 'folders', 'recht op vergetelheid', 'bel me niet meer', 'nieuwsbrief', 'uitschrijven', 'spam', 'ongewenste mail'],
  noodkaart: ['noodnummers', 'nummers', 'fraudstop', 'card stop', 'bank nummer', 'contacten', 'printen', 'afdrukken'],
  herstel: ['wachtwoordboekje', 'boekje', 'envelop', 'reservesleutels', 'reservecodes', 'bewaren', 'wachtwoorden opschrijven'],
  'back-up': ['backup', 'back up', 'reservekopie', 'icloud', 'google one', 'fotos bewaren', 'whatsapp back-up', 'nieuwe gsm', 'opslag vol'],
  'computer-back-up': ['externe schijf', 'externe harde schijf', 'harde schijf', 'onedrive', 'one drive', 'time machine', 'bestandsgeschiedenis', 'backup computer', 'backup pc', 'backup laptop', 'computer stuk', 'fotos computer', 'usb stick', 'bestanden bewaren'],
  nalatenschap: ['overlijden', 'dood', 'sterven', 'erfenis', 'testament', 'nabestaanden', 'digitaal erfgoed', 'erfeniscontact', 'inactief account'],
  verzekering: ['verzekering', 'familiale', 'cyberverzekering', 'terugbetaling', 'ombudsman', 'ombudsfin', 'schade', 'rechtsbijstand'],
};

export const SITUATION_KEYWORDS: Record<string, string[]> = {
  geld: ['geld overgeschreven', 'geld weg', 'geld kwijt', 'betaald', 'opgelicht', 'bankgegevens gegeven', 'fraude', 'bedrogen', 'veilige rekening'],
  code: ['code gegeven', 'code doorgegeven', 'ja getikt', 'bevestigd', 'itsme bevestigd', 'kaartlezer code'],
  wachtwoord: ['wachtwoord ingevuld', 'wachtwoord ingegeven', 'wachtwoord gegeven', 'wachtwoord getypt', 'paswoord ingevuld', 'paswoord gegeven', 'valse website', 'valse pagina', 'nepsite', 'ingelogd op valse website'],
  identiteit: ['foto identiteitskaart gestuurd', 'kopie identiteitskaart gestuurd', 'foto van mijn kaart doorgestuurd', 'identiteitsfraude', 'lening op mijn naam', 'iemand doet zich voor als mij', 'identiteit gestolen'],
  overname: ['bestand geopend', 'bijlage geopend', 'vreemd bestand', 'bestanden gaan niet open', 'ransomware', 'losgeld', 'anydesk', 'teamviewer', 'meekijken', 'toegang gegeven', 'overgenomen', 'op afstand', 'app geinstalleerd'],
  account: ['gehackt', 'account gehackt', 'facebook gehackt', 'mail gehackt', 'kan niet inloggen', 'buitengesloten', 'wachtwoord veranderd', 'overgenomen'],
  link: ['link geklikt', 'op link getikt', 'link geopend', 'verkeerde link', 'sms link'],
  besmet: ['virus', 'besmet', 'computer geblokkeerd', 'scherm geblokkeerd', 'microsoft bellen', 'apple bellen', 'sirene', 'pop-up', 'waarschuwing scherm'],
  betaling: ['vreemde betaling', 'onbekende betaling', 'betaling niet gedaan', 'niet door mij betaald', 'geld van mijn rekening', 'geld is weg', 'rekening leeg', 'afgeschreven', 'domiciliëring niet gegeven'],
  kwijt: ['simkaart blokkeren', 'simkaart laten blokkeren', 'gestolen', 'kwijt', 'verloren', 'gsm gestolen', 'portefeuille', 'identiteitskaart kwijt', 'bankkaart kwijt', 'diefstal', 'zakkenroller'],
};

/** Words that mean "something is going wrong right now": emergency situations go first. */
export const URGENT_WORDS = ['gestolen', 'kwijt', 'verloren', 'gehackt', 'overgeschreven', 'opgelicht', 'bedrogen', 'besmet', 'geblokkeerd', 'overgenomen', 'diefstal', 'fraude', 'weg', 'gegeven', 'ingevuld', 'ingegeven', 'geklikt', 'getikt', 'virus', 'buitengesloten'];

export const NUMBER_KEYWORDS: Record<string, string[]> = {
  fraudstop: ['fraudstop', 'card stop', 'cardstop', 'kaart blokkeren', 'bankkaart blokkeren', 'fraude', 'bank', 'bankkaart kwijt'],
  emergency: ['112', 'noodnummer', 'nood', 'gevaar', 'ambulance', 'brandweer'],
  police: ['101', 'politie', 'aangifte'],
  docstop: ['doc stop', 'docstop', 'identiteitskaart kwijt', 'identiteitskaart gestolen', 'paspoort kwijt', 'eid kwijt'],
  digibank: ['1700', 'digibank', 'hulp gsm', 'hulp computer', 'cursus', 'uitleg', 'vlaamse infolijn'],
  helpline1712: ['1712', 'geweld', 'misbruik', 'controle', 'partner', 'bedreigd'],
  safeonweb: ['safeonweb', 'verdacht bericht', 'doorsturen', 'melden', 'phishing melden', 'verdacht'],
  childfocus: ['child focus', '116000', 'kind bedreigd', 'kleinkind bedreigd', 'sextortion'],
  teleonthaal: ['tele onthaal', 'teleonthaal', '106', 'praten', 'luisterend oor', 'eenzaam', 'verdriet', 'schaamte'],
};

export interface ScreenEntry {
  href: string;
  label: string;
  keywords: string[];
}

export const SCREENS: ScreenEntry[] = [
  { href: '#/oplichting', label: 'Is dit oplichting? Kijk een bericht of telefoontje na', keywords: ['is dit oplichting', 'echt of vals', 'verdacht', 'verdacht bericht', 'phishing', 'controleren', 'check', 'sms', 'mail', 'oproep', 'echt adres', 'valse link', 'link nakijken', 'link controleren'] },
  { href: '#/oplichting/plakken', label: 'Plak een verdacht bericht of telefoonnummer', keywords: ['plakken', 'kopiëren', 'bericht plakken', 'link plakken', 'nummer nakijken', 'telefoonnummer nakijken', 'nummer controleren', 'wie belde mij', 'van wie is dit nummer', 'onbekend nummer', 'link controleren'] },
  { href: '#/hulp', label: 'Er ging iets mis: wat nu?', keywords: ['er ging iets mis', 'hulp', 'help', 'probleem', 'fout', 'nood', 'wat nu'] },
  { href: '#/noodkaart', label: 'Uw noodkaart', keywords: ['noodkaart', 'nummers', 'noodnummers', 'printen', 'afdrukken', 'contacten'] },
  { href: '#/bekeken', label: 'Houdt iemand u in de gaten?', keywords: ['bekeken', 'gevolgd', 'volgt', 'volgen', 'achtervolgd', 'bespied', 'controleert', 'gecontroleerd', 'partner', 'ex', 'stalker', 'jaloers', 'meelezen', 'tracker'] },
  { href: '#/overzetten', label: 'Naar een ander toestel: voortgang en noodkaart overzetten', keywords: ['overzetten', 'ander toestel', 'tablet', 'nieuwe gsm', 'nieuwe telefoon', 'computer', 'kopie', 'meenemen', 'twee toestellen', 'synchroniseren'] },
  { href: '#/overzicht', label: 'Overzicht van uw huis: alle opdrachten, ook om af te drukken', keywords: ['overzicht', 'alle opdrachten', 'afdrukken', 'printen', 'papier', 'op papier', 'lijst', 'wat is klaar', 'al klaar', 'gedaan', 'voortgang', 'stand van zaken'] },
  { href: '#/belangrijkste', label: 'De belangrijkste opdrachten', keywords: ['belangrijkste', 'belangrijkste opdrachten', 'eerste opdrachten', 'volgorde', 'waar begin ik', 'wat eerst'] },
  { href: '#/controle', label: 'Jaarlijkse controle: klopt alles nog?', keywords: ['jaarlijkse controle', 'controle', 'jaarlijks', 'elk jaar', 'nakijken', 'klopt alles nog', 'herinnering', 'agenda', 'kalender', 'onderhoud', 'checkup', 'check-up'] },
  { href: '#/tekst', label: 'Tekst groter of kleiner maken', keywords: ['tekst groter', 'grote letters', 'letters groter', 'lettergrootte', 'tekstgrootte', 'te klein', 'kleine letters', 'slecht zien', 'slechtziend', 'bril', 'ogen', 'lezen lukt niet'] },
  { href: '#/oefenen', label: 'Oefenhoek: leer oplichting herkennen, en test uzelf', keywords: ['leren', 'soorten oplichting', 'trucs', 'oefenen', 'oefening', 'oefenhoek', 'quiz', 'test', 'mezelf testen', 'vragen beantwoorden', 'leren herkennen', 'voorbeelden', 'spel', 'spelletje'] },
  { href: '#/vraaghulp', label: 'Vraag hulp aan iemand die u vertrouwt', keywords: ['hulp vragen', 'iemand vragen', 'ik zit vast', 'vast', 'lukt niet', 'het lukt niet', 'vertrouwenspersoon', 'familie', 'dochter helpt', 'zoon helpt', 'samen doen', 'bericht sturen om hulp'] },
  { href: '#/helpen', label: 'Iemand anders helpen met De Huisbewaarder', keywords: ['iemand helpen', 'helpen', 'moeder helpen', 'vader helpen', 'ouders helpen', 'mama helpen', 'oma helpen', 'opa helpen', 'mantelzorger', 'helper'] },
  { href: '#/startscherm', label: 'De Huisbewaarder op uw startscherm zetten', keywords: ['installeren', 'app installeren', 'icoon', 'startscherm', 'beginscherm', 'snelkoppeling', 'app downloaden', 'huisbewaarder installeren'] },
  { href: '#/uitleg', label: 'Hoe werkt De Huisbewaarder?', keywords: ['uitleg', 'hoe werkt', 'hoe werkt deze app', 'help', 'huisbewaarder', 'begin', 'kennismaking', 'welkom'] },
  { href: '#/over', label: 'Over De Huisbewaarder: privacy en alles wissen', keywords: ['cookies verwijderd', 'cookies gewist', 'voortgang kwijt', 'mijn voortgang is weg', 'vinkjes weg', 'aansprakelijk', 'aansprakelijkheid', 'verantwoordelijk', 'fout in de app', 'privacy', 'wissen', 'alles wissen', 'gegevens', 'instellingen', 'iphone of android', 'versie'] },
];

/** Shown before the person types, and when nothing is found. */
export const SUGGESTIONS = ['Mijn bank belt', 'Gsm gestolen', 'Sms over een pakje', 'Wachtwoord vergeten', 'Facebook gehackt', 'Nieuwe gsm', 'Virus op mijn computer', 'Itsme'];
