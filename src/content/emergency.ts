import { FRAUD_FORM, NUMBERS } from './numbers';

export interface EmergencyAction {
  text: string;
  note?: string;
  tel?: string;
  mail?: string;
  /** Extra buttons: another situation, a mission, a website or a number that isn't urgent. */
  links?: { label: string; href: string }[];
  /** The numbers of the mobile providers (see providers.ts). */
  providers?: true;
}

export interface Situation {
  id: string;
  label: string;
  actions: EmergencyAction[];
}

const fraudstop: EmergencyAction = {
  text: `Bel meteen Fraudstop: ${NUMBERS.fraudstop.value}`,
  note: 'Dag en nacht bereikbaar. U wordt doorverbonden met uw eigen bank, die uw rekening en kaarten kan blokkeren.',
  tel: NUMBERS.fraudstop.tel,
};

const police: EmergencyAction = {
  text: 'Doe daarna aangifte bij de politie',
  note: 'Neem de berichten, schermafbeeldingen en rekeninguittreksels mee. Uw bank vraagt vaak naar het nummer van uw aangifte.',
};

const report: EmergencyAction = {
  text: 'Stuur het verdachte bericht door naar Safeonweb',
  note: `${NUMBERS.safeonweb.value}. Zo worden anderen gewaarschuwd.`,
  mail: NUMBERS.safeonweb.mail,
};

const reportFraud: EmergencyAction = {
  text: FRAUD_FORM.lead,
  note: `${FRAUD_FORM.how} ${FRAUD_FORM.never} ${FRAUD_FORM.police}`,
  links: [{ label: FRAUD_FORM.button, href: FRAUD_FORM.href }],
};

const noShame: EmergencyAction = {
  text: 'Schaam u niet',
  note: `Oplichting overkomt elk jaar duizenden verstandige mensen. Vertel het aan iemand die u vertrouwt. Blijft het u bezighouden? Bel ${NUMBERS.teleonthaal.label}: ${NUMBERS.teleonthaal.value}. Dag en nacht, anoniem.`,
  links: [{ label: `Bel ${NUMBERS.teleonthaal.label}: ${NUMBERS.teleonthaal.value}`, href: `tel:${NUMBERS.teleonthaal.tel}` }],
};

export const SITUATIONS: Situation[] = [
  {
    id: 'betaling',
    label: 'Ik zie een betaling die ik niet deed',
    actions: [
      { ...fraudstop, note: `Doe dit eerst, ook als u nog twijfelt. ${fraudstop.note}` },
      {
        // The same terms as in the mission "Twee controles in uw bankapp" (Wikifin).
        text: 'Haalde een bedrijf dat geld zelf van uw rekening? Bel uw bank',
        note: 'Dat heet een domiciliëring. U kunt het geld tot 8 weken later terugvragen aan uw bank. Gaf u nooit toestemming? Dan hebt u 13 maanden.',
        links: [{ label: 'Kijk uw domiciliëringen na', href: '#/missie/bank-controle' }],
      },
      police,
      noShame,
    ],
  },
  {
    id: 'geld',
    label: 'Ik heb geld overgeschreven of mijn bankgegevens gegeven',
    actions: [fraudstop, police, report, reportFraud, noShame],
  },
  {
    id: 'code',
    label: 'Ik gaf een code door, of bevestigde iets in itsme of mijn bankapp',
    actions: [
      fraudstop,
      {
        text: 'Was het in itsme? Blokkeer itsme',
        // Menu words: itsme's own help page (English) and Robbe's phone, 24 December 2026.
        note: 'Open de app itsme, tik op het menu, op ‘Beveiliging en privacy’ en op ‘Itsme blokkeren’. Of gebruik de knop hieronder. itsme vraagt uw gsm-nummer en al uw voornamen, zoals op uw identiteitskaart. U kunt itsme later opnieuw activeren.',
        links: [{ label: 'Open de blokkeerpagina van itsme', href: 'https://my.itsme.be/nl/block' }],
      },
      police,
      reportFraud,
      noShame,
    ],
  },
  {
    id: 'wachtwoord',
    label: 'Ik typte mijn wachtwoord op een valse website',
    actions: [
      { ...fraudstop, text: `Was het de website van uw bank, of gaf u ook een code of kaartnummer? Bel meteen Fraudstop: ${NUMBERS.fraudstop.value}` },
      { text: 'Verander het wachtwoord op de echte website', note: 'Open de app of typ het adres zelf in. Gebruik de link uit het bericht niet.' },
      { text: 'Gebruikt u dat wachtwoord ook ergens anders? Verander het daar ook', note: 'Begin met uw e-mail. Wie in uw e-mail kan, kan ook uw andere wachtwoorden veranderen.' },
      {
        text: 'Was het het wachtwoord van uw e-mail? Kijk wie er in uw e-mail kan',
        note: 'Een oplichter kan zijn eigen toestel aanmelden, of uw mails laten doorsturen. Een opdracht toont u stap voor stap waar u dat ziet.',
        links: [{ label: 'Open de opdracht', href: '#/missie/email-controle' }],
      },
      report,
    ],
  },
  {
    id: 'identiteit',
    label: 'Iemand heeft een foto van mijn identiteitskaart',
    actions: [
      { ...fraudstop, text: `Gaf u ook een code, uw bankkaart of uw bankgegevens? Bel meteen Fraudstop: ${NUMBERS.fraudstop.value}` },
      { text: 'Stuurde u de foto zelf? Stuur niets meer, en bewaar de berichten', note: 'Maak schermafbeeldingen van het gesprek, het profiel en het telefoonnummer. Dat is uw bewijs. Blokkeer die persoon daarna.' },
      { text: 'Doe aangifte bij de politie', note: 'Met die foto kan iemand zich voordoen als u. Bewaar het nummer van uw aangifte. Krijgt u later een rekening voor iets dat u niet kocht? Dan toont u daarmee dat iemand uw kaart misbruikt. Vraag ook of u beter een nieuwe kaart neemt.' },
      { text: 'Verwittig uw bank', note: 'Vraag om extra op te letten. Gebruik het nummer op uw noodkaart, of ga naar uw kantoor.' },
      {
        // nbb.be and vlaanderen.be, 24 December 2026: free, with itsme or an eID card reader.
        text: 'Kijk of er een lening op uw naam staat',
        note: 'De Nationale Bank houdt een lijst bij van alle leningen: de Centrale voor kredieten aan particulieren. U kijkt gratis na wat er op uw naam staat, met itsme of met uw identiteitskaart en een kaartlezer. Doe dat over een paar maanden nog eens.',
        links: [{ label: 'Open de uitleg van de Nationale Bank', href: 'https://www.nbb.be/nl/kredietcentrales/ckp/raadplegen/info-voor-particulieren/de-ckp-raadplegen' }],
      },
      noShame,
    ],
  },
  {
    id: 'overname',
    label: 'Iemand kreeg toegang tot mijn computer of gsm, of ik opende een vreemd bestand',
    actions: [
      { text: 'Zet het internet uit op dat toestel', note: 'Gsm of tablet: zet wifi en mobiele data uit. Computer: zet wifi uit en trek de internetkabel uit.' },
      {
        ...fraudstop,
        text: `Deed u bankzaken op dat toestel? Bel Fraudstop: ${NUMBERS.fraudstop.value}`,
        note: `Bel met een andere telefoon. Hebt u er geen? Bellen lukt ook zonder internet. ${fraudstop.note}`,
      },
      {
        text: 'Gaan uw bestanden niet meer open, en vraagt iemand geld? Betaal niet',
        note: 'Ook wie betaalt, krijgt zijn bestanden vaak niet terug. Doe aangifte bij de politie. Hebt u een back-up op een externe schijf? Sluit die schijf nog niet aan: eerst moet het virus van de computer weg zijn.',
      },
      { text: 'Laat het toestel nakijken', note: 'Bel gratis 1700 voor een digibank in uw buurt, of vraag iemand die u vertrouwt.', tel: NUMBERS.digibank.tel },
      { text: 'Verander daarna uw wachtwoorden', note: 'Doe dat vanaf een ander toestel dat u vertrouwt.' },
    ],
  },
  {
    id: 'account',
    label: 'Ik kan niet meer in mijn e-mail of een account',
    actions: [
      {
        text: 'Ga naar de officiële hulppagina van die app of website',
        note: 'Typ het adres zelf in. Klik niet op links in berichten. Gaat het om Facebook? Gebruik dan de knop hieronder.',
        links: [{ label: 'Open facebook.com/hacked', href: 'https://www.facebook.com/hacked' }],
      },
      { text: 'Waarschuw uw familie en vrienden', note: 'Oplichters kunnen uw account gebruiken om hen om geld te vragen.' },
      { ...fraudstop, text: `Gebruikt u dat e-mailadres ook voor uw bank? Bel Fraudstop: ${NUMBERS.fraudstop.value}` },
      { text: 'Hulp nodig? Bel gratis 1700', note: 'Voor een digibank in uw buurt.', tel: NUMBERS.digibank.tel },
    ],
  },
  {
    id: 'link',
    label: 'Ik klikte op een link, maar deed verder niets',
    actions: [
      { text: 'Geen paniek', note: 'Alleen klikken is meestal niet erg. Sluit de pagina.' },
      {
        text: 'Typte u op die pagina toch iets in?',
        note: 'Kies dan wat u intypte: uw wachtwoord, een code of uw bankgegevens.',
        links: [
          { label: 'Mijn wachtwoord', href: '#/hulp/wachtwoord' },
          { label: 'Een code', href: '#/hulp/code' },
          { label: 'Mijn bankgegevens', href: '#/hulp/geld' },
        ],
      },
      report,
    ],
  },
  {
    id: 'besmet',
    label: 'Op mijn scherm staat dat mijn computer besmet of geblokkeerd is',
    actions: [
      { text: 'Bel het nummer op het scherm niet', note: 'Het is een website die u bang wil maken. Uw computer is niet besmet. Een echte waarschuwing toont nooit een telefoonnummer, sirenes of een stem.' },
      { text: 'Houd de toets Esc 3 seconden ingedrukt, en klik dan op het kruisje van de browser', note: 'Lukt dat niet? Windows: druk tegelijk op Alt en F4. Mac: druk tegelijk op Cmd en Q.' },
      { text: 'Lukt dat ook niet? Sluit de browser met Taakbeheer', note: 'Windows: druk tegelijk op Ctrl, Shift en Esc, klik op de browser en dan op ‘Taak beëindigen’. Mac: druk tegelijk op Cmd, Option en Esc, kies de browser en klik op ‘Forceer stop’.' },
      { text: 'Werkt niets meer? Houd de aan-uitknop 10 seconden ingedrukt', note: 'Zet de computer daarna weer aan. Vraagt de browser om de vorige pagina’s te herstellen? Klik niet op ‘Herstellen’.' },
      { text: 'Hebt u gebeld en iemand toegang gegeven, of bankgegevens genoemd?', note: `Zet de computer uit en bel meteen Fraudstop: ${NUMBERS.fraudstop.value}.`, tel: NUMBERS.fraudstop.tel },
    ],
  },
  {
    id: 'kwijt',
    label: 'Mijn gsm, portefeuille of identiteitskaart is kwijt of gestolen',
    actions: [
      { text: `Bankkaart erbij? Bel Fraudstop: ${NUMBERS.fraudstop.value}`, note: `Zij blokkeren uw kaarten. Dag en nacht. Vanuit het buitenland: ${NUMBERS.fraudstop.abroad}.`, tel: NUMBERS.fraudstop.tel },
      { text: `Identiteitskaart erbij? Bel DOC STOP: ${NUMBERS.docstop.value}`, note: `Gratis, dag en nacht. Lukt het niet, of bent u in het buitenland: ${NUMBERS.docstop.abroad}.`, tel: NUMBERS.docstop.tel },
      { text: 'Gsm kwijt? Laat uw simkaart blokkeren', note: 'Bel uw provider met een andere telefoon. Neemt er ’s avonds of in het weekend niemand op? Kijk dan of het ook kan op de website van uw provider.', providers: true },
      { text: 'Blokkeer ook itsme, en zoek uw gsm', note: 'itsme blokkeert u op my.itsme.be/nl/block. Uw gsm zoekt u via icloud.com/find (iPhone) of google.com/android/find (Android).' },
      { text: 'Gestolen? Doe aangifte bij de politie', note: 'Vraag het nummer van uw aangifte (pv-nummer). Uw bank en verzekeraar vragen daarnaar.' },
    ],
  },
];
