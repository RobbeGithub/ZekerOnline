import { NUMBERS } from './numbers';

export interface EmergencyAction {
  text: string;
  note?: string;
  tel?: string;
  mail?: string;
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

const noShame: EmergencyAction = {
  text: 'Schaam u niet',
  note: 'Dit overkomt elk jaar duizenden verstandige mensen. Vertel het aan iemand die u vertrouwt.',
};

export const SITUATIONS: Situation[] = [
  {
    id: 'geld',
    label: 'Ik heb geld overgeschreven of mijn bankgegevens gegeven',
    actions: [fraudstop, police, report, noShame],
  },
  {
    id: 'code',
    label: 'Ik gaf een code door, of tikte op “Ja” in itsme of mijn bankapp',
    actions: [fraudstop, police, noShame],
  },
  {
    id: 'overname',
    label: 'Iemand kreeg toegang tot mijn computer of gsm',
    actions: [
      { text: 'Zet het internet uit', note: 'Zet wifi en mobiele data uit, of zet uw gsm in vliegtuigmodus.' },
      { ...fraudstop, text: `Deed u bankzaken op dat toestel? Bel Fraudstop: ${NUMBERS.fraudstop.value}` },
      { text: 'Laat het toestel nakijken', note: 'Bel gratis 1700 voor een digibank in uw buurt, of vraag iemand die u vertrouwt.', tel: NUMBERS.digibank.tel },
      { text: 'Verander daarna uw wachtwoorden', note: 'Doe dat vanaf een ander toestel dat u vertrouwt.' },
    ],
  },
  {
    id: 'account',
    label: 'Ik kan niet meer in mijn e-mail of een account',
    actions: [
      { text: 'Ga naar de officiële hulppagina van de dienst', note: 'Typ het adres zelf in. Klik niet op links in berichten.' },
      { text: 'Waarschuw uw familie en vrienden', note: 'Oplichters kunnen uw account gebruiken om hen om geld te vragen.' },
      { ...fraudstop, text: `Hoort uw bank bij dat e-mailadres? Bel Fraudstop: ${NUMBERS.fraudstop.value}` },
      { text: 'Hulp nodig? Bel gratis 1700', note: 'Voor een digibank in uw buurt.', tel: NUMBERS.digibank.tel },
    ],
  },
  {
    id: 'link',
    label: 'Ik klikte op een link, maar deed verder niets',
    actions: [
      { text: 'Geen paniek', note: 'Alleen klikken is meestal niet erg. Sluit de pagina.' },
      { text: 'Typte u daar toch een wachtwoord, code of bankgegevens?', note: 'Kies dan hierboven wat past.' },
      report,
    ],
  },
  {
    id: 'besmet',
    label: 'Een scherm zegt dat mijn computer besmet of geblokkeerd is',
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
      { text: `Bankkaart erbij? Bel Fraudstop: ${NUMBERS.fraudstop.value}`, note: 'Zij blokkeren uw kaarten. Dag en nacht.', tel: NUMBERS.fraudstop.tel },
      { text: `Identiteitskaart erbij? Bel DOC STOP: ${NUMBERS.docstop.value}`, note: 'Gratis, dag en nacht. Lukt het niet: +32 2 518 21 23.', tel: NUMBERS.docstop.tel },
      { text: 'Gsm kwijt? Blokkeer uw simkaart en itsme', note: 'Bel uw provider vanaf een andere telefoon. Blokkeer itsme op my.itsme.be/nl/block. Zoek uw gsm via icloud.com/find of google.com/android/find.' },
      { text: 'Gestolen? Doe aangifte bij de politie', note: 'Vraag het nummer van uw aangifte (pv-nummer). Uw bank en verzekeraar vragen daarnaar.' },
    ],
  },
];
