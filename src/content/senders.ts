/**
 * Senders that scammers often imitate, with their real web addresses.
 * Used by "Is dit oplichting?": the tap flow (who does the message seem to come from?) and the paste box.
 *
 * RULE: only add an address that you found on the organisation's own website or an official source.
 * A missing address gives a false alarm with harmless advice; a wrong address would call a scam site real.
 *
 * Checked 22 December 2026:
 * - on the organisation's own pages: kbc.be, kbcbrussels.be, bnpparibasfortis.be/.com, fintro.be, hellobank.be, belfius.be,
 *   beobank.be, crelan.be, keytradebank.be, triodos.be, vdk.be, bpost.be, bpost.cloud, postnl.be/.nl, dhl.com, dpdhl.com,
 *   dhl-news.com, dhl.de, dhl.fr, dhlecommerce.be/.nl, dhlparcel.nl, dpd.com, dpd.nl, gls-group.com/.eu, itsme-id.com, itsme.be,
 *   minfin.fed.be, fin.belgium.be, myebox.be, vlaanderen.be, politie.be, police.be, cm.be, helan.be, proximus.be/.com,
 *   telenet.be, orange.be, base.be, fluvius.be, netflix.com, paypal.com, vinted.com, bancontact.com, payconiq.be/.com;
 * - in warnings by Safeonweb or another official source: argenta.be, justonweb.be, mypension.be, cardstop.be, engie.be;
 * Checked 26 December 2026, on the organisation's own pages (myminfin.be on belgium.be, mygov.be on news.belgium.be): cbc.be, cbcmail.be,
 *   mail-cbc.be, kbcmail.be, mail-kbc.be, mm.kbcam.be, ing.be, luminus.be, keytradebank.com, 2dehands.be, myminfin.be, mygov.be,
 *   microsoft.com, apple.com, icloud.com, facebook.com, instagram.com, facebookmail.com, meta.com, fb.com, metamail.com.
 * NOT yet checked at the source (well known; the list is claude/to-confirm.md in the Project): vinted.be, ing.com, live.com, office.com,
 *   google.com, google.be, youtube.com.
 * Luminus lets people pay on pay.pom.be, app.pom.be and confirm.pom.be. Left out on purpose: POM isn't Luminus, and the advice is harmless.
 * Mailboxes of customers (telenet.be, proximus.be, icloud.com, live.com) are handled in src/scam.ts: they're never proof of the sender.
 */
export interface Sender {
  id: string;
  /** Fits in a sentence: "een bericht van …", "is niet van …". */
  name: string;
  /** In the list of choices, when that reads better than `name`. */
  label?: string;
  /** Official domains, without www. Subdomains count too (track.bpost.cloud). */
  sites: string[];
  /** The address (or two) to show in large letters. Must be in `sites`. */
  show: string[];
  /** An invented fake address, to show the difference. */
  fake: string;
  /** Words that point to this sender in an address or a message. Lowercase, no accents. */
  words: string[];
  /** The words are also everyday words: only count them when the message itself names the sender. */
  common?: boolean;
  /** How to open it yourself: completes "Open zelf …". */
  open: string;
  /** Something this sender never does. Only with a source, see the comments. */
  never?: string;
  /** Extra line for a phone call. */
  call?: string;
  /** Number to call yourself, when it isn't a bank from BANKS. */
  tel?: { label: string; value: string; tel: string };
  /** Bank in content/banks.ts: the fraud line comes from there. */
  bankId?: string;
}

export interface SenderGroup {
  id: string;
  label: string;
  hint: string;
  /** Question above the list of senders. */
  ask: string;
  senders: string[];
  /** Label of the last choice in the list. */
  other: string;
}

const BANK_NEVER = 'Een bank vraagt nooit uw pincode of de codes van uw kaartlezer. Niet in een bericht en niet aan de telefoon.';

const bank = (id: string, name: string, sites: string[], fake: string, words: string[], extra: Partial<Sender> = {}): Sender => ({
  id,
  name,
  bankId: id,
  sites,
  show: [sites[0]],
  fake,
  words,
  open: `de app van ${name}, of typ zelf ${sites[0]} in`,
  never: BANK_NEVER,
  ...extra,
});

export const SENDERS: Sender[] = [
  bank('argenta', 'Argenta', ['argenta.be'], 'argenta-controle.com', ['argenta']),
  bank('belfius', 'Belfius', ['belfius.be'], 'belfius-aanmelden.com', ['belfius']),
  bank('beobank', 'Beobank', ['beobank.be'], 'beobank-klanten.com', ['beobank']),
  bank('bnp', 'BNP Paribas Fortis', ['bnpparibasfortis.be', 'bnpparibasfortis.com'], 'fortis-klantendienst.com', ['bnp', 'bnpparibas', 'bnpfortis', 'fortis']),
  bank('cbc', 'CBC', ['cbc.be', 'cbcmail.be', 'mail-cbc.be'], 'cbc-controle.com', ['cbc']),
  bank('crelan', 'Crelan', ['crelan.be'], 'mijn-crelan.com', ['crelan', 'mycrelan']),
  bank('fintro', 'Fintro', ['fintro.be'], 'fintro-online.com', ['fintro']),
  bank('hello', 'Hello bank!', ['hellobank.be'], 'hellobank-login.com', ['hellobank', 'hello bank']),
  bank('ing', 'ING', ['ing.be', 'ing.com'], 'ing-bevestigen.com', ['ing']),
  // Mail addresses: kbc.be, "Hoe weet ik of een e-mail écht van KBC komt?"
  bank('kbc', 'KBC', ['kbc.be', 'kbcbrussels.be', 'kbcmail.be', 'mail-kbc.be', 'mm.kbcam.be'], 'kbc-beveiliging.com', ['kbc', 'kbcbrussels'], { show: ['kbc.be', 'kbcbrussels.be'] }),
  bank('keytrade', 'Keytrade Bank', ['keytradebank.be', 'keytradebank.com'], 'keytrade-klant.com', ['keytrade', 'keytradebank']),
  // Source: triodos.be, "Wij vragen je nooit om via een link in een sms of e-mail in te loggen."
  bank('triodos', 'Triodos', ['triodos.be'], 'triodos-bank-online.com', ['triodos'], {
    never: 'Triodos vraagt u nooit om u aan te melden via een link in een sms of e-mail.',
  }),
  bank('vdk', 'vdk bank', ['vdk.be'], 'vdk-onlinebanking.com', ['vdk', 'vdkbank']),
  {
    id: 'cardstop',
    name: 'Card Stop',
    sites: ['cardstop.be'],
    show: ['cardstop.be'],
    fake: 'card-stop-belgie.com',
    words: ['cardstop', 'card stop'],
    open: 'de app van uw bank',
    never: 'Card Stop vraagt nooit uw pincode of andere codes van uw bank.',
    tel: { label: 'Bel Card Stop zelf', value: '078 170 170', tel: '+3278170170' },
  },

  {
    id: 'bpost',
    name: 'bpost',
    sites: ['bpost.be', 'bpost.cloud'],
    show: ['bpost.be', 'bpost.cloud'],
    fake: 'bpost-pakket-info.com',
    words: ['bpost'],
    open: 'de app My bpost, of typ zelf bpost.be in. Zoek daar op het nummer van uw pakje',
    // Source: bpost.be, FAQ "I received a suspicious text message or email, allegedly from bpost".
    never: 'bpost vraagt nooit persoonlijke gegevens via e-mail of sms, en dreigt nooit met een deurwaarder.',
  },
  {
    id: 'postnl',
    name: 'PostNL',
    sites: ['postnl.be', 'postnl.nl'],
    show: ['postnl.be', 'postnl.nl'],
    fake: 'postnl-bezorging.com',
    words: ['postnl'],
    open: 'de app van PostNL, of typ zelf postnl.be in. Zoek daar op het nummer van uw pakje',
    // Source: postnl.be, "What to do in case of phishing?"
    never: 'PostNL vraagt nooit in een e-mail of sms om te betalen via een link.',
  },
  {
    id: 'dhl',
    name: 'DHL',
    sites: ['dhl.com', 'dhlecommerce.be', 'dhlecommerce.nl', 'dhlparcel.nl', 'dhl.nl', 'dhl.de', 'dhl.fr', 'dpdhl.com', 'dhl-news.com'],
    show: ['dhl.com', 'dhlecommerce.be'],
    fake: 'dhl-levering.info',
    words: ['dhl', 'dhlparcel', 'dhlecommerce'],
    open: 'de website van DHL: typ zelf dhl.com in. Zoek daar op het nummer van uw pakje',
  },
  {
    id: 'dpd',
    name: 'DPD',
    sites: ['dpd.com', 'dpd.nl'],
    show: ['dpd.com'],
    fake: 'dpd-pakje.info',
    words: ['dpd'],
    open: 'de website van DPD: typ zelf dpd.com in. Zoek daar op het nummer van uw pakje',
  },
  {
    id: 'gls',
    name: 'GLS',
    sites: ['gls-group.com', 'gls-group.eu'],
    show: ['gls-group.com'],
    fake: 'gls-pakket.info',
    words: ['gls'],
    open: 'de website van GLS: typ zelf gls-group.com in. Zoek daar op het nummer van uw pakje',
    // Source: gls-group.eu, safety advice.
    never: 'GLS vraagt nooit bankgegevens via e-mail of aan de telefoon.',
  },

  {
    id: 'belastingen',
    name: 'de FOD Financiën',
    label: 'De belastingen (FOD Financiën)',
    sites: ['myminfin.be', 'fin.belgium.be', 'financien.belgium.be', 'minfin.fed.be'],
    show: ['myminfin.be', 'fin.belgium.be'],
    fake: 'myminfin-terugbetaling.be',
    words: ['minfin', 'myminfin', 'fod financien', 'spf finances', 'belastingen', 'taxonweb'],
    open: 'de website van de belastingen: typ zelf myminfin.be in',
    // Source: news.belgium.be, 8 April 2026.
    never: 'Online betalen aan de FOD Financiën gaat via MyMinfin, of met een overschrijving naar een rekening die na BE en twee cijfers begint met 6792.',
  },
  {
    id: 'pensioen',
    name: 'de Pensioendienst',
    label: 'De Pensioendienst (mypension.be)',
    sites: ['mypension.be'],
    show: ['mypension.be'],
    fake: 'mypension-dossier.com',
    words: ['mypension', 'pensioendienst'],
    open: 'uw pensioendossier: typ zelf mypension.be in',
  },
  {
    id: 'boete',
    name: 'justitie (Just-on-web)',
    label: 'Een verkeersboete',
    sites: ['justonweb.be'],
    show: ['justonweb.be'],
    fake: 'boete-betalen-be.com',
    words: ['justonweb', 'just on web', 'just-on-web', 'verkeersboete', 'verkeersboetes', 'boete', 'fod justitie'],
    open: 'de website voor boetes: typ zelf justonweb.be in',
    // Source: Safeonweb warning about Just-on-web messages.
    never: 'De politie en justitie sturen nooit een sms of gewone e-mail om een boete te betalen. Ze geven ook geen korting.',
  },
  {
    id: 'politie',
    name: 'de politie',
    label: 'De politie',
    sites: ['politie.be', 'police.be'],
    show: ['politie.be'],
    fake: 'politie-dossier.com',
    words: ['politie', 'federale politie', 'europol', 'interpol'],
    open: 'de website van de politie: typ zelf politie.be in',
    call: 'De politie vraagt nooit om geld over te schrijven of om uw bankkaart mee te geven.',
    tel: { label: 'Bel de politie zelf', value: '101', tel: '101' },
  },
  {
    id: 'ebox',
    name: 'My eBox',
    label: 'My eBox (brieven van de overheid)',
    sites: ['myebox.be'],
    show: ['myebox.be'],
    fake: 'myebox-bericht.com',
    words: ['ebox', 'myebox'],
    open: 'uw digitale brievenbus: typ zelf myebox.be in',
  },
  {
    id: 'mygov',
    name: 'MyGov.be',
    sites: ['mygov.be'],
    show: ['mygov.be'],
    fake: 'mygov-activatie.be',
    words: ['mygov'],
    open: 'de app MyGov.be, of typ zelf mygov.be in',
  },
  {
    id: 'vlaanderen',
    name: 'de Vlaamse overheid',
    label: 'De Vlaamse overheid',
    sites: ['vlaanderen.be'],
    show: ['vlaanderen.be'],
    fake: 'premie-vlaanderen.com',
    words: ['vlaanderen', 'vlaamse overheid', 'burgerprofiel', 'groeipakket'],
    open: 'Mijn Burgerprofiel: typ zelf vlaanderen.be in',
    // Source: vlaanderen.be/phishing.
    never: 'De overheid vraagt nooit uw wachtwoord of bankgegevens via e-mail, sms of telefoon.',
  },

  {
    id: 'itsme',
    name: 'itsme',
    sites: ['itsme-id.com', 'itsme.be'],
    show: ['itsme-id.com', 'itsme.be'],
    fake: 'itsme-verlengen.be',
    words: ['itsme'],
    open: 'de app itsme op uw gsm',
    // Source: itsme-id.com, "Phishing, scams and itsme".
    never: 'itsme stuurt nooit een link om uw account opnieuw te activeren of uw gegevens bij te werken.',
    call: 'itsme belt u nooit om uw account opnieuw te activeren of om bankgegevens te vragen.',
  },

  {
    id: 'cm',
    name: 'CM',
    sites: ['cm.be'],
    show: ['cm.be'],
    fake: 'cm-terugbetaling.com',
    words: ['cm', 'christelijke mutualiteit'],
    open: 'de website van CM: typ zelf cm.be in',
    // Source: cm.be.
    never: 'CM vraagt nooit via e-mail om uw gegevens aan te passen.',
  },
  {
    id: 'helan',
    name: 'Helan',
    sites: ['helan.be'],
    show: ['helan.be'],
    fake: 'helan-terugbetaling.com',
    words: ['helan'],
    open: 'de website van Helan: typ zelf helan.be in',
  },

  {
    id: 'proximus',
    name: 'Proximus',
    sites: ['proximus.be', 'proximus.com'],
    show: ['proximus.be'],
    fake: 'proximus-factuur.com',
    words: ['proximus', 'myproximus'],
    open: 'de app van Proximus, of typ zelf proximus.be in',
  },
  {
    id: 'telenet',
    name: 'Telenet',
    sites: ['telenet.be'],
    show: ['telenet.be'],
    fake: 'telenet-factuur.com',
    words: ['telenet', 'mijntelenet'],
    open: 'de app van Telenet, of typ zelf telenet.be in',
  },
  {
    id: 'orange',
    name: 'Orange',
    sites: ['orange.be'],
    show: ['orange.be'],
    fake: 'orange-betaling.com',
    words: ['orange'],
    common: true,
    open: 'de app van Orange, of typ zelf orange.be in',
  },
  {
    id: 'base',
    name: 'BASE',
    sites: ['base.be'],
    show: ['base.be'],
    fake: 'base-herladen.com',
    words: ['base'],
    common: true,
    open: 'de app van BASE, of typ zelf base.be in',
  },
  {
    id: 'engie',
    name: 'Engie',
    sites: ['engie.be'],
    show: ['engie.be'],
    fake: 'engie-premie.com',
    words: ['engie'],
    open: 'de app van Engie, of typ zelf engie.be in',
  },
  {
    id: 'luminus',
    name: 'Luminus',
    sites: ['luminus.be'],
    show: ['luminus.be'],
    fake: 'luminus-voordeel.com',
    words: ['luminus'],
    open: 'de website van Luminus: typ zelf luminus.be in',
  },
  {
    id: 'fluvius',
    name: 'Fluvius',
    sites: ['fluvius.be'],
    show: ['fluvius.be'],
    fake: 'fluvius-meter.com',
    words: ['fluvius'],
    open: 'de website van Fluvius: typ zelf fluvius.be in',
  },

  {
    id: 'microsoft',
    name: 'Microsoft',
    sites: ['microsoft.com', 'live.com', 'office.com'],
    show: ['microsoft.com'],
    fake: 'microsoft-beveiliging.com',
    words: ['microsoft', 'windows', 'office365'],
    open: 'de website van Microsoft: typ zelf account.microsoft.com in',
    call: 'Microsoft belt nooit zelf om te zeggen dat uw computer besmet is.',
  },
  {
    id: 'apple',
    name: 'Apple',
    sites: ['apple.com', 'icloud.com'],
    show: ['apple.com', 'icloud.com'],
    fake: 'apple-account-nl.com',
    words: ['apple', 'icloud', 'appleid'],
    common: true,
    open: 'de app Instellingen op uw iPhone, en tik bovenaan op uw naam',
  },
  {
    id: 'google',
    name: 'Google',
    sites: ['google.com', 'google.be', 'youtube.com'],
    show: ['google.com'],
    fake: 'google-accounts-be.com',
    words: ['google', 'gmail'],
    open: 'de website van Google: typ zelf myaccount.google.com in',
  },
  {
    id: 'meta',
    name: 'Facebook of Instagram',
    sites: ['facebook.com', 'instagram.com', 'facebookmail.com', 'meta.com', 'fb.com', 'metamail.com'],
    show: ['facebook.com', 'instagram.com'],
    fake: 'facebook-helpdesk.com',
    words: ['facebook', 'instagram', 'messenger'],
    open: 'de app Facebook of Instagram op uw gsm',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    sites: ['whatsapp.com'],
    show: ['whatsapp.com'],
    fake: 'whatsapp-bevestigen.com',
    words: ['whatsapp'],
    open: 'de app WhatsApp op uw gsm',
  },
  {
    id: 'netflix',
    name: 'Netflix',
    sites: ['netflix.com'],
    show: ['netflix.com'],
    fake: 'netflix-betaling.com',
    words: ['netflix'],
    open: 'de app van Netflix, of typ zelf netflix.com in',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    sites: ['paypal.com'],
    show: ['paypal.com'],
    fake: 'paypal-controle.com',
    words: ['paypal'],
    open: 'de app van PayPal, of typ zelf paypal.com in',
  },
  {
    id: 'bancontact',
    name: 'Bancontact Pay (Payconiq)',
    sites: ['bancontact.com', 'payconiq.be', 'payconiq.com'],
    show: ['bancontact.com', 'payconiq.com'],
    fake: 'payconiq-wero.com',
    words: ['bancontact', 'payconiq'],
    open: 'de app Bancontact Pay op uw gsm',
  },
  {
    id: '2dehands',
    name: '2dehands',
    sites: ['2dehands.be'],
    show: ['2dehands.be'],
    fake: '2dehands-betaling.com',
    words: ['2dehands', 'tweedehands'],
    open: 'de app van 2dehands, of typ zelf 2dehands.be in',
  },
  {
    id: 'vinted',
    name: 'Vinted',
    sites: ['vinted.be', 'vinted.com'],
    show: ['vinted.be', 'vinted.com'],
    fake: 'vinted-betaling.com',
    words: ['vinted'],
    open: 'de app van Vinted op uw gsm',
  },
];

export const SENDER_BY_ID: Record<string, Sender> = Object.fromEntries(SENDERS.map((s) => [s.id, s]));

/** The first question: who does it seem to come from? Itsme is so often imitated that it has its own place. */
export const SENDER_GROUPS: SenderGroup[] = [
  {
    id: 'banken',
    label: 'Een bank of Card Stop',
    hint: 'KBC, Belfius, ING, BNP Paribas Fortis, Argenta …',
    ask: 'Welke bank?',
    senders: ['argenta', 'belfius', 'beobank', 'bnp', 'cardstop', 'cbc', 'crelan', 'fintro', 'hello', 'ing', 'kbc', 'keytrade', 'triodos', 'vdk'],
    other: 'Een andere bank',
  },
  {
    id: 'pakjes',
    label: 'Een pakjesdienst',
    hint: 'bpost, PostNL, DHL, DPD, GLS',
    ask: 'Welke pakjesdienst?',
    senders: ['bpost', 'postnl', 'dhl', 'dpd', 'gls'],
    other: 'Een andere pakjesdienst',
  },
  {
    id: 'overheid',
    label: 'De overheid of de politie',
    hint: 'Belastingen, pensioen, een boete, My eBox',
    ask: 'Welke dienst, of waarover gaat het?',
    senders: ['belastingen', 'pensioen', 'boete', 'politie', 'ebox', 'mygov', 'vlaanderen'],
    other: 'Een andere dienst',
  },
  {
    id: 'ziekenfonds',
    label: 'Mijn ziekenfonds',
    hint: 'CM, Helan, Solidaris …',
    ask: 'Welk ziekenfonds?',
    senders: ['cm', 'helan'],
    other: 'Solidaris of een ander ziekenfonds',
  },
  {
    id: 'thuis',
    label: 'Internet, gsm of energie',
    hint: 'Proximus, Telenet, Orange, Engie, Fluvius …',
    ask: 'Welk bedrijf?',
    senders: ['proximus', 'telenet', 'orange', 'base', 'engie', 'luminus', 'fluvius'],
    other: 'Een ander bedrijf',
  },
  {
    id: 'bedrijven',
    label: 'Een ander bekend bedrijf',
    hint: 'Microsoft, Netflix, PayPal, Facebook, Vinted …',
    ask: 'Welk bedrijf?',
    senders: ['microsoft', 'apple', 'google', 'meta', 'whatsapp', 'netflix', 'paypal', 'bancontact', '2dehands', 'vinted'],
    other: 'Een ander bedrijf',
  },
];

export const GROUP_BY_ID: Record<string, SenderGroup> = Object.fromEntries(SENDER_GROUPS.map((g) => [g.id, g]));

/** Official, but not in the tap list: only recognised in a pasted message. */
export const OTHER_OFFICIAL: { name: string; sites: string[] }[] = [
  { name: 'Safeonweb', sites: ['safeonweb.be'] },
  // Four smaller banks (24 December 2026): nagelmackers.be from its own pages, the others from the bank's own details in the App Store.
  { name: 'Nagelmackers', sites: ['nagelmackers.be'] },
  { name: 'Deutsche Bank', sites: ['deutschebank.be'] },
  { name: 'MeDirect', sites: ['medirect.be'] },
  { name: 'Bank Van Breda', sites: ['bankvanbreda.be'] },
  // On the banks' own pages, 26 December 2026.
  { name: 'CPH', sites: ['cph.be'] },
  { name: 'Europabank', sites: ['europabank.be'] },
  { name: 'de federale overheid', sites: ['belgium.be', 'fgov.be', 'fed.be'] },
];

/** The address of a bank's website, as people type it. */
export function bankSite(name: string, id: string): string | undefined {
  return SENDERS.find((s) => s.bankId === id)?.sites[0] ?? OTHER_OFFICIAL.find((o) => o.name === name)?.sites[0];
}

/** The FOD Financiën says that mail from this address is always false (fin.belgium.be). */
export const KNOWN_FALSE: Record<string, string> = { 'minfin.fgov.be': 'belastingen' };
