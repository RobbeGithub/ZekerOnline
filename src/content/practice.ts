/**
 * The practice corner: 80 questions in four levels of 20.
 *
 * Rules for a new question:
 * - Only facts that are elsewhere in the app with a source (senders.ts, numbers.ts, the missions).
 * - A real address must be in senders.ts and checked at the source. A false one must be one of the `fake` addresses
 *   there, or already in a mission: never invent a new one, someone could own it.
 * - `why` is shown after every answer, right or wrong. It explains the sign, not just the outcome.
 * - A real message is one the person expects, or that asks nothing. Never teach that a link in a message is fine.
 * - Every level needs real messages too. Otherwise people learn to answer "Oplichting" without looking.
 * `npm run check:practice` guards most of this.
 */
export type Level = 1 | 2 | 3 | 4;

export interface WrongOption {
  text: string;
  /** Why this one isn't right. Shown before `why`. */
  why: string;
}

export interface PracticeQuestion {
  id: string;
  level: Level;
  /** The message or call, shown in a bubble. */
  from?: string;
  message?: string;
  /** What happened, when it isn't a message. */
  story?: string;
  /** 'scam' and 'real' are answered with "Echt" or "Oplichting". Otherwise the options below. */
  answer?: 'scam' | 'real';
  question?: string;
  right?: string;
  wrong?: WrongOption[];
  why: string;
  /** The mission that says more about this. */
  mission: string;
}

export const LEVEL_NAMES: Record<Level, string> = { 1: 'Om te beginnen', 2: 'Iets moeilijker', 3: 'Goed kijken', 4: 'Voor kenners' };

type Extra = { from?: string; message?: string; story?: string };
const scam = (id: string, level: Level, mission: string, from: string, message: string, why: string): PracticeQuestion => ({ id, level, mission, from, message, why, answer: 'scam' });
const real = (id: string, level: Level, mission: string, from: string, message: string, why: string): PracticeQuestion => ({ id, level, mission, from, message, why, answer: 'real' });
const choose = (id: string, level: Level, mission: string, extra: Extra, question: string, right: string, wrong: [string, string][], why: string): PracticeQuestion => ({
  id, level, mission, ...extra, question, right, wrong: wrong.map(([text, w]) => ({ text, why: w })), why,
});

export const PRACTICE: PracticeQuestion[] = [
  /* ---------- 1. Om te beginnen ---------- */
  scam('pakje-betalen', 1, 'sms-oproepen', 'Sms van “bpost”', 'Uw pakje wacht op u. Betaal vandaag nog € 1,99 via bpost-pakket-info.com',
    'Het echte adres is bpost.be. Het kleine bedrag is een lokmiddel: ze willen de gegevens van uw bankkaart.'),
  scam('nieuw-nummer', 1, 'oplichting', 'WhatsApp, onbekend nummer', 'Dag mama, dit is mijn nieuw nummer. Mijn gsm viel in het water. Kun je vandaag nog een rekening voor mij betalen?',
    'Een nieuw nummer, haast en een vraag om geld. Bel uw kind op het oude nummer.'),
  scam('loterij', 1, 'email-spam', 'Mail van “De Grote Loterij”', 'Proficiat! U wint € 850.000. Stuur eerst € 95 dossierkosten, dan krijgt u uw prijs.',
    'Wie niet meespeelt, kan niet winnen. En voor een echte prijs betaalt u nooit eerst zelf.'),
  scam('pincode-sms', 1, 'bank-nooit', 'Sms van “uw bank”', 'Uw kaart is geblokkeerd. Antwoord met uw kaartnummer en uw pincode, dan werkt ze vandaag weer.',
    'Een bank vraagt nooit uw pincode. Niet in een bericht en niet aan de telefoon.'),
  scam('itsme-vervalt', 1, 'itsme', 'Sms van “itsme”', 'Uw account vervalt morgen. Verleng het hier: itsme-verlengen.be',
    'itsme stuurt nooit een link om uw account opnieuw te activeren. Kijk in de app zelf als u iets wilt nakijken.'),
  real('kapper', 1, 'oplichting', 'Sms van uw kapper', 'Dag! Uw afspraak is donderdag om 14 uur. Tot dan!',
    'U maakte die afspraak zelf. Er wordt niets gevraagd: geen geld, geen code en geen link.'),
  real('brood', 1, 'oplichting', 'WhatsApp, het nummer van uw dochter dat u al jaren hebt', 'We zijn rond 6 uur bij jullie. Moeten we nog brood meebrengen?',
    'Een bekend nummer en een gewone vraag. Niemand wil geld of een code.'),
  real('bakker', 1, 'bank-meldingen', 'Melding van uw eigen bankapp, net nadat u betaalde', 'U betaalde € 12,80 bij de bakker.',
    'U deed die betaling zelf, en de melding vraagt niets. Kent u een betaling niet? Open dan zelf uw bankapp en kijk daar.'),
  real('bibliotheek', 1, 'email-spam', 'Mail van uw bibliotheek', 'Uw boeken moeten terug voor 14 januari. U kunt ze binnenbrengen tijdens de openingsuren.',
    'U leende die boeken zelf. Er staat geen link in, en u moet niets betalen.'),
  real('bestelling', 1, 'betaalapps', 'Mail van een webwinkel, net nadat u daar iets kocht', 'Bedankt voor uw bestelling. Wij verzenden ze morgen.',
    'U verwachtte deze mail, en er wordt niets gevraagd.'),
  real('waterwerken', 1, 'oplichting', 'Brief van uw gemeente', 'Op dinsdag is er in uw straat geen water van 9 tot 12 uur. Er zijn werken.',
    'De brief laat u iets weten en vraagt niets. Vertrouwt u een brief niet? Bel dan de gemeente, op het nummer van haar website.'),
  choose('microsoft-belt', 1, 'computer', { from: 'Oproep, onbekend nummer', message: '“Hier Microsoft. Er staat een virus op uw computer. Zet hem aan, dan help ik u.”' }, 'Wat doet u?',
    'Ik hang op', [
      ['Ik zet mijn computer aan en luister', 'Zo krijgt de beller toegang tot uw computer.'],
      ['Ik vraag zijn nummer en bel hem terug', 'Dan belt u opnieuw met dezelfde oplichter.'],
    ], 'Microsoft belt nooit zelf om te zeggen dat uw computer besmet is.'),
  choose('kaart-ophalen', 1, 'bank-nooit', { from: 'Oproep van “Card Stop”', message: '“Uw bankkaart is gekopieerd. Onze koerier komt ze vanavond bij u ophalen.”' }, 'Wat doet u?',
    'Ik hang op en geef mijn kaart aan niemand', [
      ['Ik geef de kaart mee, maar zonder de pincode', 'Ook zonder pincode kan een dief met uw kaart betalen.'],
      ['Ik knip de kaart in twee en geef ze mee', 'Geef ook een geknipte kaart nooit mee.'],
    ], 'Niemand van uw bank of van Card Stop komt ooit een kaart ophalen.'),
  choose('wie-pincode', 1, 'bank-nooit', {}, 'Wie mag naar uw pincode vragen?',
    'Niemand', [
      ['Mijn bank', 'Ook uw bank vraagt nooit uw pincode.'],
      ['De politie', 'Ook de politie vraagt nooit uw pincode.'],
    ], 'Wie aan de telefoon, in een bericht of aan de deur naar uw pincode vraagt, is een oplichter.'),
  choose('adres-bpost', 1, 'sms-oproepen', {}, 'Welk adres is echt van bpost?',
    'bpost.be', [['bpost-pakket-info.com', 'Daar staan extra woorden bij, en het eindigt op .com.']],
    'Het echte adres is kort: bpost.be. Oplichters plakken er vaak woorden bij, zoals ‘pakket’ of ‘info’.'),
  choose('adres-netflix', 1, 'email-spam', {}, 'Welk adres is echt van Netflix?',
    'netflix.com', [['netflix-betaling.com', 'Het woord ‘betaling’ hoort er niet bij.']],
    'Het echte adres is netflix.com. Typ het zelf in, of open de app. Dan hoeft u geen link te vertrouwen.'),
  choose('sirene', 1, 'computer', { story: 'U leest iets op het internet. Plots wordt het scherm rood. Er klinkt een sirene, en er staat: ‘VIRUS! Bel meteen dit nummer!’' }, 'Wat doet u?',
    'Ik sluit de pagina en bel niet', [
      ['Ik bel het nummer op het scherm', 'Dan belt u met de oplichters zelf.'],
      ['Ik betaal om het virus te laten weghalen', 'Er is geen virus. U betaalt voor niets.'],
    ], 'Het is een website die u bang wil maken. Een echte waarschuwing toont nooit een telefoonnummer of een sirene.'),
  choose('ophangen', 1, 'bank-nooit', { story: 'Iemand belt namens uw bank en heeft veel haast. U voelt zich niet op uw gemak.' }, 'Mag u gewoon ophangen?',
    'Ja, altijd', [
      ['Nee, dat is onbeleefd', 'Een echte medewerker neemt u dat niet kwalijk.'],
      ['Alleen als ik zeker ben dat het oplichting is', 'U hoeft niet zeker te zijn. Een raar gevoel is genoeg.'],
    ], 'Hang op en bel zelf uw bank. Een echte medewerker vindt dat altijd goed.'),
  choose('code-vriendin', 1, 'nepvrienden', { from: 'Messenger, van een vriendin', message: 'Ik heb je per ongeluk een code gestuurd per sms. Kun je die even doorsturen?' }, 'Wat doet u?',
    'Ik stuur niets en bel haar op', [
      ['Ik stuur de code, want ik ken haar', 'Haar account is misschien gestolen. Met die code nemen ze ook uw account over.'],
      ['Ik vraag via Messenger of ze het echt is', 'Is haar account gestolen? Dan antwoordt de oplichter.'],
    ], 'Een code die u krijgt, is altijd alleen voor u. Stuur ze naar niemand door.'),
  choose('code-zelf', 1, 'email-slot', { story: 'U meldt zich zelf aan bij uw e-mail. U krijgt een sms met een code. Op uw scherm staat: ‘Vul de code in’.' }, 'Wat doet u?',
    'Ik vul de code in op het scherm', [
      ['Ik wis de sms, want een code is altijd oplichting', 'U vroeg deze code zelf aan, door u aan te melden.'],
      ['Ik lees de code voor aan wie erom belt', 'Lees een code nooit voor. Wie erom belt, is een oplichter.'],
    ], 'U bent zelf bezig, op een pagina die u zelf opende. Dan mag u de code daar intypen. Een code aan iemand geven, is nooit in orde.'),

  /* ---------- 2. Iets moeilijker ---------- */
  scam('boete-sms', 2, 'overheid', 'Sms van “Politie”', 'U reed te snel. Betaal vandaag € 53. Vanaf morgen wordt het € 106: boete-betalen-be.com',
    'De politie stuurt nooit een sms om een boete te betalen. Een echte boete komt per brief of in uw eBox.'),
  scam('terugbetaling', 2, 'overheid', 'Mail van “FOD Financiën”', 'U krijgt € 312,40 terug van de belastingen. Vul hier uw rekeningnummer en uw kaartnummer in.',
    'Een terugbetaling komt vanzelf op de rekening die de overheid al kent. Ze vraagt daar nooit uw kaartnummer voor.'),
  scam('mutualiteit-mail', 2, 'email-spam', 'Mail van “CM”', 'Uw gegevens zijn te oud. Pas ze vandaag aan, anders stoppen uw terugbetalingen: cm-terugbetaling.com',
    'CM vraagt nooit via e-mail om uw gegevens aan te passen. Het echte adres is cm.be.'),
  scam('netflix-mail', 2, 'email-spam', 'Mail van “Netflix”', 'Uw betaling is mislukt. Geef binnen 24 uur een nieuwe bankkaart op: netflix-betaling.com',
    'Het echte adres is netflix.com, en de haast is een alarmteken. Open zelf de app van Netflix: daar ziet u of er iets mis is.'),
  scam('code-voorlezen', 2, 'bank-nooit', 'Oproep van “uw bank”', '“U krijgt nu een sms met een code. Lees ze even voor, dan houd ik de dief tegen.”',
    'Met die code laat u de dief juist binnen. Een bank vraagt nooit om een code voor te lezen.'),
  real('ebox-document', 2, 'overheid', 'Mail van My eBox', 'U hebt een nieuw document. U kunt het lezen in uw eBox.',
    'De mail laat u iets weten en vraagt niets. Wilt u het document lezen? Typ dan zelf myebox.be in.'),
  real('ziekenhuis', 2, 'sms-oproepen', 'Sms van het ziekenhuis waar u een afspraak hebt', 'Herinnering: uw afspraak is op 8 januari om 9.15 uur. Breng uw identiteitskaart mee.',
    'U kent die afspraak, en er staat geen link in. Uw kaart meenemen naar het ziekenhuis is heel gewoon.'),
  real('straatfeest', 2, 'whatsapp', 'WhatsApp, de groep van uw straat', 'Zaterdag is het straatfeest! Wie brengt er een slaatje mee?',
    'Een groep die u kent, en een vraag over iets gewoons. Niemand wil geld of een code.'),
  real('uittreksel', 2, 'bank-meldingen', 'Melding van uw eigen bankapp', 'Uw rekeninguittreksel van december staat klaar.',
    'De melding komt van de app die u zelf op uw gsm zette, en ze vraagt niets.'),
  real('factuur-app', 2, 'email-spam', 'Melding van de app van Proximus op uw gsm', 'Uw nieuwe factuur staat klaar in de app.',
    'De melding komt uit de app zelf. Komt zo’n bericht per sms of mail, met een link? Open dan toch zelf de app.'),
  choose('koper-kaart', 2, 'tweedehands', { from: 'WhatsApp, van een koper op 2dehands', message: 'Ik heb betaald! Vul hier de gegevens van uw bankkaart in, dan komt het geld op uw rekening.' }, 'Wat doet u?',
    'Ik vul niets in en stop met deze koper', [
      ['Ik vul mijn kaartnummer in, maar niet mijn pincode', 'Ook met uw kaartnummer alleen kunnen ze geld stelen.'],
      ['Ik vraag de koper om een andere link', 'Een andere link van dezelfde oplichter is even vals.'],
    ], 'Om geld te krijgen, vult u nooit de gegevens van uw bankkaart in.'),
  choose('veilige-rekening', 2, 'bank-nooit', { from: 'Oproep, het nummer van uw bank op het scherm', message: '“Er wordt nu geld van uw rekening gehaald! Zet uw spaargeld snel over naar een veilige rekening.”' }, 'Wat doet u?',
    'Ik hang op en bel zelf het nummer op mijn bankkaart', [
      ['Ik zet het geld over, want het nummer klopt', 'Oplichters kunnen het echte nummer van uw bank op uw scherm laten verschijnen.'],
      ['Ik blijf aan de lijn en vraag om bewijs', 'Een oplichter heeft altijd een antwoord klaar. Hoe langer u luistert, hoe moeilijker het wordt.'],
    ], 'Een ‘veilige rekening’ bestaat niet. Uw bank vraagt nooit om uw geld over te zetten.'),
  choose('adres-vals', 2, 'email-spam', {}, 'Twee adressen zijn echt. Welk adres is vals?',
    'proximus-factuur.com', [
      ['telenet.be', 'Dit is het echte adres van Telenet.'],
      ['vlaanderen.be', 'Dit is het echte adres van de Vlaamse overheid.'],
    ], 'Het echte adres van Proximus is proximus.be. Een extra woord met een streepje, zoals ‘-factuur’, is vaak een alarmteken.'),
  choose('zelf-typen', 2, 'bank-nooit', { story: 'U wilt naar de website van uw bank, Belfius.' }, 'Wat is de veiligste manier?',
    'Ik typ zelf belfius.be in, of ik open de app', [
      ['Ik tik op een link in een mail van Belfius', 'Die mail kan vals zijn, ook als hij er echt uitziet.'],
      ['Ik zoek ‘Belfius’ en tik op het eerste resultaat', 'Bovenaan staat vaak reclame. Ook oplichters kunnen reclame kopen.'],
    ], 'Typt u het adres zelf in, dan hoeft u geen enkele link te vertrouwen.'),
  choose('online-liefde', 2, 'nepvrienden', { story: 'U chat al twee maanden met iemand die u online leerde kennen. U zag hem nog nooit in het echt. Nu vraagt hij € 500 voor een vliegtuigticket, om u te bezoeken.' }, 'Wat doet u?',
    'Ik stuur niets, en praat erover met iemand die ik vertrouw', [
      ['Ik stuur € 100, als teken van vertrouwen', 'Wie één keer betaalt, krijgt daarna altijd een nieuwe vraag.'],
      ['Ik vraag eerst een foto van zijn paspoort', 'Zo’n foto kan gestolen of nagemaakt zijn.'],
    ], 'Geld vragen aan iemand die men nooit zag, is een bekende vorm van oplichting. Hoe lief de berichten ook zijn.'),
  choose('anydesk', 2, 'apps-opruimen', { from: 'Oproep van “Telenet”', message: '“Uw internet is gehackt. Zet even de app AnyDesk op uw gsm, dan los ik het voor u op.”' }, 'Wat doet u?',
    'Ik installeer niets en hang op', [
      ['Ik installeer de app, want AnyDesk bestaat echt', 'De app is echt, maar de beller kan er uw gsm mee bedienen.'],
      ['Ik laat hem alleen meekijken', 'Dan ziet hij ook uw wachtwoorden, uw codes en uw bankapp.'],
    ], 'Wie u zelf opbelt en een app wil laten installeren, is een oplichter. Ook als hij heel vriendelijk is.'),
  choose('advocaat', 2, 'ai-nooit', { from: 'Oproep, onbekend nummer', message: '“Oma, ik ben het! Ik had een ongeluk. Ik heb € 3.000 nodig voor de advocaat. Zeg niets tegen mama!”' }, 'Wat doet u?',
    'Ik hang op en bel mijn kleinkind op zijn gewone nummer', [
      ['Ik betaal snel, want ik herken zijn stem', 'Een computer kan een stem namaken.'],
      ['Ik beloof te zwijgen, en denk er eerst over na', 'Zwijgen is precies wat de oplichter wil. Praat er meteen over met iemand.'],
    ], 'Haast, een geheim en geld: drie alarmtekens samen. Een familiecodewoord helpt om zeker te zijn.'),
  choose('link-getikt', 2, 'sms-oproepen', { story: 'U tikte per ongeluk op een link in een vreemde sms. Er ging een pagina open. U vulde niets in en installeerde niets.' }, 'Wat doet u?',
    'Ik sluit de pagina', [
      ['Ik laat mijn gsm meteen helemaal wissen', 'Dat is niet nodig. U vulde niets in.'],
      ['Ik vul iets in, om te zien wat er gebeurt', 'Vul nooit iets in op zo’n pagina.'],
    ], 'Alleen tikken is meestal niet erg. Vulde u wel een wachtwoord, code of kaartnummer in? Tik dan onderaan op ‘Er ging iets mis’.'),
  choose('code-gegeven', 2, 'bank-nooit', { story: 'U gaf aan de telefoon een code van uw bank door. Nu denkt u: dit was oplichting.' }, 'Wat doet u eerst?',
    'Ik bel meteen Fraudstop: 078 170 170', [
      ['Ik bel morgen naar mijn bankkantoor', 'Wacht niet. Hoe sneller u belt, hoe meer kans dat uw geld nog veilig is.'],
      ['Ik zeg niets, want ik schaam me', 'Dit overkomt elk jaar duizenden verstandige mensen. Alleen wie belt, kan geholpen worden.'],
    ], 'Fraudstop is dag en nacht bereikbaar, en verbindt u door met uw eigen bank.'),
  choose('doorsturen', 2, 'email-spam', { story: 'U krijgt een verdachte mail. U wilt anderen waarschuwen.' }, 'Naar wie stuurt u de mail door?',
    'Naar verdacht@safeonweb.be', [
      ['Naar al mijn vrienden', 'Dan kunnen zij per ongeluk op de link tikken.'],
      ['Terug naar de afzender, met een boze tekst', 'Dan weet de oplichter dat u zijn mails leest.'],
    ], 'Safeonweb is van de overheid. Zij kunnen valse websites laten blokkeren. Daarna mag u de mail wissen.'),

  /* ---------- 3. Goed kijken ---------- */
  scam('qr-terugbetaling', 3, 'itsme', 'WhatsApp van “FOD Financiën”', 'Uw terugbetaling staat klaar. Scan deze QR-code met de app MyGov.be om ze te ontvangen.',
    'Wie u een QR-code stuurt om te scannen, wil zich in uw naam aanmelden. Voor een terugbetaling hoeft u niets te doen.'),
  scam('bekende-belg', 3, 'beleggen', 'Reclame op Facebook, met een foto van een bekende Belg', '‘Zo verdien ik € 3.000 per week.’ Begin vandaag al met € 250!',
    'Foto’s en zelfs video’s van bekende mensen worden nagemaakt. Niemand kan u een zekere winst beloven.'),
  scam('dubbel-betaald', 3, 'sms-oproepen', 'Sms van “Proximus”', 'U betaalde uw factuur twee keer. Vraag € 48,90 terug via proximus-factuur.com',
    'Het echte adres is proximus.be. Geld terugkrijgen klinkt leuk, en net daarom kijkt men minder goed. Open zelf de app van Proximus.'),
  scam('kaartlezer', 3, 'bank-nooit', 'Mail van “Crelan”', 'Er zijn nieuwe veiligheidsregels. Activeer uw kaartlezer opnieuw voor 31 december, via mijn-crelan.com',
    'Het echte adres is crelan.be. ‘Nieuwe regels’ en een einddatum moeten u doen haasten.'),
  scam('waardebonnen', 3, 'facebook', 'Facebookpagina van “een grote supermarkt”', 'Wij geven 100 waardebonnen van € 250 weg! Deel dit bericht en vul uw gegevens in om te winnen.',
    'Iedereen kan een pagina maken met de naam van een winkel. Zo verzamelen oplichters gegevens. Kijk op de echte website van de winkel of de actie bestaat.'),
  real('nieuwe-kaart', 3, 'bank-nooit', 'Brief van uw bank', 'Uw bankkaart vervalt binnenkort. U krijgt vanzelf een nieuwe kaart met de post. U hoeft niets te doen.',
    'Dat klopt: een nieuwe kaart komt vanzelf. De brief vraagt geen geld, geen code en geen haast.'),
  real('bpost-app', 3, 'sms-oproepen', 'Melding van de app My bpost, u bestelde iets', 'Uw pakje komt morgen tussen 10 en 12 uur.',
    'U verwacht een pakje, en de melding komt uit de app zelf. Er wordt niets gevraagd.'),
  real('nieuw-toestel', 3, 'hoofdaccount', 'Melding op uw gsm, net nadat u zich aanmeldde op uw nieuwe tablet', 'Nieuwe aanmelding op uw account. Was u dit niet? Verander dan uw wachtwoord bij Instellingen.',
    'U meldde zich net zelf aan. De melding stuurt u naar Instellingen, en niet naar een link. Was u het niet? Open dan zelf Instellingen.'),
  real('apotheek', 3, 'sms-oproepen', 'Sms van uw apotheek, u bestelde iets', 'Uw bestelling is klaar. U kunt ze afhalen tot zaterdag.',
    'U bestelde het zelf, en u betaalt pas in de apotheek. Er staat geen link in.'),
  real('bankkantoor', 3, 'bank-nooit', 'Oproep van uw bankkantoor, u hebt morgen een afspraak', '“Uw afspraak van morgen kan niet doorgaan. Belt u ons zelf even voor een nieuwe datum?”',
    'Niemand vraagt geld, een code of gegevens, en u mag zelf bellen. Gebruik daarvoor het nummer dat u al had.'),
  choose('adres-belfius', 3, 'bank-nooit', {}, 'Welk adres is echt van Belfius?',
    'belfius.be', [
      ['belfius.be.belfius-aanmelden.com', 'Het begint goed, maar alleen het einde telt. Dat is hier belfius-aanmelden.com.'],
      ['belfius-aanmelden.com', 'Het woord ‘aanmelden’ hoort er niet bij.'],
    ], 'Kijk altijd naar het einde van een adres. Daar moet belfius.be staan.'),
  choose('boete-betalen', 3, 'overheid', { story: 'U kreeg een echte verkeersboete, met de post. U wilt ze online betalen.' }, 'Waar doet u dat?',
    'Ik typ zelf justonweb.be in', [
      ['Via de link in een sms van de politie', 'De politie stuurt nooit een sms om een boete te betalen.'],
      ['Op boete-betalen-be.com', 'Dat adres is niet van de overheid.'],
    ], 'Justonweb.be is de echte website voor verkeersboetes. Typ het adres zelf in.'),
  choose('itsme-onverwacht', 3, 'itsme', { from: 'Vraag in uw app itsme', message: 'Bevestig uw aanmelding bij uw bank.', story: 'U bent op dat moment nergens mee bezig.' }, 'Wat doet u?',
    'Ik weiger', [
      ['Ik bevestig, want de vraag staat in de echte app', 'De app is echt. Maar iemand anders deed die aanvraag, en niet u.'],
      ['Ik wacht tot iemand belt met uitleg', 'Dat is precies wat een oplichter dan doet.'],
    ], 'Iemand probeert zich in uw naam aan te melden. Weiger, en bel daarna zelf uw bank.'),
  choose('itsme-zelf', 3, 'itsme', { story: 'U opent zelf de website van uw mutualiteit en meldt u aan met itsme. In de app staat: ‘Bevestig uw aanmelding’, met de naam van uw mutualiteit.' }, 'Wat doet u?',
    'Ik kijk of de naam klopt, en bevestig dan', [
      ['Ik weiger, want itsme is gevaarlijk', 'Bent u zelf begonnen en klopt de naam? Dan is itsme net een goed slot.'],
      ['Ik bevestig meteen, zonder te lezen', 'Lees altijd eerst voor wie u bevestigt, en waarvoor.'],
    ], 'U begon er zelf aan, op een website die u zelf opende. Dan mag u bevestigen, als de naam klopt.'),
  choose('loodgieter', 3, 'naamcheck', { from: 'Mail van uw loodgieter', message: 'Let op: ons rekeningnummer is veranderd. Betaal onze factuur van € 640 op het nieuwe nummer hieronder.' }, 'Wat doet u?',
    'Ik bel de loodgieter, op het nummer dat ik al had', [
      ['Ik betaal, want de factuur en het bedrag kloppen', 'Soms onderscheppen oplichters een echte factuur. Ze veranderen alleen het rekeningnummer.'],
      ['Ik antwoord op de mail, om het na te vragen', 'Misschien leest de oplichter mee, en antwoordt hij zelf.'],
    ], 'Een nieuw rekeningnummer in een mail kijkt u altijd na met een telefoontje.'),
  choose('naam-klopt-niet', 3, 'naamcheck', { story: 'U koopt iets online. Uw bankapp waarschuwt: de naam hoort niet bij dit rekeningnummer. De verkoper zegt: ‘Dat is de rekening van mijn zus.’' }, 'Wat doet u?',
    'Ik betaal niet', [
      ['Ik betaal, want zijn uitleg klinkt logisch', 'Elke oplichter heeft een uitleg klaar voor een naam die niet klopt.'],
      ['Ik betaal eerst de helft', 'Ook die helft bent u dan kwijt.'],
    ], 'Uw bank waarschuwt niet voor niets. Klopt de naam niet, dan stopt u.'),
  choose('mutualiteit-belt', 3, 'sms-oproepen', { from: 'Oproep van “uw mutualiteit”', message: '“U krijgt nog € 180 terug. Ik heb alleen het nummer van uw bankkaart nodig.”' }, 'Wat doet u?',
    'Ik geef niets, en bel zelf mijn mutualiteit', [
      ['Ik geef mijn kaartnummer, maar niet mijn pincode', 'Ook met uw kaartnummer alleen kunnen ze geld stelen.'],
      ['Ik vraag of ze later terugbelt', 'Dan belt dezelfde oplichter opnieuw. Bel liever zelf.'],
    ], 'Uw mutualiteit kent uw rekeningnummer al. Om geld terug te krijgen, is uw bankkaart nooit nodig.'),
  choose('vakantiehuis', 3, 'betaalapps', { story: 'U vindt online een prachtig vakantiehuis, veel goedkoper dan de rest. De eigenaar wil dat u vandaag alles overschrijft, buiten de website om.' }, 'Wat doet u?',
    'Ik betaal niet, en zoek een ander huis', [
      ['Ik betaal de helft als voorschot', 'Ook die helft bent u dan kwijt.'],
      ['Ik vraag eerst meer foto’s', 'Foto’s zijn makkelijk te stelen van een andere website.'],
    ], 'Heel goedkoop, veel haast, en betalen buiten de website om: drie alarmtekens samen.'),
  choose('app-via-sms', 3, 'apps-opruimen', { from: 'Sms van “bpost”', message: 'Installeer onze nieuwe app om uw pakje te volgen. Tik hier.' }, 'U wilt die app wel. Wat doet u?',
    'Ik zoek ze zelf in de App Store of de Play Store', [
      ['Ik installeer ze via de link in de sms', 'Zo kan er een valse app op uw gsm komen, die meekijkt met alles wat u doet.'],
      ['Ik stuur de link door naar mijn dochter', 'Dan loopt zij ook gevaar. Toon haar liever uw scherm.'],
    ], 'Haal apps alleen uit de App Store of de Play Store, en zoek ze daar zelf op.'),
  choose('naam-op-scherm', 3, 'noodkaart', { story: 'Uw gsm rinkelt. Op het scherm staat ‘Mijn bank’, want u bewaarde dat nummer zelf in uw contacten.' }, 'Bent u nu zeker dat het uw bank is?',
    'Nee, ook dat kan vals zijn', [
      ['Ja, want ik bewaarde dat nummer zelf', 'Oplichters kunnen het echte nummer nabootsen. Uw gsm toont dan de naam uit uw contacten.'],
      ['Ja, als de beller mijn naam en adres kent', 'Uw naam en adres zijn vaak al ergens gelekt.'],
    ], 'Alleen als u zelf belt, weet u zeker met wie u spreekt.'),

  /* ---------- 4. Voor kenners ---------- */
  scam('belfius-beleefd', 4, 'email-spam', 'Mail van “Belfius” <info@belfius-aanmelden.com>', 'Beste klant, uw jaarlijkse controle staat klaar. U kunt zich aanmelden via de knop hieronder. Bedankt voor uw vertrouwen.',
    'Geen haast en geen fouten, en toch vals. Kijk naar het einde van het mailadres: daar staat belfius-aanmelden.com, en niet belfius.be.'),
  scam('geld-terughalen', 4, 'beleggen', 'Mail van “Dienst Slachtofferhulp”', 'Was u slachtoffer van oplichting? Wij halen uw geld terug. U betaalt vooraf alleen € 150 dossierkosten.',
    'Oplichters zoeken hun slachtoffers vaak een tweede keer op. Wie vooraf geld vraagt om uw geld terug te halen, is zelf een oplichter.'),
  scam('ebox-rechtbank', 4, 'overheid', 'Mail van “My eBox”', 'U hebt een ongelezen brief van de rechtbank. Lees ze binnen 48 uur via myebox-bericht.com',
    'Het echte adres is myebox.be. De rechtbank en de 48 uur moeten u bang maken. Typ zelf myebox.be in, dan ziet u of er echt een brief is.'),
  scam('limiet-hoger', 4, 'bank-limieten', 'Oproep van “uw bank”', '“U hoeft mij geen code te geven. Zet in uw app gewoon uw limiet hoger, dan kan ik uw geld beschermen.”',
    'Een hogere limiet beschermt niets. Ze helpt alleen een dief: hij kan dan meer geld in één keer weghalen.'),
  scam('chauffeur', 4, 'sms-oproepen', 'Sms van “DPD”', 'Onze chauffeur vond uw huis niet. Kies een nieuw moment via dpd-pakje.info',
    'Er wordt geen geld gevraagd, en toch is het vals. Het echte adres is dpd.com. Typ het zelf in, en zoek op het nummer van uw pakje.'),
  real('tarieven', 4, 'email-spam', 'Mail van uw bank', 'Op 1 februari veranderen onze tarieven. U vindt de lijst in onze app of in uw kantoor.',
    'Geen link, geen vraag en geen haast. Wilt u de lijst zien? Open dan zelf de app.'),
  real('belastingbrief', 4, 'overheid', 'Brief in uw eBox, die u zelf opende via myebox.be', 'U moet nog € 214 belastingen betalen, voor 28 februari. U kunt online betalen via MyMinfin.',
    'Een vraag om geld kan ook echt zijn. U opende uw eBox zelf, en betalen gaat via MyMinfin. Kijk daar na of het bedrag klopt.'),
  real('wachtwoord-veranderd', 4, 'email-wachtwoord', 'Mail, net nadat u zelf uw wachtwoord veranderde', 'Uw wachtwoord is veranderd. Was u dat niet? Open dan zelf onze app en kijk uw account na.',
    'U deed het net zelf. De mail vraagt niet om te tikken of iets in te vullen.'),
  real('pensioen', 4, 'overheid', 'Mail van de Pensioendienst', 'Er staat een nieuw document in uw pensioendossier op mypension.be.',
    'De mail laat u iets weten en vraagt niets. mypension.be is het echte adres. Typ het zelf in als u het document wilt lezen.'),
  real('pizza', 4, 'nepvrienden', 'WhatsApp, het gewone nummer van uw zoon', 'Kun je me nog € 20 terugbetalen voor de pizza van gisteren? Geen haast.',
    'Een bekend nummer, en u at gisteren samen pizza. Niet elke vraag om geld is oplichting. Hebt u toch een raar gevoel? Bel hem even.'),
  choose('adres-volgen', 4, 'sms-oproepen', {}, 'Welk adres is echt van bpost?',
    'track.bpost.cloud', [
      ['bpost.be.bpost-pakket-info.com', 'Het begint goed, maar het einde telt. Dat is hier bpost-pakket-info.com.'],
      ['www.bpost-pakket-info.com', 'Met www ervoor blijft het een vals adres.'],
    ], 'Het einde telt: bpost.cloud is van bpost, net als bpost.be. Niet zeker? Kijk het adres na bij ‘Is dit oplichting?’, of open zelf de app.'),
  choose('slotje', 4, 'browser', { story: 'Een website heeft een adres dat met https begint, en er staat een slotje bij.' }, 'Is die website dan te vertrouwen?',
    'Nee, ook een valse website heeft vaak een slotje', [
      ['Ja, het slotje betekent dat de website echt is', 'Iedereen kan een slotje krijgen voor zijn website, ook een oplichter.'],
      ['Ja, maar alleen op een computer', 'Op een computer en op een gsm betekent het slotje hetzelfde.'],
    ], 'Het slotje zegt alleen dat niemand onderweg kan meelezen. Het zegt niet van wie de website is. Kijk daarvoor naar het adres.'),
  choose('adres-itsme', 4, 'itsme', {}, 'Welk adres is echt van itsme?',
    'itsme-id.com', [
      ['itsme-verlengen.be', 'itsme vraagt u nooit om iets te verlengen via een link.'],
      ['itsme-id.com.itsme-verlengen.be', 'Het begint goed, maar het einde telt. Dat is hier itsme-verlengen.be.'],
    ], 'Een adres met een streepje is soms toch echt. Niet zeker? Open dan de app zelf, of kijk het adres na bij ‘Is dit oplichting?’.'),
  choose('zelfde-gesprek', 4, 'sms-oproepen', { story: 'U krijgt een sms over uw bankkaart. Hij staat in hetzelfde gesprek als de echte berichten van uw bank.' }, 'Is die sms dan zeker echt?',
    'Nee, oplichters kunnen dezelfde naam gebruiken', [
      ['Ja, want hij staat bij de echte berichten', 'Uw gsm zet alle berichten met dezelfde naam bij elkaar, ook valse.'],
      ['Ja, als er geen schrijffouten in staan', 'Valse berichten zijn vandaag vaak foutloos geschreven.'],
    ], 'Kijk naar wat er gevraagd wordt, en niet naar de naam erboven. Open zelf uw bankapp als u iets wilt nakijken.'),
  choose('minuut-wachten', 4, 'bank-nooit', { story: 'U hing op tijdens een verdacht telefoontje. Nu wilt u met uw vaste telefoon zelf uw bank bellen.' }, 'Waarom wacht u eerst een minuut?',
    'De oplichter kan nog aan de lijn zijn', [
      ['Dan is de bank minder druk bezig', 'Dat heeft er niets mee te maken. Het gaat om de telefoonlijn.'],
      ['Dan vergeet de oplichter mijn nummer', 'Uw nummer kent hij al. Het gaat om de telefoonlijn.'],
    ], 'Bij sommige vaste telefoons blijft de lijn even open. Dan hoort u opnieuw de oplichter. Wacht een minuut, of bel met een ander toestel.'),
  choose('kent-gegevens', 4, 'bank-nooit', { story: 'Een beller zegt dat hij van uw bank is. Hij kent uw naam, uw adres en de laatste cijfers van uw rekening.' }, 'Wat bewijst dat?',
    'Niets', [
      ['Dat hij echt van de bank is', 'Zulke gegevens lekken vaak, en oplichters kopen ze.'],
      ['Dat hij mij wil helpen', 'Hij gebruikt uw gegevens juist om uw vertrouwen te winnen.'],
    ], 'Gegevens over u zijn vaak ergens gelekt. Hang op, en bel zelf het nummer op uw bankkaart.'),
  choose('code-ongevraagd', 4, 'email-slot', { from: 'Sms', message: 'Uw code is 482 913. Deel deze code met niemand.', story: 'U vroeg geen code aan.' }, 'Wat betekent dat, en wat doet u?',
    'Iemand probeert misschien in mijn account te komen. Ik geef de code aan niemand', [
      ['Niets. Ik antwoord met ‘STOP’', 'Antwoorden helpt niet. Misschien kent iemand uw wachtwoord al.'],
      ['Ik lees de code voor aan wie erover belt', 'Zo laat u de oplichter zelf binnen. Hij wacht net op die code.'],
    ], 'Zonder die code raakt hij normaal niet binnen: uw tweede slot werkt. Verander wel uw wachtwoord. Open daarvoor zelf de app of de website.'),
  choose('qr-koper', 4, 'tweedehands', { from: 'Koper op Vinted, via WhatsApp', message: 'Scan deze QR-code met uw betaalapp, dan krijgt u meteen uw geld.' }, 'Wat doet u?',
    'Ik scan niet: met zo’n code betaal ik zelf', [
      ['Ik scan de code en bevestig met mijn pincode', 'Met uw pincode bevestigt u dat er geld van uw rekening gaat.'],
      ['Ik scan de code, en kijk daarna mijn rekening na', 'Dan is het te laat: het geld is al weg.'],
    ], 'Vraagt uw app om een bedrag te bevestigen? Dan betaalt u. Om geld te krijgen, hoeft u nooit iets te bevestigen.'),
  choose('videogesprek', 4, 'ai-nooit', { story: 'U krijgt een videogesprek van een onbekend nummer. U ziet en hoort uw zoon. Hij zegt dat hij dringend € 1.500 nodig heeft.' }, 'Wat doet u?',
    'Ik hang op en bel hem op zijn eigen nummer', [
      ['Ik betaal, want ik zie hem met mijn eigen ogen', 'Een computer kan een gezicht en een stem namaken.'],
      ['Ik vraag wanneer hij jarig is', 'Dat staat vaak op Facebook. Vraag liever naar uw familiecodewoord.'],
    ], 'Een onbekend nummer, haast en geld blijven alarmtekens, ook met beeld erbij.'),
  choose('winst-opnemen', 4, 'beleggen', { story: 'U belegde € 250 via een website. Volgens de website is dat nu € 1.900. Om het geld te krijgen, moet u eerst € 400 ‘belasting’ betalen.' }, 'Wat doet u?',
    'Ik betaal niets meer, en bel mijn bank', [
      ['Ik betaal de € 400, want ik krijg € 1.900 terug', 'Die winst bestaat niet. Het is alleen een getal op een scherm.'],
      ['Ik laat het geld staan, dan groeit het nog', 'Er groeit niets. Hoe langer u wacht, hoe kleiner de kans dat uw bank nog iets kan doen.'],
    ], 'Echte belastingen betaalt u nooit vooraf aan een beleggingswebsite. Bel ook de politie: u bent waarschijnlijk opgelicht.'),
];

export const PRACTICE_BY_ID: Record<string, PracticeQuestion> = Object.fromEntries(PRACTICE.map((q) => [q.id, q]));
