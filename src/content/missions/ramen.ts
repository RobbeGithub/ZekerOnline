import type { Block, Mission } from '../types';
import { schermslot, updates } from './basis';

/** Ramen: phones, tablets, computers, the browser, home wifi and smart devices. */

export const toestelKwijt: Mission = {
  id: 'toestel-kwijt',
  room: 'ramen',
  title: 'Bescherm uw gsm tegen verlies en diefstal',
  minutes: 15,
  why: [
    'Gsm kwijt? Met de zoekfunctie van uw gsm ziet u waar hij is, laat u hem rinkelen of zet u hem op slot. In het ergste geval wist u hem op afstand.',
    'Gsm gestolen? Dan wil u dat een dief er niets mee kan, ook niet als hij uw code heeft afgekeken. Daarvoor heeft uw gsm een diefstalbeveiliging.',
    'Beide werken alleen als ze vooraf aanstaan.',
  ],
  changes: [
    'Uw gsm geeft zijn plaats door aan uw eigen account. Niet aan andere mensen.',
    'Om belangrijke instellingen te veranderen, hebt u voortaan uw vinger of gezicht nodig. Bent u niet thuis, dan moet u soms een uur wachten. Zo kan een dief ze niet veranderen.',
  ],
  needs: ['Uw gsm', 'Het wachtwoord van uw Apple- of Google-account (opdracht ‘Controleer uw Apple- of Google-account’)', 'Uw wachtwoordboekje'],
  steps: [
    {
      title: 'Zet de zoekfunctie aan',
      blocks: [{ type: 'p', text: 'Uw gsm vraagt misschien de code van uw gsm. Dat is normaal: u verandert een instelling op uw eigen gsm.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik bovenaan op uw naam', 'Zoek mijn', 'Zoek mijn iPhone'] },
        { type: 'p', text: 'Zet alle drie de schakelaars aan: ‘Zoek mijn iPhone’, ‘Zoek mijn-netwerk’ en ‘Stuur laatste locatie’.' },
        { type: 'ok', text: 'er bij ‘Zoek mijn iPhone’ ‘Aan’ staat.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: Vind-plek', 'Tik op ‘Vind-plek’'] },
        { type: 'p', text: 'Zet ‘Vind-plek gebruiken’ aan. Vroeger heette dit ‘Vind mijn apparaat’. Het staat niet op elke gsm op dezelfde plaats, daarom zoekt u het op.' },
        { type: 'tip', text: 'Vindt u niets met ‘Vind-plek’? Zoek dan op ‘Vind mijn apparaat’.' },
        { type: 'ok', text: 'de schakelaar bij Vind-plek aanstaat.' },
      ],
    },
    {
      title: 'Zet de diefstalbeveiliging aan',
      blocks: [],
      ios: [
        { type: 'p', text: 'Op een iPhone heet dit ‘Bescherming voor gestolen apparaat’. Sinds iOS 26.4 staat het meestal vanzelf aan. Kijk het even na.' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Face ID en toegangscode (of Touch ID en toegangscode)', 'Typ de code van uw gsm', 'Schuif naar ‘Bescherming voor gestolen apparaat’'] },
        { type: 'p', text: 'Staat het uit? Zet het aan.' },
        { type: 'p', text: 'Wat verandert er? Buiten uw vertrouwde plaatsen, zoals thuis, vraagt uw iPhone uw gezicht of vinger voor gevoelige dingen, zoals uw wachtwoorden bekijken. Voor de belangrijkste instellingen, zoals het wachtwoord van uw Apple-account veranderen, wacht hij dan ook een uur.' },
        { type: 'ok', text: 'er bij ‘Bescherming voor gestolen apparaat’ ‘Aan’ staat.' },
      ],
      android: [
        { type: 'p', text: 'Op een Android-gsm heet dit ‘Diefstalbeveiliging’. Het werkt vanaf Android 10.' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Google (soms: ‘Google services’)', 'Alle services', 'Diefstalbeveiliging'] },
        { type: 'p', text: 'Zet er twee aan:' },
        { type: 'list', items: ['‘Vergrendeling bij diefstaldetectie’: rukt iemand uw gsm uit uw hand en loopt hij weg, dan gaat het scherm meteen op slot.', '‘Offline apparaatvergrendeling’: haalt iemand uw gsm van het internet, dan gaat hij op slot.'] },
        { type: 'tip', text: 'Vindt u het niet? Typ ‘Diefstalbeveiliging’ in het zoekvak van Instellingen. Vaak staat het ook onder ‘Beveiliging en privacy’.' },
        { type: 'ok', text: 'beide schakelaars aanstaan.' },
      ],
    },
    {
      title: 'Schrijf het IMEI-nummer op',
      blocks: [
        { type: 'p', text: 'Elke gsm heeft een eigen nummer van 15 cijfers: het IMEI-nummer. De politie vraagt het als u aangifte doet van diefstal. Het is geen geheime code: u mag het gerust opschrijven.' },
        { type: 'path', items: ['Open de app Telefoon', 'Typ op het toetsenbord: *#06#'] },
        { type: 'p', text: 'Het nummer verschijnt meteen, u hoeft niet te bellen. Schrijf het in uw wachtwoordboekje, op de bladzijde ‘Gsm’.' },
        { type: 'ok', text: 'het IMEI-nummer in uw boekje staat.' },
      ],
    },
    {
      title: 'Probeer het eens',
      blocks: [
        { type: 'p', text: 'Open deze website op een computer, een tablet of de gsm van iemand anders. Meld u aan met uw eigen Apple- of Google-account, en laat uw gsm rinkelen.' },
        { type: 'p', text: 'Krijgt u een code op uw gsm om te bevestigen dat u het bent? Typ die zelf in: u hebt de website zelf geopend.' },
      ],
      ios: [{ type: 'link', label: 'Open icloud.com/find', href: 'https://www.icloud.com/find' }],
      android: [{ type: 'link', label: 'Open google.com/android/find', href: 'https://www.google.com/android/find' }],
    },
    {
      title: 'Wat doet u als hij echt kwijt is?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Het adres van de zoekwebsite staat op uw noodkaart. Doe dit, in deze volgorde:' },
        {
          type: 'list',
          items: [
            'Laat hem rinkelen, of kijk waar hij is.',
            'Zet hem op slot als ‘verloren’, met een bericht en een ander telefoonnummer.',
            'Gestolen? Bel uw provider, en laat de simkaart blokkeren. Het nummer staat op uw noodkaart. Blokkeer ook itsme, en zet MyGov.be uit als u dat gebruikt (opdracht ‘Uw digitale sleutel: itsme of MyGov.be’). Doe aangifte bij de politie, met het IMEI-nummer.',
            'Was hij niet vergrendeld, of kent de dief uw code? Bel dan ook uw bank, of Fraudstop: 078 170 170.',
            'Wis hem op afstand pas als u hem echt niet terugkrijgt. Daarna kunt u hem niet meer zoeken.',
          ],
        },
        { type: 'warn', text: 'Ga nooit zelf naar een dief toe. En krijgt u een sms of mail ‘Uw iPhone is gevonden, log hier in’? Dat is oplichting: zo proberen dieven uw wachtwoord te krijgen. Kijk alleen op de website die u zelf opent.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm is beschermd tegen verlies en diefstal',
  doneText: ['Hebt u ook een tablet? Doe deze opdracht daar ook.', 'Het adres van de zoekwebsite en de blokkeerpagina van itsme staan op uw noodkaart.'],
  checkedOn: null,
};

export const appsOpruimen: Mission = {
  id: 'apps-opruimen',
  room: 'ramen',
  title: 'Ruim apps op die u niet kent',
  minutes: 15,
  why: [
    'Elke app kan iets zien of doen op uw gsm. Oude apps krijgen soms geen updates meer.',
    'Oplichters laten mensen soms een app installeren waarmee ze op afstand meekijken en uw bankapp bedienen. Bijvoorbeeld AnyDesk, TeamViewer of QuickSupport.',
  ],
  changes: ['Apps die u niet kent of niet gebruikt, verdwijnen. U kunt ze later altijd opnieuw installeren uit de winkel.', 'Apps kunnen alleen nog uit de officiële winkel komen.'],
  needs: ['Uw gsm', 'Liefst iemand die u vertrouwt, als u twijfelt over een app'],
  steps: [
    {
      title: 'Bekijk uw apps',
      blocks: [{ type: 'p', text: 'U opent nu de lijst met alle apps op uw gsm. Daar staan ook apps in die u anders nooit ziet. U verwijdert nog niets: u kijkt alleen.' }],
      ios: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'iPhone-opslag'] },
        { type: 'p', text: 'Wacht even tot de lijst verschijnt. De apps die het meeste plaats innemen, staan bovenaan. Schuif naar beneden voor de rest.' },
        { type: 'p', text: 'Onder elke app staat wanneer u ze laatst gebruikte. Staat er ‘Nooit gebruikt’, of een datum van lang geleden? Dan hebt u die app waarschijnlijk niet nodig.' },
        { type: 'p', text: 'Ziet u een app die u niet kent of niet meer gebruikt? Schrijf de naam op een blad. In de volgende stappen kijkt u wat u ermee doet.' },
        { type: 'ok', text: 'u de hele lijst bekeken hebt.' },
      ],
      android: [
        { type: 'path', drawn: true, items: ['Instellingen', 'Apps', 'Alle apps (soms: ‘Alle apps bekijken’)'] },
        { type: 'p', text: 'Ziet u na ‘Apps’ meteen een lange lijst? Dan bent u er al.' },
        { type: 'p', text: 'Schuif rustig door de lijst. U ziet misschien ook namen die u niets zeggen. Vaak horen die apps bij uw gsm zelf. Dat merkt u straks: die kunt u niet verwijderen.' },
        { type: 'p', text: 'Ziet u een app die u niet kent of niet meer gebruikt? Schrijf de naam op een blad. In de volgende stappen kijkt u wat u ermee doet.' },
        { type: 'ok', text: 'u de hele lijst bekeken hebt.' },
      ],
    },
    {
      title: 'Eerst: hulp-op-afstand-apps',
      blocks: [
        { type: 'p', text: 'Kijk eerst of u een van deze ziet: AnyDesk, TeamViewer, QuickSupport, RustDesk, ‘Remote’, of een app met ‘Support’ of ‘Hulp’ in de naam.' },
        { type: 'warn', text: 'Weet u niet waarom die er staat? Verwijder ze. Liet iemand u die installeren aan de telefoon, bijvoorbeeld ‘de bank’ of ‘Microsoft’? Bel dan meteen uw bank, of Fraudstop: 078 170 170. Ook als u denkt dat er niets gebeurd is.' },
        { type: 'tip', text: 'Gebruikt een kind of kleinkind zo’n app om u te helpen, en weet u dat? Dan mag ze blijven.' },
      ],
    },
    {
      title: 'Verwijder wat u niet kent',
      blocks: [
        { type: 'p', text: 'Open opnieuw de lijst met apps, en neem uw blad erbij. Een app die u nooit gebruikt, of die u niet kent, mag weg.' },
        { type: 'warn', text: 'Laat deze apps altijd staan: uw bankapp, itsme, WhatsApp, en apps die uw codes of wachtwoorden bewaren, zoals Microsoft Authenticator. Verwijdert u die, dan kunt u gesprekken of codes kwijtraken.' },
        { type: 'p', text: 'Weet u niet zeker of u een app nodig hebt? Vraag het eerst aan iemand die u vertrouwt.' },
      ],
      ios: [
        { type: 'path', items: ['Tik in de lijst op de app', 'Verwijder app', 'Tik nog eens op ‘Verwijder app’ om te bevestigen'] },
        { type: 'p', text: 'Ziet u geen ‘Verwijder app’? Dan hoort de app bij uw iPhone. Laat ze staan.' },
        { type: 'tip', text: 'Betaalt u elke maand voor een app? Zeg dan ook het abonnement op. De app verwijderen is niet genoeg.' },
        { type: 'ok', text: 'er in de lijst geen apps meer staan die u niet kent.' },
      ],
      android: [
        { type: 'path', items: ['Tik in de lijst op de app', 'Verwijderen', 'OK'] },
        { type: 'p', text: 'Staat er geen ‘Verwijderen’, maar ‘Uitschakelen’? Dan hoort de app bij uw gsm. Laat die staan.' },
        { type: 'p', text: 'Kunt u een app die u niet kent, niet verwijderen? Dan kreeg ze misschien extra rechten. Vraag hulp aan iemand die u vertrouwt, of in een digibank (bel 1700).' },
        { type: 'tip', text: 'Betaalt u elke maand voor een app? Zeg dan ook het abonnement op. De app verwijderen is niet genoeg.' },
        { type: 'ok', text: 'er in de lijst geen apps meer staan die u niet kent, behalve de apps van uw gsm zelf.' },
      ],
    },
    {
      title: 'Apps alleen uit de winkel',
      blocks: [{ type: 'p', text: 'Een echte app komt uit de App Store of de Play Store. Een app via een link in een sms of mail is bijna altijd gevaarlijk.' }],
      ios: [
        { type: 'p', text: 'Een iPhone installeert alleen apps uit de App Store. Oplichters vragen daarom soms om een ‘profiel’ te installeren. Kijk of er een staat:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'VPN- en apparaatbeheer'] },
        { type: 'p', text: 'Hier hoort niets te staan, behalve misschien iets van uw werk of school. Staat er iets dat u niet kent? Tik erop en kies ‘Verwijder profiel’.' },
        { type: 'ok', text: 'er bij ‘VPN- en apparaatbeheer’ niets onbekends staat.' },
      ],
      android: [
        { type: 'p', text: 'Kijk eerst of Play Protect aanstaat. Dat controleert uw apps op gevaar:' },
        { type: 'path', drawn: true, items: ['Open de Play Store', 'Tik rechtsboven op uw foto of letter', 'Play Protect', 'Tik rechtsboven op het tandwiel', 'Apps scannen met Play Protect: aan'] },
        { type: 'p', text: 'Kijk daarna of er apps zijn die zelf andere apps mogen installeren. Zoek de instelling zo:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: onbekende apps', 'Tik op ‘Onbekende apps installeren’'] },
        { type: 'p', text: 'Vindt uw gsm niets? Dan heet het misschien anders. Zoek dan zo:' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: installatiebronnen', 'Tik op ‘Installatiebronnen’'] },
        { type: 'p', text: 'U ziet een lijst met apps. Bij elke app moet ‘Niet toegestaan’ staan, of moet de schakelaar uitstaan.' },
        { type: 'p', text: 'Sommige gsm’s kunnen apps van buiten de winkel ook zelf tegenhouden. Typ in het zoekvak: automatisch blokkeren. Ziet u precies die woorden? Zet het aan. Ziet u ook ‘Maximale restricties’? Laat dat uit, want daarmee werken sommige gewone dingen niet meer. Vindt u niets, dan heeft uw gsm het niet.' },
        { type: 'tip', text: 'Vindt u geen lijst met apps? Ga dan verder met de volgende stap. Vraagt uw gsm ooit of een app andere apps mag installeren? Kies dan nee.' },
        { type: 'ok', text: 'Play Protect aanstaat, en u geen app vond die andere apps mag installeren.' },
      ],
    },
    {
      title: 'Wat mag een app overnemen?',
      skips: [{ on: 'ios' }],
      blocks: [],
      ios: [{ type: 'p', text: 'Op een iPhone kan een gewone app uw scherm niet overnemen. U mag deze stap overslaan.' }],
      android: [
        { type: 'p', text: 'Op Android kan een app met ‘toegankelijkheid’ alles op uw scherm lezen en bedienen. Dat is nuttig voor mensen die slecht zien. Oplichters misbruiken het.' },
        { type: 'path', drawn: true, items: ['Instellingen', 'Toegankelijkheid (soms eerst: ‘Toegankelijkheid en gemak’)', 'Gedownloade apps (soms: ‘Geïnstalleerde apps’)'] },
        { type: 'tip', text: 'Vindt u het niet? Typ ‘toegankelijkheid’ in het zoekvak van Instellingen.' },
        { type: 'p', text: 'Staat hier een app aan die u niet kent, of die u niet zelf aanzette? Zet ze uit, en verwijder ze daarna. Een app die uw wachtwoorden bewaart, en die u zelf installeerde, mag aanstaan.' },
        { type: 'ok', text: 'hier alleen apps aanstaan die u kent, of niets.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm is opgeruimd',
  doneText: [
    'Installeer nieuwe apps alleen uit de App Store of de Play Store, nooit via een link in een sms of mail.',
    'Vraagt iemand aan de telefoon om een app te installeren? Hang op. Dat doet geen bank, geen politie en geen helpdesk.',
  ],
  checkedOn: null,
};

export const computer: Mission = {
  id: 'computer',
  room: 'ramen',
  title: 'Maak uw computer veilig',
  minutes: 20,
  why: [
    'Een computer zonder updates heeft gaten die iedereen kent. Oplichters zoeken die gaten op.',
    'Windows 10 krijgt sinds 14 oktober 2025 geen gewone updates meer. In Europa krijgt u gratis extra beveiligingsupdates tot 12 oktober 2027, als u zich inschrijft en aangemeld bent met een Microsoft-account.',
  ],
  changes: ['Uw computer werkt zichzelf bij, meestal ’s nachts of bij het afsluiten.', 'U ziet op één scherm of uw beveiliging in orde is.', 'Uw computer vraagt een pincode of wachtwoord bij het opstarten.'],
  needs: ['Uw computer, aangesloten op het stopcontact', 'Ongeveer 20 minuten, en soms een herstart', 'Het wachtwoord van uw Microsoft- of Apple-account, als u het kent'],
  notUsed: 'Ik heb geen computer',
  choose: {
    question: 'Welke computer hebt u?',
    options: [
      { id: 'windows', label: 'Windows', hint: 'Bijvoorbeeld HP, Dell, Lenovo, Acer, Asus' },
      { id: 'mac', label: 'Mac', hint: 'Een computer van Apple' },
    ],
  },
  steps: [
    {
      title: 'Welke versie hebt u?',
      blocks: [],
      byChoice: {
        windows: [
          { type: 'path', items: ['Klik op Start (het Windows-logo, linksonder of in het midden)', 'Instellingen (het tandwiel)', 'Systeem', 'Info (helemaal onderaan)'] },
          { type: 'p', text: 'Bij ‘Editie’ staat Windows 10 of Windows 11.' },
          { type: 'list', items: ['Windows 11: goed. Ga naar de volgende stap.', 'Windows 10: in de volgende stap schrijft u zich in voor de gratis extra updates.'] },
        ],
        mac: [
          { type: 'path', items: ['Klik op het Apple-logo linksboven', 'Over deze Mac'] },
          { type: 'p', text: 'U ziet de naam van uw macOS, en het jaar van uw Mac. Een Mac van meer dan 7 of 8 jaar oud krijgt vaak geen nieuwe versie meer. Dat ziet u in de volgende stap.' },
        ],
      },
    },
    {
      title: 'Zet de updates aan',
      blocks: [],
      byChoice: {
        windows: [
          { type: 'path', items: ['Start', 'Instellingen', 'Windows Update (Windows 10: ‘Bijwerken en beveiliging’)', 'Naar updates zoeken'] },
          { type: 'p', text: 'Installeer alles wat verschijnt. Vraagt uw computer om opnieuw op te starten? Doe het, als u de pincode of het wachtwoord kent waarmee u uw computer opent.' },
          { type: 'p', text: 'Windows 10? Zoek op hetzelfde scherm naar ‘Nu inschrijven’ bij ‘Uitgebreide beveiligingsupdates’ en volg de stappen. In België is dat gratis.' },
          { type: 'warn', text: 'Voor die gratis updates moet u met een Microsoft-account op uw computer aangemeld zijn, en u moet zich minstens eens om de 60 dagen aanmelden. Anders stoppen de updates. Gebruikt u uw computer zelden? Zet hem dan eens per maand aan.' },
          { type: 'tip', text: 'Kan uw computer naar Windows 11? Dan ziet u dat ook in Windows Update. Overstappen is gratis. Vraag hulp aan iemand die u vertrouwt, of in de winkel.' },
          { type: 'ok', text: 'er ‘Uw pc is bijgewerkt’ staat. Windows 10 zegt het soms anders, en toont ook dat u ingeschreven bent voor de extra beveiligingsupdates.' },
        ],
        mac: [
          { type: 'path', items: ['Apple-logo', 'Systeeminstellingen', 'Algemeen', 'Software-update'] },
          { type: 'p', text: 'Installeer wat er klaarstaat. Klik daarna op het rondje met de ‘i’ naast ‘Automatische updates’ en zet alles aan.' },
          { type: 'p', text: 'Staat er ‘Je Mac is up-to-date’, maar is uw macOS al jaren oud? Dan krijgt uw Mac waarschijnlijk geen nieuwe versie meer. Hij is dan nog bruikbaar, maar doe uw bankzaken liever op uw gsm.' },
          { type: 'ok', text: 'u ‘Je Mac is up-to-date’ ziet en de automatische updates aanstaan.' },
        ],
      },
    },
    {
      title: 'Is uw beveiliging in orde?',
      blocks: [{ type: 'p', text: 'Uw computer heeft zelf al een goede beveiliging. U hoeft niets bij te kopen.' }],
      byChoice: {
        windows: [
          { type: 'path', items: ['Start', 'Typ: Windows-beveiliging', 'Open ‘Windows-beveiliging’'] },
          { type: 'p', text: 'U ziet een rij blokken. Bij de meeste staat een groen vinkje. Staat er ergens een geel of rood teken? Klik dan op de knop in dat blok, bijvoorbeeld ‘Inschakelen’, of op het blok zelf. Klik niet op ‘Sluiten’: dan verdwijnt alleen de waarschuwing.' },
          { type: 'p', text: 'Sommige blokken hebben geen vinkje, zoals ‘Gezinsopties’ en ‘Beveiligingsgeschiedenis’. Dat is normaal.' },
          { type: 'tip', text: 'Hebt u ooit een ander antivirusprogramma gekocht, zoals Norton of McAfee? Dan staat dat hier. Dat mag. Is het abonnement verlopen? Verwijder het programma dan: Windows neemt het werk vanzelf over.' },
          { type: 'ok', text: 'er nergens een geel of rood teken staat.' },
        ],
        mac: [
          { type: 'path', items: ['Apple-logo', 'Systeeminstellingen', 'Netwerk', 'Firewall'] },
          { type: 'p', text: 'Zet de firewall aan. Uw Mac vraagt misschien uw wachtwoord: dat is het wachtwoord waarmee u zich op uw Mac aanmeldt.' },
          { type: 'ok', text: 'de firewall aanstaat.' },
        ],
      },
    },
    {
      title: 'Een slot op uw computer',
      blocks: [{ type: 'p', text: 'Uw computer moet een pincode of wachtwoord vragen als hij opstart, of als u even weg bent. En als hij gestolen wordt, moeten uw bestanden onleesbaar zijn. Dat heet ‘versleuteling’.' }],
      byChoice: {
        windows: [
          { type: 'path', items: ['Start', 'Instellingen', 'Accounts', 'Aanmeldingsopties'] },
          { type: 'p', text: 'Klik op ‘Pincode (Windows Hello)’ en stel een pincode in, als die er nog niet is. Windows vraagt eerst uw huidige wachtwoord. Schrijf de pincode in uw wachtwoordboekje, op een bladzijde ‘Computer’.' },
          { type: 'p', text: 'Kijk daarna lager op dezelfde pagina, bij ‘Wanneer moet een wachtwoord worden vereist als u bij de computer terugkomt?’. Kies ‘Elke keer’. Ziet u dat niet? Kies dan een andere keuze waarbij uw computer het wel vraagt.' },
          { type: 'tip', text: 'Gaat u even weg van uw computer? Druk tegelijk op de Windows-toets (met het Windows-logo) en de letter L. Dan gaat hij meteen op slot.' },
          // Before turning it on: without that password, the recovery key can't be reached.
          { type: 'p', text: 'Kent u het wachtwoord van uw Microsoft-account? Zet dan de versleuteling aan. Kent u het niet? Sla dat over: Windows bewaart de herstelsleutel in dat account.' },
          { type: 'path', items: ['Start', 'Instellingen', 'Privacy en beveiliging', 'Apparaatversleuteling'] },
          { type: 'p', text: 'Zet ze aan, als u dat ziet. Ziet u het niet? Dan ondersteunt uw computer het niet, of heet het ‘BitLocker’. Sla het dan over.' },
          { type: 'ok', text: 'uw computer een pincode of wachtwoord vraagt nadat u op de Windows-toets en L drukte.' },
        ],
        mac: [
          { type: 'path', items: ['Apple-logo', 'Systeeminstellingen', 'Privacy en beveiliging', 'Schuif naar FileVault'] },
          { type: 'p', text: 'Kent u het wachtwoord van uw Apple-account? Zet dan FileVault aan, als het nog uitstaat. Kent u het niet? Sla dat over. Vraagt uw Mac hoe u uw schijf wilt ontgrendelen? Kies dan ‘Mijn schijf mag worden ontgrendeld door mijn iCloud-account’. Toont uw Mac een herstelsleutel? Schrijf die op een blad, en steek dat in uw envelop met reservesleutels.' },
          { type: 'path', items: ['Systeeminstellingen', 'Toegangsscherm', 'Vraag om wachtwoord na activering sluimerstand of uitschakelen scherm: Onmiddellijk'] },
        ],
      },
    },
    {
      title: 'Staat er op uw scherm ‘Uw computer is besmet’?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Herken het. Een echte waarschuwing van uw computer verschijnt klein, in een hoekje, en toont nooit een telefoonnummer, sirenes of een stem. Een scherm dat alles bedekt en zegt ‘Bel Microsoft’ of ‘Bel Apple’ is een gewone website die u bang wil maken. Uw computer is niet besmet en niet geblokkeerd.' },
        { type: 'warn', text: 'Bel het nummer niet. Draai het geluid zacht als het lawaai u stoort.' },
        { type: 'p', text: 'Zo krijgt u het scherm weg. Doe de stappen in volgorde, en stop zodra het scherm weg is:' },
      ],
      byChoice: {
        windows: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Houd de toets Esc (linksboven op het toetsenbord) 3 seconden ingedrukt. Dan vult de pagina niet meer het hele scherm. Ziet u nu bovenaan de browser, met het kruisje rechtsboven? Klik op het kruisje. Klaar.',
              'Lukt dat niet? Druk tegelijk op Alt en F4. Dat sluit de browser.',
              'Lukt dat ook niet? Druk tegelijk op Ctrl, Shift en Esc. Taakbeheer opent. Klik op uw browser (Chrome of Edge), dan op ‘Taak beëindigen’.',
              'Werkt niets meer? Houd de aan-uitknop 10 seconden ingedrukt tot de computer uitgaat. Wacht even en zet hem weer aan.',
            ],
          },
        ],
        mac: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Houd de toets Esc (linksboven op het toetsenbord) 3 seconden ingedrukt. Druk daarna tegelijk op Cmd en Q. Dat sluit de browser.',
              'Lukt dat niet? Druk tegelijk op Cmd, Option en Esc. Kies uw browser (Safari of Chrome) en klik op ‘Forceer stop’.',
              'Werkt niets meer? Houd de aan-uitknop 10 seconden ingedrukt tot de Mac uitgaat. Wacht even en zet hem weer aan.',
            ],
          },
        ],
      },
    },
    {
      title: 'Na het scherm',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Opent u de browser opnieuw en vraagt hij of hij de vorige pagina’s moet herstellen? Klik niet op ‘Herstellen’, maar sluit die vraag met het kruisje. Anders komt de valse pagina terug.' },
        { type: 'warn', text: 'Hebt u toch gebeld en iemand toegang gegeven, of uw bankgegevens genoemd? Zet de computer uit en bel uw bank of Fraudstop: 078 170 170.' },
        { type: 'tip', text: 'Dit staat ook onder ‘Er ging iets mis’, onderaan in de app. Daar vindt u het snel terug als het ooit gebeurt.' },
      ],
    },
  ],
  doneTitle: 'Uw computer is bijgewerkt en beveiligd',
  doneText: [
    'Laat uw computer af en toe aanstaan, dan kan hij zijn updates doen.',
    'Vraagt uw computer om opnieuw op te starten voor een update? Doe het dezelfde dag.',
  ],
  checkedOn: null,
};

/** The same doubt in every browser: turning off is safer than removing. */
const EXTENSIE_TWIJFEL: Block = { type: 'tip', text: 'Weet u niet zeker of u een extensie nodig hebt? Zet dan alleen de schakelaar ernaast uit. Mist u na een week niets? Dan mag ze weg. De extensie van uw wachtwoordapp of van Safeonweb laat u staan.' };

export const browser: Mission = {
  id: 'browser',
  room: 'ramen',
  title: 'Ruim uw internetbrowser op',
  minutes: 15,
  why: [
    'Valse meldingen zoals ‘Uw computer is besmet!’ komen vaak van websites die ooit toestemming kregen om meldingen te sturen.',
    'Onbekende extensies (kleine toevoegingen aan uw browser) kunnen meekijken met wat u typt.',
    'En uw browser kan u zelf waarschuwen voor gevaarlijke websites, als u dat aanzet.',
  ],
  changes: ['Geen vreemde meldingen meer van websites.', 'Alleen extensies die u kent, blijven staan.', 'Uw browser waarschuwt beter voor valse websites.'],
  needs: ['De computer of gsm waarop u het meest op internet gaat'],
  choose: {
    question: 'Met welke browser gaat u het meest op internet?',
    options: [
      { id: 'chrome', label: 'Google Chrome', hint: 'Een rond logo in rood, geel en groen' },
      { id: 'edge', label: 'Microsoft Edge', hint: 'Een blauwgroene golf, vaak op Windows' },
      { id: 'safari', label: 'Safari', hint: 'Een kompas, op iPhone en Mac' },
      { id: 'andere', label: 'Een andere', hint: 'Bijvoorbeeld Firefox, Brave of Samsung Internet' },
    ],
  },
  steps: [
    {
      title: 'Werk uw browser bij',
      blocks: [],
      byChoice: {
        chrome: [
          { type: 'p', text: 'Op een computer:' },
          { type: 'path', items: ['Open Google Chrome', '⋮ rechtsboven (drie puntjes onder elkaar)', 'Help', 'Over Google Chrome'] },
          { type: 'p', text: 'Chrome zoekt nu zelf naar een update en installeert ze. Dat kan een paar minuten duren. Staat er ‘Opnieuw starten’? Klik erop. Chrome sluit dan even, en opent daarna uw pagina’s opnieuw.' },
          { type: 'ok', text: 'er staat dat Chrome up-to-date is.' },
          { type: 'p', text: 'Op een gsm werkt Chrome zich bij via de App Store of de Play Store, samen met uw andere apps. Dat stelde u in bij de opdracht ‘Houd uw gsm up-to-date’.' },
        ],
        edge: [
          { type: 'p', text: 'Op een computer:' },
          { type: 'path', items: ['Open Microsoft Edge', '··· rechtsboven (drie puntjes naast elkaar)', 'Help en feedback', 'Over Microsoft Edge'] },
          { type: 'p', text: 'Edge zoekt nu zelf naar een update en installeert ze. Dat kan een paar minuten duren. Vraagt Edge om opnieuw te starten? Klik erop. Edge sluit dan even, en gaat weer open.' },
          { type: 'ok', text: 'er ‘Microsoft Edge is bijgewerkt’ staat.' },
          { type: 'p', text: 'Op een gsm werkt Edge zich bij via de App Store of de Play Store, samen met uw andere apps. Dat stelde u in bij de opdracht ‘Houd uw gsm up-to-date’.' },
        ],
        safari: [
          { type: 'p', text: 'Safari hoort bij uw iPhone of Mac, en werkt zich samen daarmee bij. Kijk dus of uw toestel zelf bijgewerkt is.' },
          { type: 'p', text: 'Op een iPhone:' },
          { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'Software-update'] },
          { type: 'p', text: 'Op een Mac:' },
          { type: 'path', items: ['Apple-logo linksboven', 'Systeeminstellingen', 'Algemeen', 'Software-update'] },
          { type: 'p', text: 'Staat er een update klaar? Installeer ze. Uw toestel start daarna opnieuw op.' },
          { type: 'ok', text: 'er geen update meer klaarstaat.' },
        ],
        andere: [
          { type: 'p', text: 'Op een computer:' },
          {
            type: 'list',
            ordered: true,
            items: [
              'Open uw browser. Klik op de knop van het menu: drie streepjes ☰ of drie puntjes, meestal rechtsboven.',
              'Zoek een regel die met ‘Over’ begint, met de naam van uw browser erachter. Ziet u die niet? Klik dan eerst op ‘Help’.',
              'Uw browser zoekt nu zelf naar een update. Vraagt hij om opnieuw te starten? Klik erop.',
            ],
          },
          { type: 'ok', text: 'er staat dat uw browser bijgewerkt of up-to-date is.' },
          { type: 'p', text: 'Op een gsm werkt uw browser zich bij via de App Store of de Play Store, samen met uw andere apps. Dat stelde u in bij de opdracht ‘Houd uw gsm up-to-date’.' },
        ],
      },
    },
    {
      title: 'Stop de meldingen van websites',
      blocks: [
        { type: 'p', text: 'Sommige websites vragen of ze u meldingen mogen sturen. Zei u daar ooit ja op, dan kunnen er valse waarschuwingen op uw scherm verschijnen. U kijkt nu welke websites dat mogen, en stopt wat u niet kent.' },
        { type: 'p', text: 'Een website die u echt wilt volgen, zoals uw krant, mag blijven. Staat er geen enkele website in de lijst? Dan is het goed, en is deze stap klaar.' },
      ],
      byChoice: {
        chrome: [
          { type: 'p', text: 'Op een computer:' },
          { type: 'path', items: ['Open Google Chrome', '⋮ rechtsboven', 'Instellingen', 'Privacy en beveiliging', 'Site-instellingen', 'Meldingen'] },
          { type: 'p', text: 'Zoek de lijst ‘Toestemming om meldingen te sturen’. Staat daar ‘Geen sites toegevoegd’? Dan is het goed. Klik anders naast een website die u niet kent op de drie puntjes ⋮, en dan op ‘Blokkeren’.' },
          { type: 'p', text: 'Op een Android-gsm:' },
          { type: 'path', items: ['Open Chrome', '⋮ rechtsboven', 'Instellingen', 'Site-instellingen', 'Meldingen'] },
          { type: 'p', text: 'De websites onder ‘Toegestaan’ mogen u meldingen sturen. Tik op een website die u niet kent, en zet ‘Meldingen tonen’ uit.' },
          { type: 'ok', text: 'er bij de toegelaten websites geen enkele staat die u niet kent.' },
        ],
        edge: [
          { type: 'p', text: 'Op een computer:' },
          { type: 'path', items: ['Open Microsoft Edge', '··· rechtsboven', 'Instellingen', 'Privacy, zoeken en services', 'Sitemachtigingen'] },
          { type: 'p', text: 'Zoek daar ‘Meldingen’. Vindt u het niet? Typ ‘meldingen’ in het zoekvak van de instellingen.' },
          { type: 'p', text: 'Zoek de lijst ‘Toegestaan om meldingen te verzenden’. Staat daar ‘Geen sites toegevoegd’? Dan is het goed. Klik anders naast een website die u niet kent op de drie puntjes ···, en dan op ‘Blokkeren’.' },
          { type: 'p', text: 'Gebruikt u Edge op een gsm? Zoek dan in de instellingen van Edge naar ‘meldingen’.' },
          { type: 'ok', text: 'er bij de toegelaten websites geen enkele staat die u niet kent.' },
        ],
        safari: [
          { type: 'p', text: 'Op een iPhone:' },
          { type: 'path', drawn: true, items: ['Instellingen', 'Meldingen'] },
          { type: 'p', text: 'U ziet een lijst met apps. Een website staat daar alleen tussen als u ze zelf op uw beginscherm zette. Ziet u er een die u niet kent? Tik erop, en zet ‘Sta meldingen toe’ uit.' },
          { type: 'p', text: 'Op een Mac:' },
          { type: 'path', items: ['Open Safari', 'Safari (linksboven, naast het Apple-logo)', 'Instellingen', 'Websites', 'Meldingen'] },
          { type: 'p', text: 'U ziet de websites die ooit vroegen om meldingen te sturen. Kies ‘Weiger’ bij elke website die u niet kent.' },
          { type: 'ok', text: 'alleen websites die u kent, u nog meldingen mogen sturen.' },
        ],
        andere: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Open het menu van uw browser, en dan de instellingen.',
              'Typ in het zoekvak van de instellingen: meldingen. Is er geen zoekvak? Kijk dan onder ‘Privacy en beveiliging’ of ‘Site-instellingen’.',
              'Zoek de lijst met websites die u meldingen mogen sturen. Blokkeer of verwijder elke website die u niet kent.',
            ],
          },
          { type: 'ok', text: 'alleen websites die u kent, u nog meldingen mogen sturen.' },
        ],
      },
    },
    {
      title: 'Verwijder onbekende extensies',
      skips: [{}],
      blocks: [
        { type: 'p', text: 'Extensies zijn kleine extra programma’s in uw browser. Sommige kunnen meelezen met alles wat u op een website typt. Houd daarom alleen wat u kent en gebruikt.' },
        { type: 'p', text: 'U vindt ze vooral op een computer. Gebruikt u uw browser alleen op een Android-gsm? Sla deze stap dan over.' },
      ],
      byChoice: {
        chrome: [
          { type: 'path', items: ['Open Google Chrome', '⋮ rechtsboven', 'Extensies', 'Extensies beheren'] },
          { type: 'p', text: 'Elke extensie staat in een eigen vakje. Kent u er een niet, of hebt u ze niet zelf geïnstalleerd? Klik in dat vakje op ‘Verwijderen’, en dan nog eens op ‘Verwijderen’ om te bevestigen.' },
          { type: 'p', text: 'Ziet u ‘Offline Documenten’? Die extensie is van Google, en stond er misschien al vanzelf op. Ze is niet gevaarlijk.' },
          EXTENSIE_TWIJFEL,
          { type: 'ok', text: 'u elke extensie op die pagina kent, of als er geen staan.' },
        ],
        edge: [
          { type: 'path', items: ['Open Microsoft Edge', '··· rechtsboven', 'Extensies', 'Extensies beheren'] },
          { type: 'p', text: 'U ziet een lijst met uw extensies. Kent u er een niet, of hebt u ze niet zelf geïnstalleerd? Klik bij die extensie op ‘Verwijderen’, en bevestig.' },
          { type: 'p', text: 'Ziet u ‘Offline Documenten’? Die extensie is van Google, en stond er misschien al vanzelf op. Ze is niet gevaarlijk.' },
          EXTENSIE_TWIJFEL,
          { type: 'ok', text: 'u elke extensie op die pagina kent, of als er geen staan.' },
        ],
        safari: [
          { type: 'p', text: 'Op een Mac:' },
          { type: 'path', items: ['Open Safari', 'Safari (linksboven, naast het Apple-logo)', 'Instellingen', 'Extensies'] },
          { type: 'p', text: 'Links staan uw extensies. Klik op een extensie die u niet kent. Rechts staat dan een knop om ze te verwijderen.' },
          { type: 'p', text: 'Op een iPhone:' },
          { type: 'path', drawn: true, items: ['Instellingen', 'Apps', 'Safari', 'Extensies'] },
          { type: 'p', text: 'Meestal staat daar niets. Staat er een extensie die u niet kent? Tik erop en zet ze uit.' },
          { type: 'ok', text: 'er geen extensies aanstaan die u niet kent.' },
        ],
        andere: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Open het menu van uw browser: drie streepjes ☰ of drie puntjes.',
              'Zoek ‘Extensies’ of ‘Add-ons’. U ziet een lijst.',
              'Verwijder elke extensie die u niet kent, of die u niet zelf installeerde.',
            ],
          },
          EXTENSIE_TWIJFEL,
          { type: 'ok', text: 'u elke extensie in de lijst kent, of als er geen staan.' },
        ],
      },
    },
    {
      title: 'Zet de waarschuwing voor valse websites aan',
      blocks: [],
      byChoice: {
        chrome: [
          { type: 'path', items: ['⋮', 'Instellingen', 'Privacy en beveiliging', 'Beveiliging', 'Geoptimaliseerde beveiliging'] },
          { type: 'p', text: 'Chrome waarschuwt dan sneller voor valse en gevaarlijke websites. Op een Android-gsm vindt u het via Chrome › ⋮ › Instellingen › Privacy en beveiliging › Safe Browsing.' },
          { type: 'ok', text: 'het bolletje bij ‘Geoptimaliseerde beveiliging’ gekozen is.' },
        ],
        edge: [
          { type: 'path', items: ['···', 'Instellingen', 'Privacy, zoeken en services', 'Beveiliging', 'Microsoft Defender SmartScreen: aan'] },
          { type: 'ok', text: 'de schakelaar bij SmartScreen aanstaat.' },
        ],
        safari: [
          { type: 'p', text: 'Op een iPhone:' },
          { type: 'path', drawn: true, items: ['Instellingen', 'Apps', 'Safari', 'Meld frauduleuze websites: aan'] },
          { type: 'p', text: 'Op een Mac: Safari › Instellingen › Beveiliging › Waarschuw bij bezoeken van frauduleuze website.' },
          { type: 'ok', text: 'de schakelaar aanstaat.' },
        ],
        andere: [{ type: 'p', text: 'Zoek in de instellingen naar ‘beveiliging’, ‘phishing’ of ‘misleidende websites’ en zet de waarschuwing aan.' }],
      },
    },
    {
      title: 'Een extra hulp van Safeonweb (niet verplicht)',
      only: ['chrome', 'edge', 'andere'],
      blocks: [
        { type: 'p', text: 'Safeonweb, van de Belgische overheid, heeft een gratis extensie voor uw browser op de computer. Ze toont bij elke website een kleur:' },
        { type: 'list', items: ['Groen: de eigenaar van de website is gecontroleerd.', 'Oranje: niet gecontroleerd. Dat is niet meteen vals, veel gewone websites zijn oranje. Maar vul er geen bankgegevens in als u twijfelt.', 'Rood: gevaarlijk. Sluit de pagina.'] },
        { type: 'link', label: 'Safeonweb-extensie in de Chrome Web Store', href: 'https://chromewebstore.google.com/detail/safeonweb-browser-extensi/amialdekbcegcahjcfecabnfcpomibdc' },
        { type: 'tip', text: 'De extensie werkt ook in Edge en Firefox. Ze werkt niet op een gsm.' },
      ],
    },
  ],
  doneTitle: 'Uw browser is opgeruimd',
  doneText: [
    'Vraagt een website ‘Meldingen toestaan?’ Kies ‘Blokkeren’, tenzij u het echt wilt.',
    'Ziet u toch een schermvullende waarschuwing met een telefoonnummer? Bel niet. Sluit de browser, of zet de computer uit (zie de opdracht ‘Maak uw computer veilig’).',
  ],
  checkedOn: null,
};

export const wifi: Mission = {
  id: 'wifi',
  room: 'ramen',
  title: 'Uw wifi thuis',
  minutes: 15,
  why: [
    'Via uw wifi gaan al uw toestellen online. Een zwak wachtwoord, of een oude modem zonder updates, laat de deur op een kier.',
  ],
  changes: ['Meestal verandert er niets.', 'Verandert u het wifi-wachtwoord, dan moet u het nieuwe één keer ingeven op elk toestel thuis: gsm, tablet, tv, printer.'],
  needs: ['Uw modem, met de sticker eronder of achteraan', 'De app of website van uw internetprovider, als u die hebt'],
  steps: [
    {
      title: 'Wie zorgt voor uw modem?',
      blocks: [
        { type: 'p', text: 'Kreeg u de modem van uw provider, zoals Proximus, Telenet, Orange, Scarlet of DIGI? Dan doet die meestal zelf de updates. U hoeft niets te doen.' },
        { type: 'p', text: 'Kocht u zelf een router, bijvoorbeeld een extra toestel voor betere wifi? Kijk in de app van de router of hij zichzelf bijwerkt. Zoek naar ‘firmware’ of ‘update’.' },
        { type: 'tip', text: 'Krijgt uw eigen router geen updates meer? Vervang hem dan, of vraag uw provider om een recente modem.' },
      ],
    },
    {
      title: 'Is uw wifi-wachtwoord sterk?',
      blocks: [
        { type: 'p', text: 'Het wachtwoord op de sticker van uw modem is willekeurig, en dus moeilijk te raden. Hebt u het nooit veranderd, en heeft het minstens 12 tekens? Dan is het in orde. Ga naar de volgende stap.' },
        { type: 'p', text: 'Is het korter? Koos u ooit zelf een makkelijk wachtwoord, zoals uw straatnaam? Of kennen veel mensen het? Verander het dan in de app van uw provider. Neem minstens 12 tekens.' },
        {
          type: 'list',
          items: [
            'Proximus, in de Proximus-app: Internet › Mijn wifi beheren. Neem hoogstens 15 tekens.',
            'Telenet, in de app MyTelenet: Wifi-netwerk › Beheren › Netwerkinstellingen.',
            'Scarlet, in de app MyScarlet: Producten › wifi-netwerk.',
            'Orange: in de app My Livebox Cable.',
            'Een andere provider? Zoek in de app naar ‘Wifi’ of ‘Modem’. Vindt u het niet? Vraag het aan de klantendienst van uw provider.',
          ],
        },
        { type: 'warn', text: 'Na het veranderen zijn al uw toestellen thuis even zonder wifi, ook uw tv, uw printer en uw wifi-versterkers. Doe het dus als u tijd hebt. Schrijf het nieuwe wachtwoord in uw boekje, en geef het in op elk toestel.' },
        { type: 'ok', text: 'uw gsm weer verbonden is met de wifi, met het nieuwe wachtwoord.' },
      ],
    },
    {
      title: 'Een gastnetwerk voor bezoek',
      blocks: [
        { type: 'p', text: 'Veel modems hebben een apart wifi-netwerk voor gasten. Geef bezoekers dat wachtwoord, niet uw eigen. Zo kunnen hun toestellen niet bij die van u.' },
        { type: 'p', text: 'Zoek in de app van uw provider naar ‘Gastnetwerk’ of ‘Wifi voor gasten’. Niet elke modem heeft het. Vindt u het niet? Geef uw wachtwoord dan alleen aan mensen die u vertrouwt.' },
        { type: 'tip', text: 'Ook slimme toestellen, zoals een tv of camera, kunnen op het gastnetwerk. Dan kunnen ze niet bij uw gsm of computer.' },
      ],
    },
    {
      title: 'Wifi buitenshuis',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Op café, in het station of in een hotel: kies alleen het netwerk met de naam die het personeel u geeft. Oplichters maken soms een netwerk met een gelijkaardige naam.' },
        { type: 'p', text: 'Opent er bij het verbinden een pagina die vraagt om het wachtwoord van uw e-mail, of om uw bankkaart? Vul niets in en verbreek de verbinding.' },
        { type: 'tip', text: 'Bankzaken onderweg? Zet de wifi even uit en gebruik uw mobiele data. Dat is veiliger.' },
      ],
    },
  ],
  doneTitle: 'Uw wifi is in orde',
  doneText: ['Geef uw wifi-wachtwoord niet aan iedereen. Voor bezoek is er het gastnetwerk, als uw modem dat heeft.'],
  checkedOn: null,
};

export const slimmeToestellen: Mission = {
  id: 'slimme-toestellen',
  room: 'ramen',
  title: 'Slimme toestellen in huis',
  minutes: 15,
  why: [
    'Een slimme tv, camera, deurbel, babyfoon of speaker is ook een kleine computer. Met een standaardwachtwoord of zonder updates kan een vreemde soms meekijken of meeluisteren.',
  ],
  changes: ['Uw toestellen werken zichzelf bij.', 'De app van elk toestel heeft een uniek wachtwoord, en een tweede slot als dat kan.', 'U weet wie uw camerabeelden kan zien.'],
  needs: ['De app van het toestel op uw gsm', 'Uw wachtwoordboekje'],
  notUsed: 'Ik heb geen slimme toestellen',
  steps: [
    {
      title: 'Welke slimme toestellen hebt u?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Denk aan: een tv met internet, een camera of deurbel met app, een babyfoon met app, een slimme speaker, een slimme thermostaat, zonnepanelen met app.' },
        { type: 'tip', text: 'Neem ze één voor één, en begin met camera’s, deurbellen en babyfoons: die zien en horen het meest. Doe de stappen hieronder per toestel.' },
      ],
    },
    {
      title: 'Zet de updates aan',
      blocks: [
        { type: 'p', text: 'Open de app van het toestel op uw gsm. Tik op het toestel, en zoek naar ‘Instellingen’ en dan ‘Firmware’, ‘Software-update’ of ‘Apparaat bijwerken’.' },
        { type: 'p', text: 'Staat er een update klaar? Installeer ze. Is er een schakelaar ‘Automatisch bijwerken’? Zet die aan. Is die er niet? Kijk dan zelf af en toe, bijvoorbeeld elke maand.' },
        { type: 'p', text: 'Een slimme tv: kijk in het menu van de tv bij Instellingen › Ondersteuning of Systeem › Software-update.' },
        { type: 'ok', text: 'het toestel zegt dat het up-to-date is.' },
      ],
    },
    {
      title: 'Een uniek wachtwoord',
      blocks: [
        { type: 'p', text: 'Uw camera of deurbel is gekoppeld aan een account in de app, met een e-mailadres en wachtwoord. Wie dat account heeft, ziet uw beelden.' },
        { type: 'list', items: ['Gebruikt het account hetzelfde wachtwoord als uw e-mail of andere websites? Verander het, in de app bij ‘Account’ of ‘Profiel’.', 'Is er een tweede slot (‘tweestapsverificatie’)? Zet het aan, net zoals bij uw e-mail.', 'Staat er op het toestel zelf nog het wachtwoord uit de doos, zoals ‘admin’ of ‘1234’? Verander het. Neem een lang wachtwoord, en voor elk toestel een ander.'] },
        { type: 'p', text: 'Schrijf het nieuwe wachtwoord meteen in uw wachtwoordboekje.' },
      ],
    },
    {
      title: 'Camera’s: wie kijkt mee?',
      blocks: [
        { type: 'p', text: 'Zoek in de app naar ‘Delen’, ‘Gebruikers’ of ‘Gedeelde toegang’. U ziet wie uw beelden kan bekijken. Verwijder wie er niet meer bij hoort, bijvoorbeeld een ex-partner of een vroegere installateur.' },
        { type: 'tip', text: 'Richt camera’s binnen niet op de slaapkamer of badkamer.' },
        { type: 'p', text: 'Filmt een bewakingscamera uw voordeur, oprit of tuin? Dan mag ze niet gericht zijn op de straat of op de buren. In België moet u zo’n camera ook aangeven, dat elk jaar bevestigen, een bordje hangen aan de ingang, en een register bijhouden. Hoe dat moet, leest u op besafe.be.' },
        { type: 'link', label: 'Geef uw camera aan bij de overheid', href: 'https://www.aangiftecamera.be' },
        { type: 'p', text: 'Een camera die alleen binnen in uw woning filmt, hoeft u niet aan te geven. Een deurbel ook niet, als ze alleen toont wie er aanbelt en geen beelden bewaart.' },
        { type: 'ok', text: 'alleen mensen die u kent, de beelden kunnen zien.' },
      ],
    },
  ],
  doneTitle: 'Uw slimme toestellen zijn nagekeken',
  doneText: ['Denkt u dat er iemand meekijkt? Trek de stekker van het toestel uit, en verander het wachtwoord van uw account in de app.', 'Krijgt een toestel geen updates meer van de fabrikant? Koppel het dan los van internet, of vervang het.', 'Koopt u een nieuw slim toestel? Zet bij de installatie meteen de updates aan en geef het account een uniek wachtwoord.'],
  checkedOn: null,
};

export const toestelWeg: Mission = {
  id: 'toestel-weg',
  room: 'ramen',
  title: 'Uw oude gsm of computer wegdoen',
  minutes: 20,
  why: [
    'Op een oude gsm, tablet of computer staan nog uw foto’s, uw berichten en vaak ook uw wachtwoorden. Wie het toestel krijgt, krijgt die mee.',
    'Foto’s of apps verwijderen is niet genoeg. U moet het hele toestel wissen.',
  ],
  changes: ['Het oude toestel wordt helemaal leeg, zoals toen u het kocht.', 'Uw accounts blijven bestaan. Op uw nieuwe toestel verandert er niets.'],
  needs: ['Het oude toestel, met de lader', 'Uw nieuwe toestel, of een ander toestel dat u gebruikt', 'Het wachtwoord van uw Apple-, Google- of Microsoft-account'],
  notUsed: 'Ik doe geen toestel weg',
  choose: {
    question: 'Welk toestel doet u weg?',
    options: [
      { id: 'iphone', label: 'iPhone of iPad' },
      { id: 'android', label: 'Android-gsm of -tablet', hint: 'Bijvoorbeeld Samsung, Motorola of OnePlus' },
      { id: 'windows', label: 'Windows-computer', hint: 'Bijvoorbeeld HP, Dell, Lenovo, Acer, Asus' },
      { id: 'mac', label: 'Mac', hint: 'Een computer van Apple' },
    ],
  },
  steps: [
    {
      title: 'Hebt u alles op uw nieuwe toestel?',
      blocks: [{ type: 'warn', text: 'Wissen kunt u niet ongedaan maken. Kijk dus eerst op uw nieuwe toestel of u alles hebt wat u nodig hebt:' }],
      byChoice: {
        iphone: [
          { type: 'list', items: ['Uw foto’s en contacten staan erop.', 'WhatsApp werkt, met uw oude gesprekken.', 'Uw bankapp en itsme werken.', 'Gebruikt u een authenticator-app? Dan staan al uw accounts ook in die app.'] },
          { type: 'tip', text: 'Ontbreekt er iets? Maak eerst een back-up van het oude toestel (opdracht ‘Maak een back-up van uw gsm’).' },
        ],
        android: [
          { type: 'list', items: ['Uw foto’s en contacten staan erop.', 'WhatsApp werkt, met uw oude gesprekken.', 'Uw bankapp en itsme werken.', 'Gebruikt u een authenticator-app? Dan staan al uw accounts ook in die app.'] },
          { type: 'tip', text: 'Ontbreekt er iets? Maak eerst een back-up van het oude toestel (opdracht ‘Maak een back-up van uw gsm’).' },
        ],
        windows: [{ type: 'list', items: ['Uw foto’s en documenten staan erop, of op een externe schijf.', 'U kunt uw e-mail lezen.', 'De programma’s die u nodig hebt, werken.'] }],
        mac: [{ type: 'list', items: ['Uw foto’s en documenten staan erop, of op een externe schijf.', 'U kunt uw e-mail lezen.', 'De programma’s die u nodig hebt, werken.'] }],
      },
    },
    {
      title: 'Wacht nog een week',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Leg het oude toestel een week in de kast. Hebt u het in die week niet nodig gehad? Dan mag u het wissen.' },
        { type: 'p', text: 'U vindt deze opdracht dan terug bij de Ramen, op de plaats waar u gebleven was.' },
        { type: 'tip', text: 'Gebruikt u uw nieuwe toestel al lang? Dan hoeft u niet te wachten. Ga verder.' },
      ],
    },
    {
      title: 'Haal uw account van het toestel',
      only: ['android'],
      blocks: [
        { type: 'p', text: 'Doe dit op het oude toestel, vóór u het wist. Anders vraagt het na het wissen opnieuw naar uw wachtwoord, en kan de volgende eigenaar het niet gebruiken.' },
        { type: 'path', items: ['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: accounts', 'Open de lijst met accounts (soms: ‘Accounts beheren’)', 'Tik op uw Google-account', 'Account verwijderen'] },
        { type: 'p', text: 'Uw Google-account blijft bestaan. U haalt het alleen van dit toestel.' },
        { type: 'p', text: 'Staat er ook een account van het merk van uw gsm in de lijst? Haal dat er ook af.' },
        { type: 'ok', text: 'uw accounts niet meer in de lijst staan.' },
      ],
    },
    {
      title: 'Haal de kaartjes eruit',
      only: ['iphone', 'android'],
      blocks: [
        { type: 'p', text: 'Haal de simkaart uit het oude toestel. Met die kaart kan iemand anders bellen met uw nummer.' },
        { type: 'p', text: 'Vindt u geen simkaart? Dan hebt u misschien een eSIM: die zit vast in het toestel. Kijk of u met uw nieuwe gsm kunt bellen met uw eigen nummer. Lukt dat niet, bel dan eerst uw provider.' },
      ],
      byChoice: {
        android: [{ type: 'p', text: 'Zit er ook een geheugenkaart in? Dat is een kaartje waarop vaak uw foto’s staan. Haal het eruit en houd het zelf.' }],
      },
    },
    {
      title: 'Wis het toestel',
      blocks: [{ type: 'p', text: 'Leg het oude toestel aan de lader. Kijk goed of u het juiste toestel in uw handen hebt.' }],
      byChoice: {
        iphone: [
          { type: 'path', drawn: true, items: ['Instellingen', 'Algemeen', 'Zet over of stel iPhone opnieuw in', 'Wis alle content en instellingen (oudere iOS: ‘Wis alle inhoud en instellingen’)'] },
          { type: 'p', text: 'Op een iPad staat er ‘iPad’ in plaats van ‘iPhone’.' },
          { type: 'p', text: 'Het toestel vraagt de code waarmee u het opent, en misschien het wachtwoord van uw Apple-account. Dat is in orde: zo weet Apple dat u de eigenaar bent, en gaat ‘Zoek mijn’ uit.' },
          { type: 'warn', text: 'Ziet u ook ‘Herstel alle instellingen’? Kies dat niet. Dan blijven uw foto’s en apps staan.' },
          { type: 'ok', text: 'er ‘Hallo’ op het scherm staat, zoals bij een nieuw toestel.' },
        ],
        android: [
          {
            type: 'list',
            ordered: true,
            items: [
              'Open Instellingen. Tik bovenaan op het vergrootglas of het zoekvak, en typ: wissen.',
              'Tik op ‘Alle gegevens wissen’. Soms staat daar nog ‘(fabrieksinstellingen terugzetten)’ achter.',
              'Staat die regel er niet? Typ dan: resetten. Kies ‘Fabrieksgegevens resetten’ of ‘Fabrieksgegevens herstellen’. Soms tikt u eerst op ‘Resetten’.',
              'Schuif naar beneden en bevestig. Het toestel vraagt de code waarmee u het opent, en soms het wachtwoord van een account. Dat is in orde.',
            ],
          },
          { type: 'warn', text: 'Gaat een regel alleen over het netwerk, de instellingen of de voorkeuren van apps? Kies die niet. Dan blijven uw foto’s en berichten op het toestel staan.' },
          { type: 'p', text: 'Vindt u zo niets? Kijk dan in Instellingen onder ‘Systeem’ of ‘Algemeen beheer’.' },
          { type: 'ok', text: 'het toestel opnieuw start en vraagt welke taal u wilt, zoals bij een nieuw toestel.' },
        ],
        windows: [
          { type: 'path', items: ['Start', 'Instellingen', 'Systeem', 'Systeemherstel', 'Pc opnieuw instellen'] },
          { type: 'p', text: 'Staat er ook een knop ‘Pc opnieuw opbouwen’? Dat is iets anders. Kies ‘Pc opnieuw instellen’.' },
          { type: 'p', text: 'Windows 10? Daar staat ‘Systeemherstel’ onder ‘Bijwerken en beveiliging’.' },
          { type: 'p', text: 'Windows stelt u een paar vragen. Kies dit:' },
          {
            type: 'list',
            ordered: true,
            items: [
              '‘Alles verwijderen’.',
              '‘Lokaal opnieuw installeren’.',
              'Klik op ‘Instellingen wijzigen’. Zet de schakelaar bij ‘Gegevens opschonen?’ op ‘Ja’. Dan kan niemand uw bestanden nog terughalen.',
              'Klik op ‘Bevestigen’, en dan op ‘Volgende’.',
              'U ziet nu wat er verdwijnt. Hebt u alles op uw nieuwe toestel? Klik dan op ‘Opnieuw instellen’. Pas dan begint het wissen.',
            ],
          },
          { type: 'warn', text: 'Bent u niet zeker dat u alles hebt? Klik op ‘Annuleren’. Dan verandert er niets. Na het wissen krijgt u niets meer terug.' },
          { type: 'tip', text: 'Dat duurt soms enkele uren. Laat de computer in het stopcontact zitten, en zet hem niet uit.' },
          { type: 'ok', text: 'de computer opnieuw start en vraagt in welk land u woont, zoals bij een nieuwe computer.' },
        ],
        mac: [
          { type: 'path', items: ['Apple-logo', 'Systeeminstellingen', 'Algemeen', 'Zet over of stel opnieuw in', 'Wis alle content en instellingen (oudere macOS: ‘Wis alle inhoud en instellingen’)'] },
          { type: 'p', text: 'De Wisassistent opent. Hij vraagt het wachtwoord van uw Mac, en misschien dat van uw Apple-account. Dat is in orde.' },
          { type: 'p', text: 'Ziet u die laatste keuze niet? Dan is uw Mac waarschijnlijk van vóór 2018. Laat hem wissen in een computerwinkel, of vraag hulp in een digibank: bel gratis 1700.' },
          { type: 'ok', text: 'er ‘Hallo’ op het scherm staat, zoals bij een nieuwe Mac.' },
        ],
      },
    },
    {
      title: 'Gaat het toestel niet meer aan?',
      readOnly: true,
      blocks: [
        { type: 'p', text: 'Dan kunt u het niet wissen. Maar uw gegevens staan er nog wel op. Geef het toestel dus niet weg, en verkoop het niet.' },
        { type: 'tip', text: 'Is het wissen gelukt? Dan is deze stap niet voor u. Ga verder.' },
      ],
      byChoice: {
        iphone: [{ type: 'list', items: ['Probeer eerst een andere lader. Soms is alleen de lader stuk.', 'Vraag in een gsm-winkel of ze het toestel nog aankrijgen, of het voor u kunnen vernietigen.', 'Lukt dat niet? Breng het naar het recyclagepark.'] }],
        android: [{ type: 'list', items: ['Probeer eerst een andere lader. Soms is alleen de lader stuk.', 'Vraag in een gsm-winkel of ze het toestel nog aankrijgen, of het voor u kunnen vernietigen.', 'Lukt dat niet? Breng het naar het recyclagepark.'] }],
        windows: [{ type: 'p', text: 'Vraag een computerwinkel om de harde schijf eruit te halen. Op die schijf staan al uw bestanden. Houd ze thuis, of laat ze in de winkel stukmaken. De rest van de computer mag naar het recyclagepark.' }],
        mac: [{ type: 'p', text: 'Vraag in een computerwinkel of ze de Mac nog aankrijgen, of de schijf kunnen vernietigen. Op die schijf staan al uw bestanden. De rest mag naar het recyclagepark.' }],
      },
    },
  ],
  doneTitle: 'Uw oude toestel is leeg',
  doneText: [
    'Nu mag u het toestel weggeven, verkopen of naar het recyclagepark brengen.',
    'Kijk eens of het oude toestel ook uit uw account is. Dat ziet u in de opdracht ‘Controleer uw Apple- of Google-account’.',
    'Doet u later nog een toestel weg? Open deze opdracht opnieuw en kies ‘Andere keuze’.',
  ],
  checkedOn: null,
};

export const RAMEN: Mission[] = [schermslot, updates, toestelKwijt, appsOpruimen, computer, browser, wifi, slimmeToestellen, toestelWeg];
