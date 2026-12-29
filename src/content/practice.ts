/**
 * "Oefenen" in the practice corner: 100 questions in four levels of 25. The topics to study first are in topics.ts.
 *
 * Rules for a new question:
 * - Only facts that are elsewhere in the app with a source (senders.ts, numbers.ts, topics.ts, the missions).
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
  /** The topic in "Leren" (topics.ts) that explains this trick. */
  topic: string;
}

export const LEVEL_NAMES: Record<Level, string> = { 1: 'Om te beginnen', 2: 'Iets moeilijker', 3: 'Goed kijken', 4: 'Voor kenners' };

type Extra = { from?: string; message?: string; story?: string };
const scam = (id: string, level: Level, topic: string, from: string, message: string, why: string): PracticeQuestion => ({ id, level, topic, from, message, why, answer: 'scam' });
const real = (id: string, level: Level, topic: string, from: string, message: string, why: string): PracticeQuestion => ({ id, level, topic, from, message, why, answer: 'real' });
const choose = (id: string, level: Level, topic: string, extra: Extra, question: string, right: string, wrong: [string, string][], why: string): PracticeQuestion => ({
  id, level, topic, ...extra, question, right, wrong: wrong.map(([text, w]) => ({ text, why: w })), why,
});

export const PRACTICE: PracticeQuestion[] = [
  /* ---------- 1. Om te beginnen ---------- */
  scam('pakje-betalen', 1, 'links', 'Sms van “bpost”', 'Uw pakje wacht op u. Betaal vandaag nog € 1,99 via bpost-pakket-info.com',
    'Het echte adres is bpost.be. Het kleine bedrag is een lokmiddel: ze willen de gegevens van uw bankkaart.'),
  scam('nieuw-nummer', 1, 'familie', 'WhatsApp, onbekend nummer', 'Dag mama, dit is mijn nieuw nummer. Mijn gsm viel in het water. Kun je vandaag nog een rekening voor mij betalen?',
    'Een nieuw nummer, haast en een vraag om geld. Bel uw kind op het oude nummer.'),
  scam('loterij', 1, 'links', 'Mail van “De Grote Loterij”', 'Proficiat! U wint € 850.000. Stuur eerst € 95 dossierkosten, dan krijgt u uw prijs.',
    'Wie niet meespeelt, kan niet winnen. En voor een echte prijs betaalt u nooit eerst zelf.'),
  scam('pincode-sms', 1, 'bank', 'Sms van “uw bank”', 'Uw kaart is geblokkeerd. Antwoord met uw kaartnummer en uw pincode, dan werkt ze vandaag weer.',
    'Een bank vraagt nooit uw pincode. Niet in een bericht en niet aan de telefoon.'),
  scam('itsme-vervalt', 1, 'codes', 'Sms van “itsme”', 'Uw account vervalt morgen. Verleng het hier: itsme-verlengen.be',
    'itsme stuurt nooit een link om uw account opnieuw te activeren. Kijk in de app zelf als u iets wilt nakijken.'),
  real('kapper', 1, 'links', 'Sms van uw kapper', 'Dag! Uw afspraak is donderdag om 14 uur. Tot dan!',
    'U maakte die afspraak zelf. Er wordt niets gevraagd: geen geld, geen code en geen link.'),
  real('brood', 1, 'familie', 'WhatsApp, het nummer van uw dochter dat u al jaren hebt', 'We zijn rond 6 uur bij jullie. Moeten we nog brood meebrengen?',
    'Een bekend nummer en een gewone vraag. Niemand wil geld of een code.'),
  real('bakker', 1, 'bank', 'Melding van uw eigen bankapp, net nadat u betaalde', 'U betaalde € 12,80 bij de bakker.',
    'U deed die betaling zelf, en de melding vraagt niets. Kent u een betaling niet? Open dan zelf uw bankapp en kijk daar.'),
  real('bibliotheek', 1, 'links', 'Mail van uw bibliotheek', 'Uw boeken moeten terug voor 14 januari. U kunt ze binnenbrengen tijdens de openingsuren.',
    'U leende die boeken zelf. Er staat geen link in, en u moet niets betalen.'),
  real('bestelling', 1, 'webwinkel', 'Mail van een webwinkel, net nadat u daar iets kocht', 'Bedankt voor uw bestelling. Wij verzenden ze morgen.',
    'U verwachtte deze mail, en er wordt niets gevraagd.'),
  real('waterwerken', 1, 'links', 'Brief van uw gemeente', 'Op dinsdag is er in uw straat geen water van 9 tot 12 uur. Er zijn werken.',
    'De brief laat u iets weten en vraagt niets. Vertrouwt u een brief niet? Bel dan de gemeente, op het nummer van haar website.'),
  choose('microsoft-belt', 1, 'meekijken', { from: 'Oproep, onbekend nummer', message: '“Hier Microsoft. Er staat een virus op uw computer. Zet hem aan, dan help ik u.”' }, 'Wat doet u?',
    'Ik hang op', [
      ['Ik zet mijn computer aan en luister', 'Zo krijgt de beller toegang tot uw computer.'],
      ['Ik vraag zijn nummer en bel hem terug', 'Dan belt u opnieuw met dezelfde oplichter.'],
    ], 'Microsoft belt nooit zelf om te zeggen dat uw computer besmet is.'),
  choose('kaart-ophalen', 1, 'bank', { from: 'Oproep van “Card Stop”', message: '“Uw bankkaart is gekopieerd. Onze koerier komt ze vanavond bij u ophalen.”' }, 'Wat doet u?',
    'Ik hang op en geef mijn kaart aan niemand', [
      ['Ik geef de kaart mee, maar zonder de pincode', 'Ook zonder pincode kan een dief met uw kaart betalen.'],
      ['Ik knip de kaart in twee en geef ze mee', 'Geef ook een geknipte kaart nooit mee.'],
    ], 'Niemand van uw bank of van Card Stop komt ooit een kaart ophalen.'),
  choose('wie-pincode', 1, 'bank', {}, 'Wie mag naar uw pincode vragen?',
    'Niemand', [
      ['Mijn bank', 'Ook uw bank vraagt nooit uw pincode.'],
      ['De politie', 'Ook de politie vraagt nooit uw pincode.'],
    ], 'Wie aan de telefoon, in een bericht of aan de deur naar uw pincode vraagt, is een oplichter.'),
  choose('adres-bpost', 1, 'links', {}, 'Welk adres is echt van bpost?',
    'bpost.be', [['bpost-pakket-info.com', 'Daar staan extra woorden bij, en het eindigt op .com.']],
    'Het echte adres is kort: bpost.be. Oplichters plakken er vaak woorden bij, zoals ‘pakket’ of ‘info’.'),
  choose('chatbot-brief', 1, 'chatbot', { story: 'U laat een chatbot, zoals ChatGPT, een brief aan uw bank schrijven.' }, 'Wat typt u niet in?',
    'Mijn rekeningnummer', [
      ['Dat de brief beleefd moet zijn', 'Dat mag u typen. Het zegt niets over u.'],
      ['Dat ik een vraag heb over mijn kaart', 'Dat mag u typen, zolang u er geen nummers bij zet.'],
    ], 'Wat u in een chatbot typt, kan bewaard worden. Laat namen, adressen en nummers weg, en vul ze daarna zelf in.'),
  choose('sirene', 1, 'meekijken', { story: 'U leest iets op het internet. Plots wordt het scherm rood. Er klinkt een sirene, en er staat: ‘VIRUS! Bel meteen dit nummer!’' }, 'Wat doet u?',
    'Ik sluit de pagina en bel niet', [
      ['Ik bel het nummer op het scherm', 'Dan belt u met de oplichters zelf.'],
      ['Ik betaal om het virus te laten weghalen', 'Er is geen virus. U betaalt voor niets.'],
    ], 'Het is een website die u bang wil maken. Een echte waarschuwing toont nooit een telefoonnummer of een sirene.'),
  choose('ophangen', 1, 'bank', { story: 'Iemand belt namens uw bank en heeft veel haast. U voelt zich niet op uw gemak.' }, 'Mag u gewoon ophangen?',
    'Ja, altijd', [
      ['Nee, dat is onbeleefd', 'Een echte medewerker neemt u dat niet kwalijk.'],
      ['Alleen als ik zeker ben dat het oplichting is', 'U hoeft niet zeker te zijn. Een raar gevoel is genoeg.'],
    ], 'Hang op en bel zelf uw bank. Een echte medewerker vindt dat altijd goed.'),
  choose('code-vriendin', 1, 'codes', { from: 'Messenger, van een vriendin', message: 'Ik heb je per ongeluk een code gestuurd per sms. Kun je die even doorsturen?' }, 'Wat doet u?',
    'Ik stuur niets en bel haar op', [
      ['Ik stuur de code, want ik ken haar', 'Haar account is misschien gestolen. Met die code nemen ze ook uw account over.'],
      ['Ik vraag via Messenger of ze het echt is', 'Is haar account gestolen? Dan antwoordt de oplichter.'],
    ], 'Een code die u krijgt, is altijd alleen voor u. Stuur ze naar niemand door.'),
  choose('code-zelf', 1, 'codes', { story: 'U meldt zich zelf aan bij uw e-mail. U krijgt een sms met een code. Op uw scherm staat: ‘Vul de code in’.' }, 'Wat doet u?',
    'Ik vul de code in op het scherm', [
      ['Ik wis de sms, want een code is altijd oplichting', 'U vroeg deze code zelf aan, door u aan te melden.'],
      ['Ik lees de code voor aan wie erom belt', 'Lees een code nooit voor. Wie erom belt, is een oplichter.'],
    ], 'U bent zelf bezig, op een pagina die u zelf opende. Dan mag u de code daar intypen. Een code aan iemand geven, is nooit in orde.'),
  scam('factuur-bijlage', 1, 'bijlage', 'Mail van een firma die u niet kent', 'In de bijlage vindt u uw factuur van € 489. Betaal vandaag nog, anders komen er kosten bij.',
    'U kocht daar niets, en u moet snel betalen. Open de bijlage niet: er kan een virus in zitten.'),
  real('foto-feest', 1, 'bijlage', 'Mail van uw zus, ze belde u daarnet', 'Hier is de foto van het feest, zoals beloofd.',
    'U verwacht deze foto, want uw zus vertelde het u zelf aan de telefoon. Verwacht u een bijlage niet? Bel dan eerst.'),
  choose('kaart-lenen', 1, 'geldezel', { from: 'Een kennis', message: '“Mag er even € 1.000 op uw rekening komen? U stuurt het door, en u mag € 100 houden.”' }, 'Wat doet u?',
    'Ik zeg nee', [
      ['Ik doe het, want het is snel verdiend', 'Het geld is meestal gestolen. U kunt er zelf voor gestraft worden.'],
      ['Ik vraag € 200 in plaats van € 100', 'Ook dan helpt u om gestolen geld door te sturen.'],
    ], 'Wie echt geld moet krijgen, gebruikt zijn eigen rekening.'),
  choose('schoenen', 1, 'webwinkel', { story: 'Op Facebook ziet u dure schoenen voor € 19. Een klok telt af: nog 5 minuten!' }, 'Wat doet u eerst?',
    'Ik zoek de naam van de winkel op', [
      ['Ik koop snel, voordat de klok op nul staat', 'De klok moet u doen haasten. Morgen begint ze gewoon opnieuw.'],
      ['Ik betaal met een overschrijving, dat is veiliger', 'Na een overschrijving krijgt u uw geld moeilijk terug.'],
    ], 'Een heel lage prijs en een klok die aftelt, zijn alarmsignalen. Zoek de naam van de winkel samen met het woord ‘oplichting’.'),
  choose('knappe-arts', 1, 'liefde', { story: 'Een knappe arts in het buitenland stuurt u elke dag lieve berichten. Bellen met beeld wil hij niet: zijn camera is altijd stuk.' }, 'Wat valt u op?',
    'Ik kan niet zien wie hij echt is', [
      ['Niets, zijn camera is gewoon stuk', 'Een camera die altijd stuk is, is een bekende uitleg van oplichters.'],
      ['Niets, want zijn foto ziet er eerlijk uit', 'Oplichters gebruiken foto’s van iemand anders.'],
    ], 'Wie altijd een uitleg heeft om zich niet te tonen, heeft vaak iets te verbergen. Stuur nooit geld.'),

  /* ---------- 2. Iets moeilijker ---------- */
  scam('boete-sms', 2, 'links', 'Sms van “Politie”', 'U reed te snel. Betaal vandaag € 53. Vanaf morgen wordt het € 106: boete-betalen-be.com',
    'De politie stuurt nooit een sms om een boete te betalen. Een echte boete komt per brief of in uw eBox.'),
  scam('terugbetaling', 2, 'links', 'Mail van “FOD Financiën”', 'U krijgt € 312,40 terug van de belastingen. Vul hier uw rekeningnummer en uw kaartnummer in.',
    'Een terugbetaling komt vanzelf op de rekening die de overheid al kent. Ze vraagt daar nooit uw kaartnummer voor.'),
  scam('mutualiteit-mail', 2, 'links', 'Mail van “CM”', 'Uw gegevens zijn te oud. Pas ze vandaag aan, anders stoppen uw terugbetalingen: cm-terugbetaling.com',
    'CM vraagt nooit via e-mail om uw gegevens aan te passen. Het echte adres is cm.be.'),
  scam('netflix-mail', 2, 'links', 'Mail van “Netflix”', 'Uw betaling is mislukt. Geef binnen 24 uur een nieuwe bankkaart op: netflix-betaling.com',
    'Het echte adres is netflix.com, en de haast is een alarmsignaal. Open zelf de app van Netflix: daar ziet u of er iets mis is.'),
  scam('code-voorlezen', 2, 'codes', 'Oproep van “uw bank”', '“U krijgt nu een sms met een code. Lees ze even voor, dan houd ik de dief tegen.”',
    'Met die code laat u de dief juist binnen. Een bank vraagt nooit om een code voor te lezen.'),
  real('ebox-document', 2, 'links', 'Mail van My eBox', 'U hebt een nieuw document. U kunt het lezen in uw eBox.',
    'De mail laat u iets weten en vraagt niets. Wilt u het document lezen? Typ dan zelf myebox.be in.'),
  real('ziekenhuis', 2, 'links', 'Sms van het ziekenhuis waar u een afspraak hebt', 'Herinnering: uw afspraak is op 8 januari om 9.15 uur. Breng uw identiteitskaart mee.',
    'U kent die afspraak, en er staat geen link in. Uw kaart meenemen naar het ziekenhuis is heel gewoon.'),
  real('straatfeest', 2, 'familie', 'WhatsApp, de groep van uw straat', 'Zaterdag is het straatfeest! Wie brengt er een slaatje mee?',
    'Een groep die u kent, en een vraag over iets gewoons. Niemand wil geld of een code.'),
  real('uittreksel', 2, 'bank', 'Melding van uw eigen bankapp', 'Uw rekeninguittreksel van december staat klaar.',
    'De melding komt van de app die u zelf op uw gsm zette, en ze vraagt niets.'),
  real('factuur-app', 2, 'bijlage', 'Melding van de app van Proximus op uw gsm', 'Uw nieuwe factuur staat klaar in de app.',
    'De melding komt uit de app zelf. Komt zo’n bericht per sms of mail, met een link? Open dan toch zelf de app.'),
  choose('koper-kaart', 2, 'tweedehands', { from: 'WhatsApp, van een koper op 2dehands', message: 'Ik heb betaald! Vul hier de gegevens van uw bankkaart in, dan komt het geld op uw rekening.' }, 'Wat doet u?',
    'Ik vul niets in en stop met deze koper', [
      ['Ik vul mijn kaartnummer in, maar niet mijn pincode', 'Ook met uw kaartnummer alleen kunnen ze geld stelen.'],
      ['Ik vraag de koper om een andere link', 'Een andere link van dezelfde oplichter is even vals.'],
    ], 'Om geld te krijgen, vult u nooit de gegevens van uw bankkaart in.'),
  choose('veilige-rekening', 2, 'bank', { from: 'Oproep, het nummer van uw bank op het scherm', message: '“Er wordt nu geld van uw rekening gehaald! Zet uw spaargeld snel over naar een veilige rekening.”' }, 'Wat doet u?',
    'Ik hang op en bel zelf het nummer op mijn noodkaart', [
      ['Ik zet het geld over, want het nummer klopt', 'Oplichters kunnen het echte nummer van uw bank op uw scherm laten verschijnen.'],
      ['Ik blijf aan de lijn en vraag om bewijs', 'Een oplichter heeft altijd een antwoord klaar. Hoe langer u luistert, hoe moeilijker het wordt.'],
    ], 'Een ‘veilige rekening’ bestaat niet. Uw bank vraagt nooit om uw geld over te zetten.'),
  choose('zelfde-wachtwoord', 2, 'wachtwoord', { story: 'U maakt een account bij een nieuwe webwinkel. U moet een wachtwoord kiezen.' }, 'Welk wachtwoord neemt u?',
    'Een lang wachtwoord dat ik nergens anders gebruik', [
      ['Hetzelfde als van mijn e-mail, dan vergeet ik het niet', 'Wordt de webwinkel gehackt? Dan kunnen dieven ook in uw e-mail.'],
      ['De naam van mijn kleinkind en een geboortejaar', 'Zulke wachtwoorden zijn makkelijk te raden.'],
    ], 'Uw gsm kan het voor u maken en onthouden. Of neem vier losse woorden, en schrijf ze in uw boekje.'),
  choose('zelf-typen', 2, 'links', { story: 'U wilt naar de website van uw bank, Belfius.' }, 'Wat is de veiligste manier?',
    'Ik typ zelf belfius.be in, of ik open de app', [
      ['Ik tik op een link in een mail van Belfius', 'Die mail kan vals zijn, ook als hij er echt uitziet.'],
      ['Ik zoek ‘Belfius’ en tik op het eerste resultaat', 'Bovenaan staat vaak reclame. Ook oplichters kunnen reclame kopen.'],
    ], 'Typt u het adres zelf in, dan hoeft u geen enkele link te vertrouwen.'),
  choose('online-liefde', 2, 'liefde', { story: 'U chat al twee maanden met iemand die u online leerde kennen. U zag hem nog nooit in het echt. Nu vraagt hij € 500 voor een vliegtuigticket, om u te bezoeken.' }, 'Wat doet u?',
    'Ik stuur niets, en praat erover met iemand die ik vertrouw', [
      ['Ik stuur € 100, als teken van vertrouwen', 'Wie één keer betaalt, krijgt daarna altijd een nieuwe vraag.'],
      ['Ik vraag eerst een foto van zijn paspoort', 'Zo’n foto kan gestolen of nagemaakt zijn.'],
    ], 'Geld vragen aan iemand die men nooit zag, is een bekende vorm van oplichting. Hoe lief de berichten ook zijn.'),
  choose('anydesk', 2, 'meekijken', { from: 'Oproep van “Telenet”', message: '“Uw internet is gehackt. Zet even de app AnyDesk op uw gsm, dan los ik het voor u op.”' }, 'Wat doet u?',
    'Ik installeer niets en hang op', [
      ['Ik installeer de app, want AnyDesk bestaat echt', 'De app is echt, maar de beller kan er uw gsm mee bedienen.'],
      ['Ik laat hem alleen meekijken', 'Dan ziet hij ook uw wachtwoorden, uw codes en uw bankapp.'],
    ], 'Wie u zelf opbelt en een app wil laten installeren, is een oplichter. Ook als hij heel vriendelijk is.'),
  choose('advocaat', 2, 'familie', { from: 'Oproep, onbekend nummer', message: '“Oma, ik ben het! Ik had een ongeluk. Ik heb € 3.000 nodig voor de advocaat. Zeg niets tegen mama!”' }, 'Wat doet u?',
    'Ik hang op en bel mijn kleinkind op zijn gewone nummer', [
      ['Ik betaal snel, want ik herken zijn stem', 'Een computer kan een stem namaken.'],
      ['Ik beloof te zwijgen, en denk er eerst over na', 'Zwijgen is precies wat de oplichter wil. Praat er meteen over met iemand.'],
    ], 'Haast, een geheim en geld: drie alarmsignalen samen. Een familiecodewoord helpt om zeker te zijn.'),
  choose('link-getikt', 2, 'links', { story: 'U tikte per ongeluk op een link in een vreemde sms. Er ging een pagina open. U vulde niets in en installeerde niets.' }, 'Wat doet u?',
    'Ik sluit de pagina', [
      ['Ik laat mijn gsm meteen helemaal wissen', 'Dat is niet nodig. U vulde niets in.'],
      ['Ik vul iets in, om te zien wat er gebeurt', 'Vul nooit iets in op zo’n pagina.'],
    ], 'Alleen tikken is meestal niet erg. Vulde u wel een wachtwoord, code of kaartnummer in? Tik dan onderaan op ‘Er ging iets mis’.'),
  choose('code-gegeven', 2, 'codes', { story: 'U gaf aan de telefoon een code van uw bank door. Nu denkt u: dit was oplichting.' }, 'Wat doet u eerst?',
    'Ik bel meteen Fraudstop: 078 170 170', [
      ['Ik bel morgen naar mijn bankkantoor', 'Wacht niet. Hoe sneller u belt, hoe meer kans dat uw geld nog veilig is.'],
      ['Ik zeg niets, want ik schaam me', 'Dit overkomt elk jaar duizenden verstandige mensen. Alleen wie belt, kan geholpen worden.'],
    ], 'Fraudstop is dag en nacht bereikbaar, en verbindt u door met uw eigen bank.'),
  choose('doorsturen', 2, 'links', { story: 'U krijgt een verdachte mail. U wilt anderen waarschuwen.' }, 'Naar wie stuurt u de mail door?',
    'Naar verdacht@safeonweb.be', [
      ['Naar al mijn vrienden', 'Dan kunnen zij per ongeluk op de link tikken.'],
      ['Terug naar de afzender, met een boze tekst', 'Dan weet de oplichter dat u zijn mails leest.'],
    ], 'Safeonweb is van de overheid. Zij kunnen valse websites laten blokkeren. Daarna mag u de mail wissen.'),
  scam('gefilmd', 2, 'chantage', 'Mail van een onbekende', 'Ik filmde u met uw camera. Betaal vandaag € 900 in bitcoin, of al uw contacten krijgen de video.',
    'Duizenden mensen krijgen dezelfde mail. Er is bijna nooit een video. Betaal niet, antwoord niet en verwijder de mail.'),
  real('hotel-tijd', 2, 'links', 'Mail van het hotel dat u zelf boekte', 'Wij verwachten u op 12 mei vanaf 15 uur. U betaalt bij ons aan de balie.',
    'U boekte dit hotel zelf, en er wordt niets gevraagd: geen link, geen kaart en geen haast.'),
  choose('een-cent', 2, 'tweedehands', { from: 'Koper op 2dehands', message: 'Wilt u eerst 1 cent overschrijven via deze link? Dan weet ik dat u echt bent.' }, 'Wat doet u?',
    'Ik tik niet op de link', [
      ['Ik doe het, want 1 cent is bijna niets', 'Het gaat niet om die cent. Op de valse pagina geeft u de codes van uw bank.'],
      ['Ik stuur een foto van mijn identiteitskaart', 'Met die foto kan de koper zich voordoen als u.'],
    ], 'Een eerlijke koper heeft geen cent van u nodig. Blijf in de app van 2dehands, en stop met deze koper.'),
  choose('inhoud-inschakelen', 2, 'bijlage', { story: 'U opende een bestand uit een mail. Er staat: ‘Klik op Inhoud inschakelen om de tekst te lezen.’' }, 'Wat doet u?',
    'Ik klik er niet op en sluit het bestand', [
      ['Ik klik erop, anders kan ik niets lezen', 'Net door die klik kan een virus starten.'],
      ['Ik stuur het bestand door naar mijn zoon', 'Dan loopt zijn computer ook gevaar. Toon hem liever uw scherm.'],
    ], 'Een gewone factuur of brief kunt u lezen zonder iets in te schakelen.'),
  choose('geld-vergissing', 2, 'geldezel', { story: 'Er staat plots € 950 van een onbekende op uw rekening. Een beller zegt: ‘Een vergissing! Stort het door naar dit andere rekeningnummer.’' }, 'Wat doet u?',
    'Ik stort niets door en bel zelf mijn bank', [
      ['Ik stort het door, want het is niet van mij', 'Misschien helpt u zo om gestolen geld te verplaatsen.'],
      ['Ik houd het geld en zeg niets', 'Het geld is niet van u. Uw bank kan het op de juiste manier terugsturen.'],
    ], 'Een echte vergissing lost de bank op. Daar hebt u de beller niet voor nodig.'),

  /* ---------- 3. Goed kijken ---------- */
  scam('qr-terugbetaling', 3, 'codes', 'WhatsApp van “FOD Financiën”', 'Uw terugbetaling staat klaar. Scan deze QR-code met de app MyGov.be om ze te ontvangen.',
    'Wie u een QR-code stuurt om te scannen, wil zich in uw naam aanmelden. Voor een terugbetaling hoeft u niets te doen.'),
  scam('bekende-belg', 3, 'beleggen', 'Reclame op Facebook, met een foto van een bekende Belg', '‘Zo verdien ik € 3.000 per week.’ Begin vandaag al met € 250!',
    'Foto’s en zelfs video’s van bekende mensen worden nagemaakt. Niemand kan u een zekere winst beloven.'),
  scam('dubbel-betaald', 3, 'links', 'Sms van “Proximus”', 'U betaalde uw factuur twee keer. Vraag € 48,90 terug via proximus-factuur.com',
    'Het echte adres is proximus.be. Geld terugkrijgen klinkt leuk, en net daarom kijkt men minder goed. Open zelf de app van Proximus.'),
  scam('kaartlezer', 3, 'links', 'Mail van “Crelan”', 'Er zijn nieuwe veiligheidsregels. Activeer uw kaartlezer opnieuw voor 31 december, via mijn-crelan.com',
    'Het echte adres is crelan.be. ‘Nieuwe regels’ en een einddatum moeten u doen haasten.'),
  scam('waardebonnen', 3, 'webwinkel', 'Facebookpagina van “een grote supermarkt”', 'Wij geven 100 waardebonnen van € 250 weg! Deel dit bericht en vul uw gegevens in om te winnen.',
    'Iedereen kan een pagina maken met de naam van een winkel. Zo verzamelen oplichters gegevens. Kijk op de echte website van de winkel of de actie bestaat.'),
  real('nieuwe-kaart', 3, 'bank', 'Brief van uw bank', 'Uw bankkaart vervalt binnenkort. U krijgt vanzelf een nieuwe kaart met de post. U hoeft niets te doen.',
    'Dat klopt: een nieuwe kaart komt vanzelf. De brief vraagt geen geld, geen code en geen haast.'),
  real('bpost-app', 3, 'links', 'Melding van de app My bpost, u bestelde iets', 'Uw pakje komt morgen tussen 10 en 12 uur.',
    'U verwacht een pakje, en de melding komt uit de app zelf. Er wordt niets gevraagd.'),
  real('nieuw-toestel', 3, 'codes', 'Melding op uw gsm, net nadat u zich aanmeldde op uw nieuwe tablet', 'Nieuwe aanmelding op uw account. Was u dit niet? Verander dan uw wachtwoord bij Instellingen.',
    'U meldde zich net zelf aan. De melding stuurt u naar Instellingen, en niet naar een link. Was u het niet? Open dan zelf Instellingen.'),
  real('apotheek', 3, 'links', 'Sms van uw apotheek, u bestelde iets', 'Uw bestelling is klaar. U kunt ze afhalen tot zaterdag.',
    'U bestelde het zelf, en u betaalt pas in de apotheek. Er staat geen link in.'),
  real('bankkantoor', 3, 'bank', 'Oproep van uw bankkantoor, u hebt morgen een afspraak', '“Uw afspraak van morgen kan niet doorgaan. Belt u ons zelf even voor een nieuwe datum?”',
    'Niemand vraagt geld, een code of gegevens, en u mag zelf bellen. Gebruik daarvoor het nummer dat u al had.'),
  choose('adres-belfius', 3, 'links', {}, 'Welk adres is echt van Belfius?',
    'belfius.be', [
      ['belfius.be.belfius-aanmelden.com', 'Het begint goed, maar alleen het einde telt. Dat is hier belfius-aanmelden.com.'],
      ['belfius-aanmelden.com', 'Het woord ‘aanmelden’ hoort er niet bij.'],
    ], 'Kijk altijd naar het einde van een adres. Daar moet belfius.be staan.'),
  choose('chatbot-nummer', 3, 'chatbot', { story: 'U vraagt aan een chatbot het telefoonnummer van uw bank. U krijgt meteen een nummer.' }, 'Belt u dat nummer?',
    'Nee, ik neem het nummer op mijn noodkaart', [
      ['Ja, want een computer vergist zich niet', 'Een chatbot kan een fout nummer geven, en klinkt dan even zeker.'],
      ['Ja, en ik vraag of het echt de bank is', 'Een oplichter zegt gewoon ja.'],
    ], 'Een nummer van een chatbot kan oud of fout zijn. Het juiste staat op uw noodkaart, en op de website van uw bank als u die zelf opent.'),
  choose('itsme-onverwacht', 3, 'codes', { from: 'Vraag in uw app itsme', message: 'Bevestig uw aanmelding bij uw bank.', story: 'U bent op dat moment nergens mee bezig.' }, 'Wat doet u?',
    'Ik weiger', [
      ['Ik bevestig, want de vraag staat in de echte app', 'De app is echt. Maar iemand anders deed die aanvraag, en niet u.'],
      ['Ik wacht tot iemand belt met uitleg', 'Dat is precies wat een oplichter dan doet.'],
    ], 'Iemand probeert zich in uw naam aan te melden. Weiger, en bel daarna zelf uw bank.'),
  choose('itsme-zelf', 3, 'codes', { story: 'U opent zelf de website van uw ziekenfonds en meldt zich aan met itsme. In de app staat: ‘Bevestig uw aanmelding’, met de naam van uw ziekenfonds.' }, 'Wat doet u?',
    'Ik kijk of de naam klopt, en bevestig dan', [
      ['Ik weiger, want itsme is gevaarlijk', 'Bent u zelf begonnen en klopt de naam? Dan is itsme net een goed slot.'],
      ['Ik bevestig meteen, zonder te lezen', 'Lees altijd eerst voor wie u bevestigt, en waarvoor.'],
    ], 'U begon er zelf aan, op een website die u zelf opende. Dan mag u bevestigen, als de naam klopt.'),
  choose('loodgieter', 3, 'bijlage', { from: 'Mail van uw loodgieter', message: 'Let op: ons rekeningnummer is veranderd. Betaal onze factuur van € 640 op het nieuwe nummer hieronder.' }, 'Wat doet u?',
    'Ik bel de loodgieter, op het nummer dat ik al had', [
      ['Ik betaal, want de factuur en het bedrag kloppen', 'Soms onderscheppen oplichters een echte factuur. Ze veranderen alleen het rekeningnummer.'],
      ['Ik antwoord op de mail, om het na te vragen', 'Misschien leest de oplichter mee, en antwoordt hij zelf.'],
    ], 'Een nieuw rekeningnummer in een mail kijkt u altijd na met een telefoontje.'),
  choose('naam-klopt-niet', 3, 'webwinkel', { story: 'U koopt iets online. Uw bankapp waarschuwt: de naam hoort niet bij dit rekeningnummer. De verkoper zegt: ‘Dat is de rekening van mijn zus.’' }, 'Wat doet u?',
    'Ik betaal niet', [
      ['Ik betaal, want zijn uitleg klinkt logisch', 'Elke oplichter heeft een uitleg klaar voor een naam die niet klopt.'],
      ['Ik betaal eerst de helft', 'Ook die helft bent u dan kwijt.'],
    ], 'Uw bank waarschuwt niet voor niets. Klopt de naam niet, dan stopt u.'),
  choose('mutualiteit-belt', 3, 'bank', { from: 'Oproep van “uw ziekenfonds”', message: '“U krijgt nog € 180 terug. Ik heb alleen het nummer van uw bankkaart nodig.”' }, 'Wat doet u?',
    'Ik geef niets, en bel zelf mijn ziekenfonds', [
      ['Ik geef mijn kaartnummer, maar niet mijn pincode', 'Ook met uw kaartnummer alleen kunnen ze geld stelen.'],
      ['Ik vraag of ze later terugbelt', 'Dan belt dezelfde oplichter opnieuw. Bel liever zelf.'],
    ], 'Uw ziekenfonds kent uw rekeningnummer al. Om geld terug te krijgen, is uw bankkaart nooit nodig.'),
  choose('vakantiehuis', 3, 'webwinkel', { story: 'U vindt online een prachtig vakantiehuis, veel goedkoper dan de rest. De eigenaar wil dat u vandaag alles overschrijft, buiten de website om.' }, 'Wat doet u?',
    'Ik betaal niet, en zoek een ander huis', [
      ['Ik betaal de helft als voorschot', 'Ook die helft bent u dan kwijt.'],
      ['Ik vraag eerst meer foto’s', 'Foto’s zijn makkelijk te stelen van een andere website.'],
    ], 'Heel goedkoop, veel haast, en betalen buiten de website om: drie alarmsignalen samen.'),
  choose('app-via-sms', 3, 'links', { from: 'Sms van “bpost”', message: 'Installeer onze nieuwe app om uw pakje te volgen. Tik hier.' }, 'U wilt die app wel. Wat doet u?',
    'Ik zoek ze zelf in de App Store of de Play Store', [
      ['Ik installeer ze via de link in de sms', 'Zo kan er een valse app op uw gsm komen, die meekijkt met alles wat u doet.'],
      ['Ik stuur de link door naar mijn dochter', 'Dan loopt zij ook gevaar. Toon haar liever uw scherm.'],
    ], 'Haal apps alleen uit de App Store of de Play Store, en zoek ze daar zelf op.'),
  choose('naam-op-scherm', 3, 'bank', { story: 'Uw gsm rinkelt. Op het scherm staat ‘Mijn bank’, want u bewaarde dat nummer zelf in uw contacten.' }, 'Weet u nu zeker dat het uw bank is?',
    'Nee, ook dat kan vals zijn', [
      ['Ja, want ik bewaarde dat nummer zelf', 'Oplichters kunnen het echte nummer nabootsen. Uw gsm toont dan de naam uit uw contacten.'],
      ['Ja, als de beller mijn naam en adres kent', 'Uw naam en adres zijn vaak al ergens gelekt.'],
    ], 'Alleen als u zelf belt, weet u zeker met wie u spreekt.'),
  scam('hotel-kaart', 3, 'links', 'WhatsApp van “uw hotel”', 'Uw reservatie vervalt over 12 uur. Bevestig uw bankkaart via de link, of u verliest uw kamer.',
    'Oplichters weten soms echt dat u een hotel boekte. Bel het hotel zelf, op het nummer in uw eigen bevestiging.'),
  real('tandarts', 3, 'bijlage', 'Mail van uw tandarts, u was er vorige week', 'In de bijlage vindt u de rekening van uw bezoek. U mag ook betalen bij uw volgende afspraak.',
    'U was er echt, en er is geen haast. Kent u het bedrag of het rekeningnummer niet? Bel dan zelf de tandarts.'),
  choose('proefpakket', 3, 'webwinkel', { story: 'Er gaat elke maand € 39 van uw kaart, naar een winkel die u niet kent. Het begon met een gratis proefpakket.' }, 'Wat doet u?',
    'Ik zeg het schriftelijk op en bel mijn bank', [
      ['Ik laat alleen mijn kaart blokkeren', 'Dan stopt de betaling misschien, maar niet het abonnement. De winkel kan u rekeningen blijven sturen.'],
      ['Ik wacht, want het stopt vanzelf', 'Een abonnement loopt door tot u het opzegt.'],
    ], 'Bij het gratis pakket hoorde een abonnement. Zeg het op met een brief of een mail, en bewaar een kopie.'),
  choose('thuiswerk', 3, 'geldezel', { from: 'Bericht op Facebook', message: 'Thuis werken? U ontvangt geld en stuurt het door. 10% is voor u!' }, 'Is dat een gewone job?',
    'Nee, zo sturen dieven gestolen geld door', [
      ['Ja, veel mensen werken tegenwoordig thuis', 'Een echte firma heeft uw rekening niet nodig om geld door te sturen.'],
      ['Ja, als er een contract bij zit', 'Een contract is snel nagemaakt. Het geld blijft gestolen.'],
    ], 'Wie geld van anderen doorstuurt, is een geldezel. Daarvoor kunt u gestraft worden, ook als u niet wist dat het geld gestolen was.'),
  choose('geheime-liefde', 3, 'liefde', { from: 'Iemand die u alleen online kent', message: 'Vertel nog niemand over ons. Je familie zou ons geluk niet begrijpen.' }, 'Waarom vraagt hij dat?',
    'Zodat niemand mij kan waarschuwen', [
      ['Omdat hij verlegen is', 'Dat zal hij zeggen. Maar een geheim helpt vooral hem.'],
      ['Omdat hij mij wil verrassen', 'Een verrassing duurt geen maanden, en gaat niet over uw familie.'],
    ], 'Een oplichter wil dat u alleen naar hem luistert. Praat erover met iemand die u vertrouwt.'),

  /* ---------- 4. Voor kenners ---------- */
  scam('belfius-beleefd', 4, 'links', 'Mail van “Belfius” <info@belfius-aanmelden.com>', 'Beste klant, uw jaarlijkse controle staat klaar. U kunt zich aanmelden via de knop hieronder. Bedankt voor uw vertrouwen.',
    'Geen haast en geen fouten, en toch vals. Kijk naar het einde van het mailadres: daar staat belfius-aanmelden.com, en niet belfius.be.'),
  scam('geld-terughalen', 4, 'beleggen', 'Mail van “Dienst Slachtofferhulp”', 'Was u slachtoffer van oplichting? Wij halen uw geld terug. U betaalt vooraf alleen € 150 dossierkosten.',
    'Oplichters zoeken hun slachtoffers vaak een tweede keer op. Wie vooraf geld vraagt om uw geld terug te halen, is zelf een oplichter.'),
  scam('ebox-rechtbank', 4, 'links', 'Mail van “My eBox”', 'U hebt een ongelezen brief van de rechtbank. Lees ze binnen 48 uur via myebox-bericht.com',
    'Het echte adres is myebox.be. De rechtbank en de 48 uur moeten u bang maken. Typ zelf myebox.be in, dan ziet u of er echt een brief is.'),
  scam('limiet-hoger', 4, 'bank', 'Oproep van “uw bank”', '“U hoeft mij geen code te geven. Zet in uw app gewoon uw limiet hoger, dan kan ik uw geld beschermen.”',
    'Een hogere limiet beschermt niets. Ze helpt alleen een dief: hij kan dan meer geld in één keer weghalen.'),
  scam('chauffeur', 4, 'links', 'Sms van “DPD”', 'Onze chauffeur vond uw huis niet. Kies een nieuw moment via dpd-pakje.info',
    'Er wordt geen geld gevraagd, en toch is het vals. Het echte adres is dpd.com. Typ het zelf in, en zoek op het nummer van uw pakje.'),
  real('tarieven', 4, 'links', 'Mail van uw bank', 'Op 1 februari veranderen onze tarieven. U vindt de lijst in onze app of in uw kantoor.',
    'Geen link, geen vraag en geen haast. Wilt u de lijst zien? Open dan zelf de app.'),
  real('belastingbrief', 4, 'links', 'Brief in uw eBox, die u zelf opende via myebox.be', 'U moet nog € 214 belastingen betalen, voor 28 februari. U kunt online betalen via MyMinfin.',
    'Een vraag om geld kan ook echt zijn. U opende uw eBox zelf, en betalen gaat via MyMinfin. Kijk daar na of het bedrag klopt.'),
  real('wachtwoord-veranderd', 4, 'links', 'Mail, net nadat u zelf uw wachtwoord veranderde', 'Uw wachtwoord is veranderd. Was u dat niet? Open dan zelf onze app en kijk uw account na.',
    'U deed het net zelf. De mail vraagt niet om te tikken of iets in te vullen.'),
  real('pensioen', 4, 'links', 'Mail van de Pensioendienst', 'Er staat een nieuw document in uw pensioendossier op mypension.be.',
    'De mail laat u iets weten en vraagt niets. mypension.be is het echte adres. Typ het zelf in als u het document wilt lezen.'),
  real('pizza', 4, 'familie', 'WhatsApp, het gewone nummer van uw zoon', 'Kun je me nog € 20 terugbetalen voor de pizza van gisteren? Geen haast.',
    'Een bekend nummer, en u at gisteren samen pizza. Niet elke vraag om geld is oplichting. Hebt u toch een raar gevoel? Bel hem even.'),
  choose('adres-volgen', 4, 'links', {}, 'Welk adres is echt van bpost?',
    'track.bpost.cloud', [
      ['bpost.be.bpost-pakket-info.com', 'Het begint goed, maar het einde telt. Dat is hier bpost-pakket-info.com.'],
      ['www.bpost-pakket-info.com', 'Met www ervoor blijft het een vals adres.'],
    ], 'Het einde telt: bpost.cloud is van bpost, net als bpost.be. Niet zeker? Kijk het adres na bij ‘Is dit oplichting?’, of open zelf de app.'),
  choose('slotje', 4, 'links', { story: 'Een website heeft een adres dat met https begint, en er staat een slotje bij.' }, 'Is die website dan te vertrouwen?',
    'Nee, ook een valse website heeft vaak een slotje', [
      ['Ja, het slotje betekent dat de website echt is', 'Iedereen kan een slotje krijgen voor zijn website, ook een oplichter.'],
      ['Ja, maar alleen op een computer', 'Op een computer en op een gsm betekent het slotje hetzelfde.'],
    ], 'Het slotje zegt alleen dat niemand onderweg kan meelezen. Het zegt niet van wie de website is. Kijk daarvoor naar het adres.'),
  choose('gsm-vult-niets-in', 4, 'wachtwoord', { story: 'U opent een webwinkel via een link in een mail. Uw gsm vult daar anders altijd uw wachtwoord in. Nu niet.' }, 'Wat betekent dat misschien?',
    'Dat het adres niet klopt, en de website vals is', [
      ['Dat ik mijn wachtwoord zelf moet typen', 'Doe dat niet. Zo geeft u het misschien aan een oplichter.'],
      ['Dat mijn gsm stuk is', 'Uw gsm kijkt naar het adres. Is dat anders dan vroeger, dan vult hij niets in.'],
    ], 'Sluit de pagina, en open de webwinkel zelf. Vult uw gsm uw wachtwoord daar wel in? Dan was de link bijna zeker vals.'),
  choose('zelfde-gesprek', 4, 'links', { story: 'U krijgt een sms over uw bankkaart. Hij staat in hetzelfde gesprek als de echte berichten van uw bank.' }, 'Is die sms dan zeker echt?',
    'Nee, oplichters kunnen dezelfde naam gebruiken', [
      ['Ja, want hij staat bij de echte berichten', 'Uw gsm zet alle berichten met dezelfde naam bij elkaar, ook valse.'],
      ['Ja, als er geen schrijffouten in staan', 'Valse berichten zijn tegenwoordig vaak foutloos geschreven.'],
    ], 'Kijk naar wat er gevraagd wordt, en niet naar de naam erboven. Open zelf uw bankapp als u iets wilt nakijken.'),
  choose('minuut-wachten', 4, 'bank', { story: 'U hing op tijdens een verdacht telefoontje. Nu wilt u met uw vaste telefoon zelf uw bank bellen.' }, 'Waarom wacht u eerst een minuut?',
    'De oplichter kan nog aan de lijn zijn', [
      ['Dan is de bank minder druk bezig', 'Dat heeft er niets mee te maken. Het gaat om de telefoonlijn.'],
      ['Dan vergeet de oplichter mijn nummer', 'Uw nummer kent hij al. Het gaat om de telefoonlijn.'],
    ], 'Bij sommige vaste telefoons blijft de lijn even open. Dan hoort u opnieuw de oplichter. Wacht een minuut, of bel met een ander toestel.'),
  choose('kent-gegevens', 4, 'bank', { story: 'Een beller zegt dat hij van uw bank is. Hij kent uw naam, uw adres en de laatste cijfers van uw rekening.' }, 'Wat bewijst dat?',
    'Niets', [
      ['Dat hij echt van de bank is', 'Zulke gegevens lekken vaak, en oplichters kopen ze.'],
      ['Dat hij mij wil helpen', 'Hij gebruikt uw gegevens juist om uw vertrouwen te winnen.'],
    ], 'Gegevens over u zijn vaak ergens gelekt. Hang op, en bel zelf het nummer op uw noodkaart.'),
  choose('code-ongevraagd', 4, 'codes', { from: 'Sms', message: 'Uw code is 482 913. Deel deze code met niemand.', story: 'U vroeg geen code aan.' }, 'Wat betekent dat, en wat doet u?',
    'Iemand probeert misschien in mijn account te komen. Ik geef de code aan niemand', [
      ['Niets. Ik antwoord met ‘STOP’', 'Antwoorden helpt niet. Misschien kent iemand uw wachtwoord al.'],
      ['Ik lees de code voor aan wie erover belt', 'Zo laat u de oplichter zelf binnen. Hij wacht net op die code.'],
    ], 'Zonder die code raakt hij normaal niet binnen: uw tweede slot werkt. Verander wel uw wachtwoord. Open daarvoor zelf de app of de website.'),
  choose('qr-koper', 4, 'tweedehands', { from: 'Koper op Vinted, via WhatsApp', message: 'Scan deze QR-code met uw betaalapp, dan krijgt u meteen uw geld.' }, 'Wat doet u?',
    'Ik scan niet: met zo’n code betaal ik zelf', [
      ['Ik scan de code en bevestig met mijn pincode', 'Met uw pincode bevestigt u dat er geld van uw rekening gaat.'],
      ['Ik scan de code, en kijk daarna mijn rekening na', 'Dan is het te laat: het geld is al weg.'],
    ], 'Vraagt uw app om een bedrag te bevestigen? Dan betaalt u. Om geld te krijgen, hoeft u nooit iets te bevestigen.'),
  choose('videogesprek', 4, 'familie', { story: 'U krijgt een videogesprek van een onbekend nummer. U ziet en hoort uw zoon. Hij zegt dat hij dringend € 1.500 nodig heeft.' }, 'Wat doet u?',
    'Ik hang op en bel hem op zijn eigen nummer', [
      ['Ik betaal, want ik zie hem met mijn eigen ogen', 'Een computer kan een gezicht en een stem namaken.'],
      ['Ik vraag wanneer hij jarig is', 'Dat staat vaak op Facebook. Vraag liever naar uw familiecodewoord.'],
    ], 'Een onbekend nummer, haast en geld blijven alarmsignalen, ook met beeld erbij.'),
  choose('winst-opnemen', 4, 'beleggen', { story: 'U belegde € 250 via een website. Volgens de website is dat nu € 1.900. Om het geld te krijgen, moet u eerst € 400 ‘belasting’ betalen.' }, 'Wat doet u?',
    'Ik betaal niets meer, en bel mijn bank', [
      ['Ik betaal de € 400, want ik krijg € 1.900 terug', 'Die winst bestaat niet. Het is alleen een getal op een scherm.'],
      ['Ik laat het geld staan, dan groeit het nog', 'Er groeit niets. Hoe langer u wacht, hoe kleiner de kans dat uw bank nog iets kan doen.'],
    ], 'Echte belastingen betaalt u nooit vooraf aan een beleggingswebsite. Bel ook de politie: u bent waarschijnlijk opgelicht.'),
  scam('ring-douane', 4, 'liefde', 'WhatsApp, van iemand die u online leerde kennen', 'Ik stuurde je een ring! De douane vraagt nog € 780. Kun je dat vandaag betalen? Je krijgt het van mij terug.',
    'Er is geen ring en geen douane. Een cadeau waarvoor u eerst zelf moet betalen, is een bekende truc.'),
  real('groot-nieuws', 4, 'familie', 'WhatsApp, het gewone nummer van uw kleindochter', 'Bel je mij even als je tijd hebt? Ik heb groot nieuws!',
    'Een bekend nummer, en ze vraagt alleen een telefoontje. Als u belt, hoort u meteen of zij het echt is.'),
  choose('foto-dreigen', 4, 'chantage', { story: 'U stuurde een naaktfoto naar iemand die u online leerde kennen. Nu dreigt die persoon: ‘Betaal € 500, of ik stuur ze naar uw familie.’' }, 'Wat doet u?',
    'Ik betaal niet, bewaar de berichten en ga naar de politie', [
      ['Ik betaal één keer, dan is het voorbij', 'Wie betaalt, krijgt bijna altijd een nieuwe vraag.'],
      ['Ik wis alles, want ik schaam me', 'Dan bent u uw bewijs kwijt. U hebt niets misdaan.'],
    ], 'Dreigen met een foto is strafbaar. U bent het slachtoffer. Praat erover met iemand die u vertrouwt.'),
  choose('vriend-bijlage', 4, 'bijlage', { from: 'Mail van een oude vriend', message: 'Kijk eens wie er op deze foto staat!', story: 'Er zit een bijlage bij. Meer staat er niet in de mail.' }, 'Wat doet u?',
    'Ik bel hem, en vraag of hij dat stuurde', [
      ['Ik open de bijlage, want ik ken hem', 'Misschien is zijn e-mail overgenomen. Dan komt de mail van een oplichter.'],
      ['Ik antwoord op de mail, om het te vragen', 'Is zijn e-mail overgenomen? Dan antwoordt de oplichter.'],
    ], 'Ook een bericht van een echt adres kan vals zijn. Een kort telefoontje geeft zekerheid.'),
  choose('kleine-winst', 4, 'beleggen', { story: 'U belegde € 250 via een WhatsApp-groep. Er kwam al € 40 winst op uw rekening.' }, 'Is de groep dan eerlijk?',
    'Nee, een kleine uitbetaling is vaak een lokmiddel', [
      ['Ja, een oplichter betaalt nooit iets uit', 'Toch wel. Zo durft u daarna veel meer te storten.'],
      ['Ja, want de anderen maken ook winst', 'Die anderen kunnen bij de oplichters horen.'],
    ], 'Met een klein bedrag winnen ze uw vertrouwen. Vraag raad aan uw eigen bank voor u nog iets stort.'),
];

export const PRACTICE_BY_ID: Record<string, PracticeQuestion> = Object.fromEntries(PRACTICE.map((q) => [q.id, q]));
