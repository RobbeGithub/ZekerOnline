import type { Mission } from '../types';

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
    'Als er iets misgaat, telt elke minuut. Dan wilt u niet zoeken naar het juiste nummer, en zeker niet naar een nummer in een verdacht bericht.',
    'Met een noodkaart hebt u de echte nummers bij de hand: van Fraudstop, van uw eigen bank en van iemand die u vertrouwt. In uw gsm, en op papier.',
  ],
  changes: [
    'De echte nummers staan in uw contacten. Belt er ooit iemand ‘namens de bank’, dan belt u zelf terug naar het nummer dat u nu bewaart.',
    'U hebt een kaart op papier, die ook werkt als uw gsm kwijt of stuk is.',
  ],
  needs: ['Uw gsm', 'Het telefoonnummer van iemand die u vertrouwt'],
  steps: [
    {
      title: 'Deze nummers staan al op uw kaart',
      blocks: [
        { type: 'p', text: 'Deze nummers zijn voor iedereen in België hetzelfde. U hoeft ze niet in te vullen.' },
        { type: 'numbers' },
        { type: 'tip', text: 'U hoeft nu niemand te bellen. Tik gewoon op ‘Gelukt, volgende’.' },
      ],
    },
    {
      title: 'Kies uw bank',
      blocks: [
        { type: 'p', text: 'Kies uw bank in de lijst. De Huisbewaarder vult dan het echte fraudenummer van uw bank in.' },
        { type: 'p', text: 'Staat uw bank er niet bij? Kies ‘Een andere bank’ en vul het telefoonnummer van uw bank in.' },
        { type: 'card-form' },
        { type: 'tip', text: 'Wat u hier invult, blijft op uw gsm. De Huisbewaarder stuurt het nergens naartoe. U kunt het later altijd aanpassen.' },
      ],
    },
    {
      title: 'Zet de nummers in uw contacten',
      blocks: [
        { type: 'p', text: 'Met één tik zet u deze nummers in de contacten van uw gsm:' },
        { type: 'contacts' },
        { type: 'p', text: 'Lukt dat niet? Zet ze dan met de hand in uw contacten. Geef ze een duidelijke naam, zoals: KBC fraudelijn (echt).' },
      ],
      ios: [{ type: 'path', items: ['Open de app Telefoon', 'Contacten (onderaan)', '+ (rechtsboven)', 'Vul naam en nummer in', 'Gereed'] }],
      android: [{ type: 'path', items: ['Open de app Contacten', '+ (onderaan of rechtsboven)', 'Vul naam en nummer in', 'Bewaar'] }],
    },
    {
      title: 'De gouden regel: ophangen en zelf bellen',
      blocks: [
        { type: 'p', text: 'Oplichters bellen vaak ‘namens de bank’, ‘Card Stop’ of ‘de politie’. Ze kunnen zelfs een echt nummer, of de naam uit uw contacten, op uw scherm laten verschijnen.' },
        { type: 'p', text: 'Daarom: gaat een gesprek over geld, codes of een verdachte betaling? Hang op. Wacht een minuut. Bel dan zelf het nummer dat u net bewaard hebt.' },
        {
          type: 'example',
          from: 'Oproep: KBC fraudelijn (echt)',
          message: '“Goedemiddag, de fraudedienst hier. Er is een verdachte betaling op uw rekening. Om uw geld te beschermen, moet u het nu naar een veilige rekening overzetten.”',
          answer: 'scam',
          explain: 'Ook al staat er de naam van uw bank op uw scherm: een bank vraagt nooit om geld over te zetten. Hang op en bel zelf.',
        },
        { type: 'tip', text: 'Een echte bankmedewerker vindt het altijd goed dat u ophangt en zelf terugbelt.' },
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
    'Belt er iemand over uw bank? Hang op en bel zelf uw bank, op het nummer dat nu in uw contacten staat.',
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
      blocks: [
        { type: 'p', text: 'Oplichters zetten u onder druk, zodat u niet rustig nadenkt. Ze zeggen bijvoorbeeld:' },
        { type: 'list', items: ['“Het moet vandaag nog, anders is uw geld weg.”', '“Uw rekening wordt binnen het uur geblokkeerd.”', '“Mama, ik zit in de problemen, ik heb nu geld nodig.”', '“Zeg dit tegen niemand, ook niet tegen uw bank.”'] },
        { type: 'p', text: 'Een echte bank, de politie of uw familie geeft u altijd de tijd om op te hangen en zelf terug te bellen.' },
      ],
    },
    {
      title: 'Regel 2: geef nooit een code door',
      blocks: [
        { type: 'p', text: 'Met een code bevestigt u iets: een betaling, een aanmelding, een nieuw toestel. Wie uw code krijgt, kan dat in uw naam doen.' },
        { type: 'p', text: 'Dit zijn codes die u nooit aan iemand anders geeft, ook niet aan de telefoon en ook niet in een bericht:' },
        { type: 'list', items: ['de code die uw kaartlezer toont', 'uw itsme-code, of een bevestiging in itsme', 'de pincode van uw bankkaart', 'een code die u per sms krijgt, bijvoorbeeld van WhatsApp, uw bank of uw e-mail'] },
        { type: 'warn', text: 'Ook niet als de beller zegt dat hij van de bank, de politie, Card Stop of Microsoft is. Zij vragen nooit een code.' },
        { type: 'tip', text: 'Een code intypen mag alleen als u er zelf mee begon, bijvoorbeeld om u aan te melden. Begon het met een telefoontje, een bericht of een link? Typ dan niets in, ook niet in uw eigen WhatsApp of bankapp.' },
      ],
    },
    {
      title: 'Regel 3: zet nooit geld ‘veilig’',
      blocks: [
        { type: 'p', text: 'Een bekende truc: iemand ‘van de bank’ of ‘van de politie’ zegt dat uw geld in gevaar is. U moet het snel overzetten naar een ‘veilige rekening’.' },
        { type: 'p', text: 'Die rekening is van de oplichter. Uw geld is weg.' },
        { type: 'warn', text: 'Een bank laat u nooit geld overzetten om het te beschermen. Ook niet ‘tijdelijk’.' },
      ],
    },
    {
      title: 'Regel 4: installeer nooit een app voor een beller',
      blocks: [
        { type: 'p', text: 'Een ‘helpdesk’ vraagt u soms een app te installeren, zoals AnyDesk, TeamViewer of QuickSupport. Daarmee ziet de oplichter uw scherm en kan hij uw gsm of computer bedienen, ook uw bankapp.' },
        { type: 'warn', text: 'Geen bank, geen politie en geen Microsoft vraagt u om zo’n app te installeren. Hang op.' },
        { type: 'p', text: 'Bevestig ook nooit iets in itsme of in uw bankapp dat u niet zelf, op dat moment, gestart hebt.' },
      ],
    },
    {
      title: 'Regel 5: stop, hang op, bel zelf terug',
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
            'een familielid: het nummer dat al in uw contacten staat, niet het ‘nieuwe nummer’;',
            'een bedrijf of de overheid: het nummer op hun echte website, die u zelf opent;',
            'de politie: 101.',
          ],
        },
        { type: 'warn', text: 'Bel nooit terug naar het nummer waarmee u gebeld werd, en nooit naar een nummer uit het bericht zelf.' },
      ],
    },
    {
      title: 'Oefen: is dit oplichting?',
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
      ],
    },
    {
      title: 'Spreek een familiecodewoord af',
      blocks: [
        { type: 'p', text: 'Oplichters kunnen tegenwoordig een stem namaken. Spreek daarom met uw familie een geheim woord af. Belt of schrijft iemand ‘van de familie’ om geld? Vraag dan naar het codewoord.' },
        { type: 'tip', text: 'Spreek het woord af in persoon of aan de telefoon, nooit via een bericht. Kies iets wat niemand online kan vinden, bijvoorbeeld de naam van een oude knuffel.' },
        { type: 'ok', text: 'u met minstens één familielid een codewoord hebt afgesproken. Wilt u dat later doen? Tik toch op ‘Gelukt’ en spreek het deze week af.' },
      ],
    },
  ],
  doneTitle: 'U kent de regels',
  doneText: [
    'Haast, een vraag om een code, om geld of om een app: dan stopt u en belt u zelf terug.',
    'Weet u niet zeker of een bericht of telefoontje echt is? Tik onderaan op ‘Is dit oplichting?’.',
  ],
  checkedOn: null,
};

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
    'Af en toe start uw gsm daarvoor opnieuw op. Dat is normaal. Daarna vraagt hij soms uw code.',
  ],
  needs: ['Uw gsm', 'Een lader en wifi', 'Ongeveer 15 minuten. Een update zelf kan langer duren.'],
  steps: [
    {
      title: 'Kijk of er een update klaarstaat',
      blocks: [
        { type: 'p', text: 'Open de app Instellingen (het tandwiel) en ga naar de updates.' },
      ],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'Software-update'] },
        { type: 'p', text: 'Staat er ‘Werk nu bij’ of ‘Download en installeer’? Tik erop. Uw gsm vraagt dan uw code. Dat is in orde: het is uw eigen gsm die vraagt.' },
        { type: 'ok', text: 'er staat ‘iOS is bijgewerkt’ of ‘Uw software is bijgewerkt’.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Software-update (Samsung) of Systeem › Software-updates (andere merken)', 'Downloaden en installeren, of Controleren op updates'] },
        { type: 'p', text: 'Is er een update? Tik op ‘Nu installeren’ of ‘Installeren’. Uw gsm haalt de update binnen en start daarna opnieuw op. Leg hem zolang aan de lader.' },
        { type: 'p', text: 'Vindt u de pagina niet? Tik bovenaan in Instellingen op het vergrootglas en typ: update. Soms heet ze ‘Systeemupdates’. Op een OnePlus staat ze onder ‘Systeem en updates’ › ‘Software bijwerken’.' },
        { type: 'ok', text: 'er staat dat uw software up-to-date is.' },
      ],
    },
    {
      title: 'Zet automatische updates aan',
      blocks: [{ type: 'p', text: 'Uw gsm kan zelf naar updates zoeken en ze binnenhalen. U hoeft er dan niet meer aan te denken. Kijk of dat bij u aanstaat.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'Software-update', 'Automatische updates'] },
        { type: 'p', text: 'Zet de schakelaar ‘Installeer automatisch’ aan. Aan is groen. Staat hij al aan? Dan hoeft u niets te veranderen.' },
        { type: 'p', text: 'Ziet u nog andere schakelaars, of staan er andere woorden? Dat is zo op een oudere iPhone. Zet dan alle schakelaars op dit scherm aan.' },
        { type: 'ok', text: 'elke schakelaar op dit scherm groen is.' },
        { type: 'p', text: 'Wat gebeurt er voortaan? Is er een update, dan krijgt u eerst een melding. Uw iPhone installeert de update daarna ’s nachts, als hij aan de lader ligt en wifi heeft.' },
        { type: 'tip', text: 'Tijdens een update kan het scherm een paar minuten zwart zijn. Dat is normaal: laat uw iPhone gewoon liggen. Daarna vraagt hij de code van uw iPhone, en soms ook de pincode van uw simkaart.' },
      ],
      android: [
        { type: 'p', text: 'De schakelaar zit bij elk merk ergens anders. Zoek uw merk hieronder.' },
        { type: 'p', text: 'Samsung:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Software-update', 'Automatisch downloaden via wifi: aan'] },
        { type: 'p', text: 'OnePlus:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Systeem en updates', 'Software bijwerken', 'Tik rechtsboven op de drie puntjes ⋮', 'Automatisch bijwerken', 'Automatisch bijwerken ’s nachts: aan'] },
        { type: 'p', text: 'Kijk ook of er bij ‘Automatisch downloaden’ het woord ‘Wi-Fi’ staat. Uw gsm werkt zich dan bij tussen 2 en 5 uur ’s nachts, als u hem niet gebruikt.' },
        { type: 'p', text: 'Ziet u ook ‘Bètaprogramma’? Kies dat niet: dat zijn testversies, en daar zitten nog fouten in.' },
        { type: 'p', text: 'Een ander merk? Dan zit de schakelaar vaak een beetje verstopt. Zo vindt u hem:' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Open opnieuw de pagina met de updates, zoals in de vorige stap. Meestal is dat Instellingen › Systeem › Software-updates.',
            'Kijk rechtsboven op die pagina. Staat daar een tandwiel, of staan er drie puntjes? Tik erop.',
            'Gaat er een klein menu open? Tik op ‘Instellingen’, of op de regel met het woord ‘automatisch’.',
            'Zoek een schakelaar met het woord ‘automatisch’ en zet hem aan. Ziet u er twee, één om updates te downloaden en één om ze te installeren? Zet ze allebei aan.',
          ],
        },
        { type: 'p', text: 'Een schakelaar staat aan als het bolletje rechts staat.' },
        { type: 'p', text: 'Vindt u nergens het woord ‘automatisch’? Dan hoeft u niets aan te zetten. Volgens Google komen de meeste updates op een Android-gsm vanzelf.' },
        { type: 'ok', text: 'de schakelaar aanstaat. Heeft uw gsm geen schakelaar? Dan is deze stap ook klaar.' },
        { type: 'p', text: 'Wat gebeurt er voortaan? Soms installeert uw gsm een update vanzelf, ’s nachts. Soms krijgt u eerst een melding, met de vraag om de update te installeren of om opnieuw op te starten. Doe dat op een moment dat u uw gsm even niet nodig hebt, bijvoorbeeld voor u gaat slapen.' },
        { type: 'tip', text: 'Leg uw gsm tijdens een update aan de lader. Het scherm kan een paar minuten zwart zijn. Dat is normaal: laat hem gewoon liggen. Daarna vraagt hij de code van uw gsm, en soms ook de pincode van uw simkaart.' },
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
        { type: 'p', text: 'Zelf nakijken: zoek de datum van de laatste beveiligingsupdate. Schuif op elk scherm naar beneden als u een regel niet meteen ziet.' },
        { type: 'path', drawn: { look: true }, items: ['Instellingen', 'Telefoon info (Samsung) of Over de telefoon (soms: ‘Over apparaat’)', 'Software-informatie (Samsung) of Android-versie', 'Android-beveiligingsupdate of Beveiligingspatch'] },
        { type: 'p', text: 'Op een OnePlus:' },
        { type: 'path', drawn: { look: true }, items: ['Instellingen', 'Over apparaat', 'Schuif naar ‘Versie’', 'Android-beveiligingsupdate'] },
        { type: 'p', text: 'Onder die woorden staat een datum, bijvoorbeeld 1 november 2026. Is die minder dan zes maanden oud? Dan is alles in orde.' },
        { type: 'p', text: 'Is de datum ouder? Zoek dan eerst nog eens naar updates, zoals in de eerste stap. Blijft de datum daarna meer dan zes maanden oud? Dan krijgt uw gsm geen beveiligingsupdates meer. In de volgende stap leest u wat u dan het best doet.' },
        { type: 'ok', text: 'u de datum gevonden hebt.' },
      ],
    },
    {
      title: 'Wat als uw gsm geen updates meer krijgt?',
      blocks: [
        { type: 'p', text: 'Dan is uw gsm niet meteen onveilig, maar het risico groeit elke maand. Tot u een nieuwe hebt:' },
        { type: 'list', items: ['Installeer geen nieuwe apps meer.', 'Laat de apps die u hebt wel bijwerken.', 'Doe uw bankzaken liever op een ander toestel.'] },
        { type: 'tip', text: 'Koopt u een nieuwe gsm? In de EU moeten nieuwe modellen sinds juni 2025 minstens vijf jaar updates krijgen, gerekend vanaf het moment dat het model niet meer verkocht wordt. Vraag in de winkel hoe lang uw keuze updates krijgt.' },
        { type: 'p', text: 'Weet u niet of uw gsm nog updates krijgt? Vraag het gratis in een digibank (bel 1700) of in de winkel waar u hem kocht.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm houdt zichzelf voortaan bij',
  doneText: [
    'Krijgt u in Instellingen een melding over een update? Die mag u gerust installeren.',
    'Echte updates komen nooit via een sms, een e-mail of een pop-up op een website. Zo’n bericht is altijd vals.',
  ],
  checkedOn: null,
};

export const schermslot: Mission = {
  id: 'schermslot',
  room: 'ramen',
  title: 'Zet een slot op uw gsm',
  minutes: 10,
  why: [
    'Op uw gsm staan uw berichten, foto’s, bankapp en e-mail. Zonder slot kan iedereen die uw gsm vindt of steelt daar zomaar bij.',
    'Een code, uw vingerafdruk of uw gezicht houdt hen buiten.',
  ],
  changes: [
    'U opent uw gsm voortaan met een code, of met uw vingerafdruk of gezicht. De code blijft altijd de reservesleutel.',
    'Uw gsm gaat vanzelf op slot als u hem even laat liggen.',
    'De tekst van een bericht verschijnt pas als u uw gsm opent.',
  ],
  needs: ['Uw gsm', 'Een code van 6 cijfers die u kunt onthouden'],
  steps: [
    {
      title: 'Kies een goede code',
      blocks: [
        { type: 'p', text: 'Kies 6 cijfers die niemand kan raden, maar die u wel onthoudt.' },
        { type: 'warn', text: 'Niet: 123456, 000000, 111111, uw geboortejaar, uw huisnummer of uw bankkaartcode.' },
        { type: 'tip', text: 'Schrijf de code niet op een briefje bij uw gsm. Wilt u ze bewaren, schrijf ze dan in uw wachtwoordboekje thuis.' },
      ],
    },
    {
      title: 'Zet het slot aan',
      blocks: [{ type: 'p', text: 'Hebt u al een slot met een code van minstens 6 cijfers? Dan is deze stap klaar.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Face ID en toegangscode (of Touch ID en toegangscode)', 'Zet code aan'] },
        { type: 'p', text: 'Typ uw code twee keer. Uw iPhone vraagt soms eerst uw oude code: dat is in orde.' },
        { type: 'ok', text: 'uw iPhone ‘Zet code uit’ toont. Dat betekent dat ze aanstaat.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Vergrendelscherm en AOD (Samsung) of Beveiliging en privacy › Apparaatontgrendeling', 'Schermvergrendeling en biometrie (Samsung) of Schermvergrendeling', 'Pincode'] },
        { type: 'p', text: 'Op een oudere Samsung staat er ‘Vergrendelscherm’, en daarna ‘Type schermvergrendeling’.' },
        { type: 'p', text: 'Typ uw code twee keer en tik op ‘Bevestigen’ of ‘OK’.' },
        { type: 'ok', text: 'er onder ‘Schermvergrendeling’ staat dat u een pincode gebruikt. Op een OnePlus staat er ‘Numeriek’.' },
        { type: 'p', text: 'Vindt u het niet? Zoek in Instellingen naar ‘schermvergrendeling’.' },
      ],
    },
    {
      title: 'Ontgrendelen met uw vingerafdruk of gezicht',
      blocks: [
        { type: 'p', text: 'Niet verplicht, wel handig: dan hoeft u niet telkens uw code te typen, en ziet niemand ze over uw schouder.' },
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
        { type: 'p', text: 'Samsung:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Beveiliging en privacy', 'Biometrische gegevens', 'Vingerafdrukken of Gezichtsherkenning'] },
        { type: 'p', text: 'Andere merken:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Beveiliging en privacy', 'Apparaatontgrendeling', 'Ontgrendelen via gezichtsherkenning en met vingerafdruk (soms: ‘Ontgrendelen via gezicht en vingerafdruk’)'] },
        { type: 'p', text: 'Uw gsm vraagt eerst uw code. Leg daarna uw vinger een paar keer op de sensor, zoals uw gsm toont.' },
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
        { type: 'path', drawn: true, items: ['Instellingen', 'Display of Scherm', 'Time-out scherm (Samsung) of Time-out voor scherm'] },
        { type: 'p', text: 'Op een OnePlus:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Weergave en helderheid', 'Automatisch scherm uitschakelen'] },
        { type: 'p', text: 'Kies 1 of 2 minuten. Is het korter, dan wordt het scherm donker terwijl u nog leest. Is het langer, dan blijft uw gsm te lang open.' },
        { type: 'p', text: 'Probeer het meteen. Leg uw gsm neer en wacht tot het scherm donker wordt. Tel dan nog tot tien, en druk kort op de knop aan de zijkant.' },
        { type: 'ok', text: 'uw gsm dan uw code, vinger of gezicht vraagt.' },
        { type: 'p', text: 'Vraagt uw gsm niets? Dan wacht hij te lang voordat hij op slot gaat. Zet dat op ‘Onmiddellijk’ of ‘5 seconden’:' },
        {
          type: 'list',
          items: [
            'Samsung: Instellingen › Vergrendelscherm en AOD › Instellingen veilige vergrendeling › Automatisch vergrendelen wanneer scherm uitgaat.',
            'Andere merken: Instellingen › Beveiliging en privacy › Apparaatontgrendeling › het tandwiel naast ‘Schermvergrendeling’ › Vergrendelen na time-out voor scherm.',
          ],
        },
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
        { type: 'p', text: 'Kies de regel die gevoelige inhoud verbergt als uw gsm op slot is. De woorden verschillen per merk. Op een Samsung zoekt u ‘Inhoud verbergen’.' },
        { type: 'p', text: 'Vindt u het niet? Typ ‘vergrendelscherm’ in het zoekvak van Instellingen. Lukt het ook dan niet, ga dan verder: uw gsm zit al op slot.' },
      ],
    },
    {
      title: 'Een handige gewoonte',
      blocks: [
        { type: 'p', text: 'Legt u uw gsm neer? Druk één keer kort op de knop aan de zijkant. Uw gsm gaat dan meteen op slot.' },
        { type: 'ok', text: 'uw gsm na een druk op de zijknop uw code, vinger of gezicht vraagt.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm zit op slot',
  doneText: [
    'U opent uw gsm voortaan met uw code, vinger of gezicht.',
    'Na het opnieuw opstarten vraagt uw gsm altijd uw code. Dat is normaal.',
    'Vraagt iemand ooit naar de code van uw gsm, ‘om te helpen’? Geef ze niet. Help liever zelf, met hen erbij.',
  ],
  checkedOn: null,
};
