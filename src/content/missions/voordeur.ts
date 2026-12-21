import type { ChoiceOption, Mission } from '../types';

/** Voordeur: email, mobile number and the main Apple or Google account. Whoever has these can reset everything else. */

const MAIL_PROVIDERS: ChoiceOption[] = [
  { id: 'gmail', label: 'Gmail', hint: 'Uw adres eindigt op @gmail.com' },
  { id: 'outlook', label: 'Outlook of Hotmail', hint: '@outlook.com, @hotmail.com, @live.be, @msn.com' },
  { id: 'icloud', label: 'iCloud', hint: '@icloud.com of @me.com' },
  { id: 'andere', label: 'Een ander adres', hint: 'Bijvoorbeeld @telenet.be, @proximus.be, @skynet.be' },
];

export const emailWachtwoord: Mission = {
  id: 'email-wachtwoord',
  room: 'voordeur',
  title: 'Geef uw e-mail een eigen wachtwoord',
  minutes: 10,
  why: [
    'Uw e-mail is de sleutel van uw digitale huis. Wie in uw e-mail kan, kan bij bijna elke andere website op ‘wachtwoord vergeten’ tikken en zo binnen.',
    'Websites worden soms gehackt. Gebruikt u hetzelfde wachtwoord op meerdere plaatsen, dan proberen oplichters het meteen ook bij uw e-mail.',
  ],
  changes: [
    'U krijgt een nieuw wachtwoord voor uw e-mail, dat u nergens anders gebruikt.',
    'Uw gsm kan het voor u onthouden. Of u schrijft het in een wachtwoordboekje dat thuis blijft.',
    'Op uw tablet of computer moet u daarna één keer opnieuw inloggen.',
  ],
  needs: ['Uw gsm', 'Uw huidige wachtwoord van uw e-mail', 'Een boekje, als u wachtwoorden op papier bewaart'],
  choose: { question: 'Welk e-mailadres gebruikt u het meest?', options: MAIL_PROVIDERS },
  steps: [
    {
      title: 'Kies waar u uw wachtwoorden bewaart',
      blocks: [
        { type: 'p', text: 'Er zijn twee goede manieren. Kies wat bij u past.' },
        {
          type: 'list',
          items: [
            'Uw gsm onthoudt ze. Dat zit al in uw gsm en het is gratis.',
            'Een boekje op papier dat thuis blijft. Nooit in uw portefeuille of handtas.',
          ],
        },
        { type: 'tip', text: 'Een boekje thuis is veel veiliger dan overal hetzelfde wachtwoord.' },
        { type: 'warn', text: 'Zet wachtwoorden nooit in een gewone notitie, een sms of een foto.' },
      ],
      ios: [
        { type: 'p', text: 'Op uw iPhone staan bewaarde wachtwoorden in de app Wachtwoorden. Bij een oudere iPhone:' },
        { type: 'path', items: ['Instellingen', 'Wachtwoorden'] },
      ],
      android: [{ type: 'path', items: ['Instellingen', 'zoek “Wachtwoordmanager”'] }],
    },
    {
      title: 'Bedenk een sterk wachtwoord',
      blocks: [
        { type: 'p', text: 'Een goed wachtwoord is lang: minstens 12 tekens. Het makkelijkste is vier losse woorden die niet bij elkaar horen.' },
        { type: 'p', text: 'Bijvoorbeeld: fiets-wolk-tomaat-lantaarn. Maar kies uw eigen woorden, niet deze.' },
        { type: 'warn', text: 'Gebruik geen naam, verjaardag, adres of het woord ‘wachtwoord’.' },
        { type: 'tip', text: 'Bewaart uw gsm uw wachtwoorden? Dan mag hij er ook een voor u bedenken. Dat is nog sterker.' },
      ],
    },
    {
      title: 'Verander het wachtwoord',
      blocks: [{ type: 'p', text: 'Typ eerst uw huidige wachtwoord, daarna twee keer het nieuwe.' }],
      byChoice: {
        gmail: [
          { type: 'path', items: ['Gmail-app', 'uw foto rechtsboven', 'Je Google-account beheren', 'Beveiliging', 'Wachtwoord'] },
        ],
        outlook: [
          { type: 'link', label: 'Open uw Microsoft-account', href: 'https://account.microsoft.com/security' },
          { type: 'p', text: 'Kies daar ‘Wachtwoord wijzigen’.' },
        ],
        icloud: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Inloggen en beveiliging', 'Wijzig wachtwoord'] }],
        andere: [
          { type: 'p', text: 'Ga naar de website van uw provider, bijvoorbeeld Telenet of Proximus. Typ het adres zelf in. Zoek daar naar ‘wachtwoord wijzigen’.' },
          { type: 'warn', text: 'Gebruik nooit een link uit een mail om uw wachtwoord te veranderen.' },
        ],
      },
    },
    {
      title: 'Bewaar het nieuwe wachtwoord',
      blocks: [
        { type: 'p', text: 'Vraagt uw gsm of hij het wachtwoord mag bewaren? Tik op ‘Bewaar’.' },
        { type: 'p', text: 'Of schrijf het in uw boekje, met erbij voor welke e-mail het is.' },
      ],
    },
    {
      title: 'Log opnieuw in op uw andere toestellen',
      blocks: [
        { type: 'p', text: 'Op uw tablet of computer vraagt uw e-mail misschien om het nieuwe wachtwoord. Dat is normaal.' },
        { type: 'warn', text: 'Krijgt u daarna een mail of sms die vraagt om uw wachtwoord ‘te bevestigen’? Dat is oplichting. Tik niet op de link.' },
      ],
    },
  ],
  doneTitle: 'Uw e-mail heeft een eigen wachtwoord',
  doneText: [
    'Gebruik dit wachtwoord nergens anders.',
    'Vergeten? Tik op ‘Wachtwoord vergeten’ in de echte app of op de echte website. Nooit via een link in een mail.',
    'De volgende stap maakt uw e-mail nog veel sterker: een tweede slot.',
  ],
  checkedOn: null,
};

export const emailSlot: Mission = {
  id: 'email-slot',
  room: 'voordeur',
  title: 'Zet een tweede slot op uw e-mail',
  minutes: 15,
  why: [
    'Een wachtwoord alleen is niet meer genoeg. Wachtwoorden lekken uit bij gehackte websites, worden afgetroggeld met valse mails, of worden geraden.',
    'Met een tweede slot (‘verificatie in twee stappen’) heeft een oplichter ook uw gsm nodig. Zelfs als hij uw wachtwoord kent, komt hij niet binnen.',
    'Het is zoals uw bankkaart: de kaart alleen is niet genoeg, u hebt ook uw pincode nodig.',
  ],
  changes: [
    'Op uw eigen gsm verandert er bijna niets. U blijft gewoon ingelogd.',
    'Logt u in op een nieuw toestel? Dan vraagt uw gsm: ‘Probeert u in te loggen?’ U tikt op ‘Ja’, alleen als u het zelf bent.',
    'U krijgt reservecodes op papier, voor als uw gsm kwijt is.',
  ],
  needs: ['Uw gsm', 'Het wachtwoord van uw e-mail', 'Pen en papier, of uw noodkaart'],
  choose: { question: 'Welk e-mailadres gebruikt u het meest?', options: MAIL_PROVIDERS },
  steps: [
    {
      title: 'Open de beveiliging van uw account',
      blocks: [],
      byChoice: {
        gmail: [{ type: 'path', items: ['Gmail-app', 'uw foto rechtsboven', 'Je Google-account beheren', 'Beveiliging', 'Verificatie in 2 stappen'] }],
        outlook: [
          { type: 'link', label: 'Open uw Microsoft-account', href: 'https://account.microsoft.com/security' },
          { type: 'p', text: 'Zoek daar ‘Verificatie in twee stappen’ en tik op ‘Inschakelen’.' },
        ],
        icloud: [
          { type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Inloggen en beveiliging'] },
          { type: 'p', text: 'Staat bij ‘Twee-factor-authenticatie’ het woord ‘Aan’? Dan is uw tweede slot er al. Ga door naar de volgende stap.' },
        ],
        andere: [
          { type: 'p', text: 'Log in op de website van uw provider. Zoek in de instellingen naar ‘tweestapsverificatie’ of ‘verificatie in twee stappen’.' },
          { type: 'tip', text: 'Bestaat het niet bij uw provider? Dan is een gratis Gmail- of Outlook-adres voor belangrijke zaken veiliger. Vraag hulp aan iemand die u vertrouwt.' },
        ],
      },
    },
    {
      title: 'Kies hoe u bevestigt',
      blocks: [
        { type: 'p', text: 'Het beste is een melding op uw eigen gsm. Een code per sms kan ook.' },
        { type: 'warn', text: 'Tik nooit op ‘Ja’ als u zelf niet aan het inloggen bent. Geef zo’n code nooit door, ook niet aan iemand die zegt dat hij van Google, Microsoft of de bank is.' },
      ],
      byChoice: {
        gmail: [{ type: 'p', text: 'Kies ‘Google-prompt’. Uw gsm toont dan ‘Probeer je in te loggen?’.' }],
        outlook: [{ type: 'p', text: 'Kies de app ‘Microsoft Authenticator’ of een sms naar uw gsm-nummer.' }],
        icloud: [{ type: 'p', text: 'Apple stuurt de code naar uw andere Apple-toestellen of per sms. Controleer of uw gsm-nummer klopt.' }],
        andere: [{ type: 'p', text: 'Volg de stappen op de website. Kies een sms naar uw eigen gsm-nummer als u twijfelt.' }],
      },
    },
    {
      title: 'Bewaar uw reservecodes op papier',
      blocks: [
        { type: 'p', text: 'Reservecodes zijn eenmalige sleutels voor als uw gsm kwijt of stuk is. Schrijf ze over en bewaar ze thuis, bij uw noodkaart.' },
        { type: 'warn', text: 'Deze codes zijn alleen voor uzelf. Niemand mag ze ooit van u vragen.' },
      ],
      byChoice: {
        gmail: [{ type: 'path', items: ['Verificatie in 2 stappen', 'Back-upcodes', 'Codes ophalen'] }],
        outlook: [{ type: 'p', text: 'Microsoft toont een herstelcode. Schrijf die over. Staat ze er niet? Zoek bij Beveiliging naar ‘herstelcode’.' }],
        icloud: [{ type: 'p', text: 'Bij Apple is het belangrijkste: een tweede vertrouwd telefoonnummer en een herstelcontact. Die stelt u in bij de Noodkit, stap ‘Bewaar uw reservesleutels’.' }],
        andere: [{ type: 'p', text: 'Krijgt u reservecodes of een herstelcode? Schrijf ze over.' }],
      },
    },
    {
      title: 'Kloppen uw herstelgegevens?',
      blocks: [
        { type: 'p', text: 'Kijk of uw gsm-nummer en een tweede e-mailadres kloppen. Zo krijgt u uw account terug als u ooit buitengesloten raakt.' },
        { type: 'tip', text: 'Een oud nummer dat u niet meer hebt? Verwijder het en zet uw huidige nummer erbij.' },
      ],
      byChoice: {
        gmail: [{ type: 'path', items: ['Je Google-account beheren', 'Beveiliging', 'Herstelgegevens'] }],
        outlook: [{ type: 'p', text: 'In uw Microsoft-account: zoek ‘Aanmeldings- en beveiligingsgegevens’ of ‘Beveiligingsgegevens’.' }],
        icloud: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Inloggen en beveiliging', 'Vertrouwde telefoonnummers'] }],
        andere: [],
      },
    },
  ],
  doneTitle: 'Uw e-mail heeft nu twee sloten',
  doneText: [
    'Op uw eigen gsm verandert er niets.',
    'Op een nieuw toestel typt u uw wachtwoord. Daarna vraagt uw gsm: ‘Probeert u in te loggen?’ U tikt op ‘Ja’.',
    'Kreeg u die vraag terwijl u zelf niets deed? Tik op ‘Nee’ en verander uw wachtwoord. Iemand kent het.',
    'Gsm kwijt? Gebruik een reservecode van uw papier.',
  ],
  checkedOn: null,
};

export const emailControle: Mission = {
  id: 'email-controle',
  room: 'voordeur',
  title: 'Kijk wie er in uw e-mail kan',
  minutes: 10,
  why: [
    'Wie ooit in uw e-mail binnenraakte, kan stil blijven meekijken: via een oud toestel, een app, of een regel die uw mails ongemerkt doorstuurt.',
    'Dat ziet u niet als u gewoon mailt. Daarom kijken we het samen na.',
  ],
  changes: ['Toestellen en apps die u niet kent, worden afgemeld.', 'Uw mails gaan nergens anders meer naartoe.'],
  needs: ['Uw gsm', 'Voor stap 2 liefst een computer of tablet'],
  choose: { question: 'Welk e-mailadres gebruikt u het meest?', options: MAIL_PROVIDERS },
  steps: [
    {
      title: 'Bekijk waar u bent ingelogd',
      blocks: [
        { type: 'p', text: 'U ziet een lijst met toestellen. Kent u er een niet, of is het een oude gsm die u niet meer hebt? Tik erop en kies ‘Afmelden’ of ‘Verwijderen’.' },
      ],
      byChoice: {
        gmail: [{ type: 'path', items: ['Je Google-account beheren', 'Beveiliging', 'Je apparaten', 'Alle apparaten beheren'] }],
        outlook: [
          { type: 'link', label: 'Open uw Microsoft-account', href: 'https://account.microsoft.com/devices' },
          { type: 'p', text: 'Kijk ook bij Beveiliging › ‘Aanmeldingsactiviteit’: daar ziet u waar en wanneer iemand inlogde.' },
        ],
        icloud: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'scroll naar beneden: uw toestellen'] }],
        andere: [{ type: 'p', text: 'Zoek in de instellingen van uw mail op de website naar ‘toestellen’, ‘sessies’ of ‘activiteit’.' }],
      },
    },
    {
      title: 'Worden uw mails doorgestuurd?',
      blocks: [
        { type: 'p', text: 'Kijk of er een adres staat waar uw mails automatisch naartoe gaan, en of er regels zijn die mails verplaatsen of wissen.' },
        { type: 'warn', text: 'Staat er een adres of regel die u niet kent? Zet het uit en verwijder het. Verander daarna ook uw wachtwoord: dit is een bekend teken dat iemand in uw mail zat.' },
      ],
      byChoice: {
        gmail: [
          { type: 'p', text: 'Dit kan alleen op een computer of tablet, op gmail.com:' },
          { type: 'path', items: ['tandwiel rechtsboven', 'Alle instellingen bekijken', 'Doorsturen en POP/IMAP'] },
          { type: 'path', items: ['Alle instellingen bekijken', 'Filters en geblokkeerde adressen'] },
        ],
        outlook: [
          { type: 'p', text: 'Op outlook.com:' },
          { type: 'path', items: ['tandwiel', 'E-mail', 'Doorsturen'] },
          { type: 'path', items: ['tandwiel', 'E-mail', 'Regels'] },
        ],
        icloud: [
          { type: 'p', text: 'Op icloud.com/mail, op een computer:' },
          { type: 'path', items: ['tandwiel', 'Instellingen', 'Doorsturen'] },
        ],
        andere: [{ type: 'p', text: 'Zoek in de instellingen van uw mail naar ‘doorsturen’ en naar ‘regels’ of ‘filters’.' }],
      },
    },
    {
      title: 'Welke apps mogen in uw account?',
      blocks: [{ type: 'p', text: 'Soms gaf u een app ooit toegang tot uw account. Herkent u een app niet, of gebruikt u hem niet meer? Verwijder de toegang.' }],
      byChoice: {
        gmail: [{ type: 'path', items: ['Je Google-account beheren', 'Beveiliging', 'Je verbindingen met apps en services van derden'] }],
        outlook: [{ type: 'link', label: 'Bekijk apps met toegang', href: 'https://account.live.com/consent/Manage' }],
        icloud: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Inloggen en beveiliging', 'Inloggen met Apple'] }],
        andere: [{ type: 'p', text: 'Niet elke provider toont dit. Vindt u het niet, ga dan gewoon door.' }],
      },
    },
    {
      title: 'Doe de beveiligingscheck van Google',
      only: ['gmail'],
      blocks: [
        { type: 'p', text: 'Google zet alles nog eens op een rij en toont wat beter kan.' },
        { type: 'link', label: 'Open de beveiligingscheck', href: 'https://myaccount.google.com/security-checkup' },
      ],
    },
  ],
  doneTitle: 'Alleen u kunt nog in uw e-mail',
  doneText: [
    'Doe deze controle eens per jaar.',
    'Krijgt u een melding over een nieuwe aanmelding die u niet herkent? Doe ze dan meteen opnieuw, en verander uw wachtwoord.',
  ],
  checkedOn: null,
};

export const gsmNummer: Mission = {
  id: 'gsm-nummer',
  room: 'voordeur',
  title: 'Bescherm uw gsm-nummer',
  minutes: 10,
  why: [
    'Uw gsm-nummer krijgt codes van uw bank, uw e-mail en itsme. Daarom proberen oplichters soms uw nummer over te zetten op hun eigen simkaart. Dat heet een ‘simswap’.',
    'Een gestolen gsm met een simkaart zonder pincode kan ook meteen sms-codes ontvangen.',
  ],
  changes: [
    'Start uw gsm opnieuw op, dan vraagt hij de pincode van uw simkaart. Dat is een andere code dan die van uw scherm.',
    'Uw voicemail krijgt een eigen code.',
  ],
  needs: ['Uw gsm', 'Het kaartje van uw simkaart, als u het nog hebt (met de pincode en de PUK-code)'],
  steps: [
    {
      title: 'Zet een pincode op uw simkaart',
      blocks: [
        { type: 'p', text: 'Die code wordt gevraagd als uw gsm opnieuw opstart. Zo kan een dief uw simkaart niet gebruiken in een andere gsm.' },
        { type: 'tip', text: 'De eerste pincode staat op het kaartje waar uw simkaart in zat. Kies daarna een eigen code van 4 cijfers en schrijf ze in uw boekje.' },
        { type: 'warn', text: 'Na drie foute pogingen is uw simkaart geblokkeerd. Dan hebt u de PUK-code nodig. Die staat ook op het kaartje, of vraag ze aan uw provider.' },
      ],
      ios: [{ type: 'path', items: ['Instellingen', 'Mobiel netwerk', 'SIM-pincode'] }],
      android: [{ type: 'path', items: ['Instellingen', 'zoek “simkaartvergrendeling” of “SIM-pincode”'] }],
    },
    {
      title: 'Geef uw voicemail een code',
      blocks: [
        { type: 'p', text: 'Bel uw voicemail. In het keuzemenu kunt u meestal een eigen code kiezen.' },
        { type: 'tip', text: 'Vindt u het niet? Zoek op de website van uw provider naar ‘voicemail code’.' },
      ],
    },
    {
      title: 'Uw account bij uw provider',
      blocks: [
        { type: 'p', text: 'Bij Proximus, Telenet, Orange of een andere provider hebt u een klantenaccount, in een app of op de website. Geef dat account een eigen wachtwoord, en een tweede slot als het kan.' },
        { type: 'p', text: 'Wie in dat account kan, kan soms een nieuwe simkaart bestellen op uw nummer.' },
      ],
    },
    {
      title: 'Herken een simswap',
      blocks: [
        { type: 'p', text: 'Heeft uw gsm plots geen bereik meer, terwijl anderen wel bereik hebben? Of krijgt u een sms dat uw simkaart vervangen is, terwijl u niets vroeg?' },
        { type: 'p', text: 'Bel dan meteen uw provider met een andere telefoon. Bel daarna Fraudstop: 078 170 170.' },
        { type: 'warn', text: 'Geef nooit een code door aan iemand die zegt dat hij van uw provider is.' },
      ],
    },
  ],
  doneTitle: 'Uw gsm-nummer is beter beschermd',
  doneText: [
    'Uw gsm vraagt de pincode van uw simkaart alleen als hij opnieuw opstart.',
    'Schrijf die code in uw boekje, bij de PUK-code.',
  ],
  checkedOn: null,
};

export const hoofdaccount: Mission = {
  id: 'hoofdaccount',
  room: 'voordeur',
  title: 'Controleer uw Apple- of Google-account',
  minutes: 10,
  why: [
    'Uw gsm hangt aan een account: een Apple-account bij een iPhone, een Google-account bij een Android-gsm.',
    'Daarin zitten uw foto’s, contacten, back-ups en vaak ook uw wachtwoorden. Het is dus net zo belangrijk als uw e-mail.',
  ],
  changes: ['In uw dagelijks gebruik verandert er niets. U ziet alleen wie en wat er toegang heeft, en ruimt op wat niet klopt.'],
  needs: ['Uw gsm'],
  steps: [
    {
      title: 'Open uw account',
      blocks: [],
      ios: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan'] }],
      android: [{ type: 'path', items: ['Instellingen', 'Google', 'Je Google-account beheren'] }],
    },
    {
      title: 'Kijk naar uw toestellen',
      blocks: [{ type: 'p', text: 'Staat er een toestel dat u niet kent, of dat u niet meer hebt? Verwijder het.' }],
      ios: [{ type: 'p', text: 'Scroll naar beneden. Daar staan al uw toestellen met hetzelfde Apple-account.' }],
      android: [{ type: 'path', items: ['Beveiliging', 'Je apparaten', 'Alle apparaten beheren'] }],
    },
    {
      title: 'Wie ziet wat van u?',
      blocks: [{ type: 'p', text: 'Kijk met wie u iets deelt: uw locatie, foto’s, agenda of wachtwoorden. Stop wat u niet meer wilt delen.' }],
      ios: [
        { type: 'path', items: ['Instellingen', 'Privacy en beveiliging', 'Veiligheidscontrole', 'Beheer delen en toegang'] },
      ],
      android: [{ type: 'link', label: 'Open de beveiligingscheck van Google', href: 'https://myaccount.google.com/security-checkup' }],
    },
    {
      title: 'Kloppen uw herstelgegevens?',
      blocks: [{ type: 'p', text: 'Uw gsm-nummer en een tweede e-mailadres moeten kloppen. Zo krijgt u uw account terug als u ooit buitengesloten raakt.' }],
      ios: [{ type: 'path', items: ['Instellingen', 'uw naam bovenaan', 'Inloggen en beveiliging'] }],
      android: [{ type: 'path', items: ['Je Google-account beheren', 'Beveiliging', 'Herstelgegevens'] }],
    },
  ],
  doneTitle: 'Uw hoofdaccount is nagekeken',
  doneText: ['Doe dit eens per jaar, of als u een nieuwe gsm koopt of een oude weggeeft.'],
  checkedOn: null,
};

export const lekken: Mission = {
  id: 'lekken',
  room: 'voordeur',
  title: 'Is uw e-mailadres gelekt?',
  minutes: 10,
  why: [
    'Websites worden soms gehackt. Dan komen e-mailadressen en wachtwoorden op straat, en proberen oplichters die overal uit.',
    'Weet u dat uw adres in zo’n lek zat, dan kunt u op tijd uw wachtwoord veranderen.',
  ],
  changes: ['U weet of uw adres gelekt is.', 'Wachtwoorden die gelekt zijn, vervangt u door nieuwe.'],
  needs: ['Uw gsm', 'Uw e-mailadres'],
  steps: [
    {
      title: 'Controleer uw adres',
      blocks: [
        { type: 'p', text: 'De website ‘Have I Been Pwned’ houdt bij welke adressen in een lek zaten. Ze is gratis en wereldwijd bekend. Ze is in het Engels.' },
        { type: 'link', label: 'Open haveibeenpwned.com', href: 'https://haveibeenpwned.com' },
        { type: 'p', text: 'Typ alleen uw e-mailadres en tik op ‘Check’. Groen (‘Good news’) betekent: niet gevonden. Rood (‘Oh no — pwned!’) betekent: uw adres zat in een lek.' },
        { type: 'warn', text: 'Typ daar nooit een wachtwoord.' },
      ],
    },
    {
      title: 'Laat uw gsm uw wachtwoorden nakijken',
      blocks: [{ type: 'p', text: 'Bewaart uw gsm uw wachtwoorden? Dan zegt hij ook welke gelekt zijn of op meerdere plaatsen gebruikt worden.' }],
      ios: [{ type: 'path', items: ['app Wachtwoorden', 'Beveiliging'] }],
      android: [{ type: 'link', label: 'Open de wachtwoordcheck van Google', href: 'https://passwords.google.com/checkup' }],
    },
    {
      title: 'Verander wat gelekt is',
      blocks: [
        { type: 'p', text: 'Begin met wat het belangrijkst is: uw e-mail, uw bank, en websites waar u betaalt. Geef elk een eigen wachtwoord.' },
        { type: 'tip', text: 'Te veel in één keer? Doe er vandaag drie. De rest mag later.' },
      ],
    },
    {
      title: 'Laat u verwittigen bij een nieuw lek',
      blocks: [
        { type: 'p', text: 'Op haveibeenpwned.com kunt u zich gratis inschrijven bij ‘Notify me’. U krijgt dan een mail als uw adres in een nieuw lek opduikt.' },
        { type: 'warn', text: 'Twijfelt u of zo’n mail echt is? Klik niet, maar open de website zelf.' },
      ],
    },
  ],
  doneTitle: 'U weet waar u staat',
  doneText: ['Een lek is niet uw schuld. Wat telt, is dat het oude wachtwoord nergens meer werkt.'],
  checkedOn: null,
};

export const VOORDEUR: Mission[] = [emailWachtwoord, emailSlot, emailControle, gsmNummer, hoofdaccount, lekken];
