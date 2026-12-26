/**
 * Looks at a pasted message, link or phone number and says what stands out.
 * Everything happens on the device: nothing is stored, nothing is sent, no website is contacted.
 *
 * It NEVER says that something is safe or real. An official address only means that the address is right:
 * the advice stays "open it yourself". `npm run check:scam` guards this.
 *
 * No regex lookbehind here (iOS 15).
 */
import { BANKS, toTel } from './content/banks';
import { NUMBERS } from './content/numbers';
import { KNOWN_FALSE, OTHER_OFFICIAL, SENDERS, SENDER_BY_ID, type Sender } from './content/senders';

export type Level = 'bad' | 'careful' | 'none';

export type FindingKind =
  | 'lookalike'
  | 'mismatch'
  | 'official'
  | 'short'
  | 'platform'
  | 'unknown-link'
  | 'hidden'
  | 'freemail'
  | 'number-known'
  | 'number-paid'
  | 'number-foreign'
  | 'number-unknown'
  | 'signal';

export interface Finding {
  kind: FindingKind;
  level: 'bad' | 'careful';
  title: string;
  text: string;
}

export interface Analysis {
  level: Level;
  findings: Finding[];
  /** The sender the message names or imitates, if we know it. */
  sender?: Sender;
  /** Someone claims to be family with a new number: the advice is to call the old number. */
  family: boolean;
}

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/* ---------- Links ---------- */

/** Endings we accept for an address without https:// and without a slash, so "morgen.Betaal" isn't seen as a website. */
const BARE_TLDS = new Set(
  'be nl com net org info biz eu fr de lu uk io co me app online site shop xyz top click link live icu cc ru cn tk ml ga cf gq vip club store support help page dev cloud world website space fun today services center digital email sbs cfd bond buzz pro mobi ly gd at to us ch es it pl cz in'.split(' '),
);

const SHORTENERS = new Set(
  'bit.ly tinyurl.com t.co is.gd v.gd cutt.ly rb.gy rebrand.ly ow.ly buff.ly shorturl.at s.id t.ly tiny.cc goo.gl qrco.de me-qr.com lnkd.in linktr.ee urlz.fr u.to bl.ink shorturl.asia n9.cl l.ead.me kutt.it dub.sh tny.im surl.li'.split(' '),
);

/** Places where anyone can put a page or start a chat: the address says nothing about who is behind it. */
const PLATFORMS = [
  'sites.google.com', 'docs.google.com', 'forms.gle', 'drive.google.com', 'storage.googleapis.com', 'forms.office.com', '1drv.ms', 'onedrive.live.com',
  'sharepoint.com', 'web.app', 'firebaseapp.com', 'github.io', 'gitlab.io', 'vercel.app', 'netlify.app', 'pages.dev', 'workers.dev', 'r2.dev',
  'core.windows.net', 'weebly.com', 'wixsite.com', 'webflow.io', 'blogspot.com', 'wordpress.com', 'godaddysites.com', 'duckdns.org', 'ngrok.io', 'ngrok-free.app',
  'myshopify.com', 'jotform.com', 'typeform.com', 'telegra.ph',
];

/** Links that open a chat with someone. */
const CHATS = new Set(['wa.me', 't.me', 'm.me', 'chat.whatsapp.com', 'api.whatsapp.com']);

/** Mailboxes that anyone, or any customer, can have: the address says nothing about who writes. */
const FREEMAIL = new Set(
  'gmail.com googlemail.com outlook.com outlook.be hotmail.com hotmail.be hotmail.nl hotmail.fr live.com live.be live.nl live.fr msn.com yahoo.com yahoo.fr icloud.com me.com mac.com proton.me protonmail.com gmx.com mail.com telenet.be proximus.be skynet.be belgacom.net'.split(' '),
);

/** The company may use these itself too, so a message from there isn't false for that reason alone. Microsoft writes from microsoft.com, not from live.com. */
const SHARED_MAIL = new Set(['telenet.be', 'proximus.be', 'icloud.com']);

export const isFreemail = (host: string) => FREEMAIL.has(host);

/** Country endings with two parts, for showing the part that counts. */
const TWO_PART = new Set('co.uk org.uk com.au com.br co.nz co.za com.tr co.in com.cn co.jp com.mx com.pl com.ua'.split(' '));

export interface FoundLink {
  /** As written in the message. */
  raw: string;
  /** The server name, lowercase, without www. */
  host: string;
  mail: boolean;
  /** "https://kbc.be@evil.com": the part before @ is a disguise. */
  disguised: boolean;
}

const under = (host: string, site: string) => host === site || host.endsWith(`.${site}`);

/** The part of an address that says whose website it is: "kbc.be.controle.com" -> "controle.com". */
export function mainPart(host: string): string {
  const parts = host.split('.');
  if (parts.length <= 2 || /^[\d.]+$/.test(host)) return host;
  const two = parts.slice(-2).join('.');
  return TWO_PART.has(two) ? parts.slice(-3).join('.') : two;
}

export function findLinks(text: string): FoundLink[] {
  const out: FoundLink[] = [];
  const add = (raw: string, host: string, mail: boolean, disguised = false) => {
    const h = host.toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
    if (!out.some((l) => l.host === h && l.mail === mail)) out.push({ raw, host: h, mail, disguised });
  };
  // Full links first; take them out so their parts aren't found twice.
  let rest = text.replace(/\bhttps?:\/\/[^\s<>"“”„]+/gi, (m) => {
    const raw = m.replace(/[).,;:!?’'\]]+$/, '');
    const afterScheme = raw.replace(/^https?:\/\//i, '');
    const authority = afterScheme.split(/[/?#]/)[0];
    const at = authority.lastIndexOf('@');
    const host = (at >= 0 ? authority.slice(at + 1) : authority).replace(/:\d+$/, '');
    if (host.includes('.')) add(raw, host, false, at >= 0);
    return ' ';
  });
  rest = rest.replace(/[\p{L}\p{N}._%+-]{1,64}@((?:[\p{L}\p{N}-]{1,63}\.){1,8}[\p{L}]{2,24})/giu, (m, host: string) => {
    add(m, host, true);
    return ' ';
  });
  const bare = /((?:[\p{L}\p{N}][\p{L}\p{N}-]{0,62}\.){1,8})([\p{L}]{2,24})(\/[^\s<>"“”„]*)?(?![\p{L}\p{N}])/giu;
  for (let m = bare.exec(rest); m; m = bare.exec(rest)) {
    const [whole, front, tld, path] = m;
    const www = /^www\./i.test(front);
    // "Dank u.De" is a missing space, not a website: a real ending is written in one case.
    if (tld !== tld.toLowerCase() && tld !== tld.toUpperCase()) continue;
    if (!www && !path && !BARE_TLDS.has(tld.toLowerCase())) continue;
    if (!www && !path && front.length < 3) continue;
    add(whole.replace(/[).,;:!?’'\]]+$/, ''), front + tld, false);
  }
  return out;
}

/* ---------- Which sender does an address imitate? ---------- */

/** Undo the usual tricks: zero for o, one for l, rn for m. */
const unmask = (s: string) => s.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/5/g, 's').replace(/rn/g, 'm').replace(/vv/g, 'w');

/** One letter more, less, different or swapped. */
function nearly(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (a.length === b.length) {
    if (a.slice(i + 1) === b.slice(i + 1)) return true;
    return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

/** Real words and companies that are one letter away from a sender. */
const NOT_A_TYPO = new Set('engine minted printed vented hinted helen melan luminous post epost postal google goggle argent telnet corelan intro'.split(' '));

/**
 * Ordinary words that are also the name of a sender. Clubs, shops and local services use them too: tennisvlaanderen.be, lokalepolitie.be.
 * They only count when they stand on their own (politie-dossier.com), and then only as "careful".
 */
const EVERYDAY = new Set('politie europol interpol vlaanderen boete verkeersboete verkeersboetes belastingen tweedehands windows messenger cm'.split(' '));

/** Names that also turn up in other words and names: kwaliteitsmerk, klokkengieter, Michelangelo. Stuck to something else, they only count as "careful". */
const SOFT = new Set('helan itsme engie luminus mygov minfin gmail fortis'.split(' '));

/** Words with a sender's name in them by accident: argentaan, fortissimo, introduction. */
const ACCIDENT = /argenta(?:an|ir|r)|fortissi|vintedge|fintro[dv]/g;

/** "ing.nl", "google.fr": a company often owns its own name in other countries. Not said of .info, .xyz and so on. */
const COUNTRY = new Set('be nl fr de lu com eu uk ie es it at ch pt dk se pl ca us co.uk com.au com.br com.tr'.split(' '));

export function officialName(host: string): { name: string; sender?: Sender } | null {
  if (KNOWN_FALSE[host]) return null;
  const s = SENDERS.find((x) => x.sites.some((site) => under(host, site)));
  if (s) return { name: s.name, sender: s };
  const o = OTHER_OFFICIAL.find((x) => x.sites.some((site) => under(host, site)));
  return o ? { name: o.name } : null;
}

/**
 * How much an address looks like a sender's:
 * - sure: the name itself is in it (belfius-aanmelden.com);
 * - maybe: the name is in it, but it also turns up in ordinary addresses;
 * - word: only an ordinary word such as "politie" is in it;
 * - typo: one letter differs.
 */
export interface Likeness {
  sender: Sender;
  how: 'sure' | 'maybe' | 'word' | 'typo';
}

type Word = { s: Sender; w: string };

/** The names of the senders, the longest first: "kbcbrussels" before "kbc". Everyday words such as "orange" only when the message names the sender. */
const nameWords = (named: Sender[]): Word[] =>
  SENDERS.filter((s) => !s.common || named.includes(s))
    .flatMap((s) => s.words.map((w) => ({ s, w: w.replace(/[ -]/g, '') })))
    .sort((a, b) => b.w.length - a.w.length);

/** Is this name in one part of an address (the text between two dots)? */
function nameIn(label: string, words: Word[]): Likeness | null {
  const clean = label.replace(ACCIDENT, '_');
  const pieces = clean.split('-').filter(Boolean);
  const glued = clean.replace(/-/g, '');
  let maybe: Likeness | null = null;
  for (const { s, w } of words) {
    const alone = [...pieces, glued];
    // Only longer names: "crn" is not "cm", and "gl5" is not "gls".
    const disguised = w.length >= 5 && alone.some((p) => p !== w && unmask(p) === w);
    if (disguised) return { sender: s, how: 'sure' };
    if (alone.includes(w)) {
      if (!EVERYDAY.has(w)) return { sender: s, how: 'sure' };
      maybe ??= { sender: s, how: 'word' };
      continue;
    }
    if (w.length < 5 || EVERYDAY.has(w)) continue;
    // Stuck to other letters. Five letters turn up by accident too easily (webpost): only at the start, or after "mijn" or "my".
    const start = alone.some((p) => [p, unmask(p)].some((x) => x.replace(/^(?:mijn|my)(?=...)/, '').startsWith(w) || x.startsWith(w)));
    const inside = alone.some((p) => p.includes(w) || unmask(p).includes(w));
    if (SOFT.has(w)) {
      if (start) maybe ??= { sender: s, how: 'maybe' };
    } else if (start || (inside && w.length > 5)) {
      return { sender: s, how: 'sure' };
    } else if (alone.some((p) => p.endsWith(w))) {
      maybe ??= { sender: s, how: 'maybe' };
    }
  }
  return maybe;
}

export function imitates(host: string, named: Sender[]): Likeness | null {
  if (KNOWN_FALSE[host]) return { sender: SENDER_BY_ID[KNOWN_FALSE[host]], how: 'sure' };
  const words = nameWords(named);
  // Without the ending: "flevopost.nl" isn't PostNL, and "sport.vlaanderen" has its own ending.
  const parts = host.split('.');
  const end = parts.length > 2 && TWO_PART.has(parts.slice(-2).join('.')) ? parts.slice(-2).join('.') : parts[parts.length - 1];
  const labels = parts.slice(0, parts.length - end.split('.').length);
  const main = labels[labels.length - 1] ?? '';

  const own = COUNTRY.has(end) ? words.find(({ w }) => w === main) : undefined;
  if (own) return { sender: own.s, how: EVERYDAY.has(own.w) ? 'word' : 'maybe' };

  const found = labels.map((l) => nameIn(l, words)).filter((x): x is Likeness => x !== null);
  const best = found.find((x) => x.how === 'sure') ?? found[0];
  if (best) return best;
  // "pay.pal.com-help.info": a name cut in two by a dot.
  const cut = words.find(({ w }) => w.length > 5 && !EVERYDAY.has(w) && !SOFT.has(w) && labels.some((l, i) => i + 1 < labels.length && l + labels[i + 1] === w));
  if (cut) return { sender: cut.s, how: 'sure' };

  // One letter different. If the message doesn't name the sender, only for longer names that aren't also ordinary words: "intro" and "boost" are fine.
  const pieces = labels.flatMap((l) => l.split('-'));
  for (const { s, w } of words) {
    if (w.length < 5) continue;
    if (!named.includes(s) && (w.length < 6 || EVERYDAY.has(w) || SOFT.has(w))) continue;
    if (pieces.some((p) => p.length >= 5 && !NOT_A_TYPO.has(p) && nearly(p, w))) return { sender: s, how: 'typo' };
  }
  return null;
}

/** "belfius.klantendienst@gmail.com" -> Belfius. Only names of five letters or more: "jan.vdk@gmail.com" is just Jan. */
function senderInMailbox(address: string): Sender | undefined {
  const label = plain(address.split('@')[0]).replace(/[^a-z0-9]+/g, '-');
  const words = nameWords(SENDERS).filter(({ s, w }) => w.length >= 5 && (!s.common || label.split('-').includes(w)));
  return nameIn(label, words)?.sender;
}

/** Senders named in the text itself, outside the links, in order of appearance. */
export function namedSenders(text: string): Sender[] {
  const t = ` ${plain(text).replace(/[^a-z0-9]+/g, ' ')} `;
  return SENDERS.map((s) => {
    const at = s.words.map((w) => t.indexOf(` ${w.replace(/-/g, ' ')} `)).filter((i) => i >= 0);
    // "ING", "BASE" and "Orange" are also ordinary letters or words: only count them when written as a name.
    if (at.length && ['ing', 'base', 'cm'].includes(s.id) && !new RegExp(`(^|[^\\p{L}])${s.id.toUpperCase()}([^\\p{L}]|$)`, 'u').test(text)) return null;
    if (at.length && ['orange', 'apple'].includes(s.id) && !/(Orange|Apple|iCloud|ORANGE|APPLE)/.test(text)) return null;
    return at.length ? { s, at: Math.min(...at) } : null;
  })
    .filter((x): x is { s: Sender; at: number } => x !== null)
    .sort((a, b) => a.at - b.at)
    .map((x) => x.s);
}

/* ---------- Phone numbers ---------- */

const SHORT_NUMBERS: Record<string, string> = Object.fromEntries(
  Object.values(NUMBERS)
    .filter((n) => 'tel' in n && n.tel.length <= 4)
    .map((n) => [(n as { tel: string }).tel, n.label]),
);

/** "0032 16 43 20 00", "+32 16/43.20.00" and "016 43 20 00" -> "+3216432000" */
export function normalNumber(raw: string): string {
  return toTel(raw.replace(/\(0\)/g, ''));
}

const KNOWN_NUMBERS: { tel: string; owner: string; bank: boolean }[] = [
  ...BANKS.flatMap((b) => [b.fraud, b.outside].filter((x): x is string => Boolean(x)).map((n) => ({ tel: toTel(n), owner: b.name, bank: true }))),
  { tel: toTel(NUMBERS.fraudstop.value), owner: 'Fraudstop en Card Stop', bank: false },
  { tel: toTel(NUMBERS.docstop.value), owner: 'DOC STOP', bank: false },
];

export function findNumbers(text: string): string[] {
  const whole = text.trim();
  if (SHORT_NUMBERS[whole]) return [whole];
  const clean = text
    // Links, account numbers and amounts are not phone numbers.
    .replace(/\bhttps?:\/\/\S+/gi, ' ')
    .replace(/\b[A-Z]{2}\s?\d{2}(?:\s?\d{4}){2,7}(?:\s?\d{1,4})?\b/gi, ' ')
    .replace(/(€\s?\d[\d., ]{0,14}|\d[\d.,]{0,14}\s?(?:€|euro))/gi, ' ');
  const out: string[] = [];
  const re = /(^|[^\d+])((?:\+|00)\d(?:[ ()./-]{0,2}\d){7,13}|0\d(?:[ ./-]{0,2}\d){7,8})(?!\d)/g;
  for (let m = re.exec(clean); m; m = re.exec(clean)) {
    const raw = m[2].trim();
    const n = normalNumber(raw);
    // A Belgian number has 8 digits (fixed line) or 9 digits (mobile) after +32.
    if (n.startsWith('+32') && (n.length < 11 || n.length > 12)) continue;
    if (!out.includes(raw)) out.push(raw);
    re.lastIndex = m.index + m[0].length;
  }
  return out;
}

function numberFinding(raw: string): Finding {
  if (SHORT_NUMBERS[raw]) {
    return { kind: 'number-known', level: 'careful', title: `${raw} is het nummer van: ${SHORT_NUMBERS[raw]}`, text: 'Bel het nummer altijd zelf. Belt iemand u met dit nummer op uw scherm, dan kan dat nagemaakt zijn.' };
  }
  const n = normalNumber(raw);
  const known = KNOWN_NUMBERS.filter((k) => k.tel === n);
  if (known.length) {
    // CBC and KBC share one line, Fintro and BNP too.
    const owners = [...new Set(known.map((k) => k.owner))].join(' en ');
    return {
      kind: 'number-known',
      level: 'careful',
      title: known[0].bank ? `${raw} is de fraudelijn van ${owners}` : `${raw} is het nummer van ${owners}`,
      text: 'Pas op: oplichters kunnen precies dit nummer op uw scherm laten verschijnen als ze u bellen. Hang op, wacht een minuut en bel het nummer dan zelf.',
    };
  }
  if (/^\+3290\d/.test(n)) {
    return { kind: 'number-paid', level: 'careful', title: `${raw} is een betaalnummer`, text: 'Bellen naar een 090-nummer kost veel geld per minuut of per oproep. Bel niet terug.' };
  }
  if (!n.startsWith('+32') && n.startsWith('+')) {
    return { kind: 'number-foreign', level: 'careful', title: `${raw} is een buitenlands nummer`, text: 'Verwacht u geen oproep uit het buitenland? Neem niet op en bel niet terug.' };
  }
  return {
    kind: 'number-unknown',
    level: 'careful',
    title: `${raw} kennen we niet`,
    text: 'Dat zegt niet of het nummer echt of vals is. Kent u het nummer zelf ook niet? Bel er dan niet naar. Zoek zelf het nummer op van wie u wilt bereiken.',
  };
}

/* ---------- Words that should ring a bell ---------- */

interface Signal {
  id: string;
  re: RegExp;
  title: string;
  text: string;
}

/** Matched on the text without accents, in lowercase. Dutch first, a few French and English words too. */
const SIGNALS: Signal[] = [
  {
    id: 'family',
    re: /(nieuwe? (?:gsm-?|telefoon-?)?nummer|(?:gsm|telefoon) is (?:stuk|kapot|gevallen|gestolen)|ander nummer|(?:hallo|hoi|dag|hey) (?:mama|papa|mam|pap|oma|opa)\b|nouveau numero)/,
    title: 'Iemand zegt een nieuw nummer te hebben',
    text: 'Dat is een bekende truc. Bel uw familielid op het nummer dat al in uw contacten staat.',
  },
  {
    id: 'secret',
    re: /((?:vertel|zeg|bespreek)[^.!?]{0,30}(?:niemand|niet aan|niet tegen)|(?:hou|houd)[^.!?]{0,12} geheim)/,
    title: 'U mag er met niemand over praten',
    text: 'Dat vraagt alleen een oplichter. Vertel het juist wel aan iemand die u vertrouwt.',
  },
  {
    id: 'move-money',
    re: /(veilige rekening|geld (?:veilig|in veiligheid)|reserverekening|kluisrekening)/,
    title: 'U moet uw geld ‘veilig’ zetten',
    text: 'Dat is altijd oplichting. Een bank laat u nooit geld overschrijven om het te beschermen.',
  },
  {
    id: 'pickup',
    re: /(kaart[^.!?]{0,60}(?:ophalen|afhalen|meegeven|koerier|doorknippen|opsturen)|(?:koerier|collega|medewerker)[^.!?]{0,40}(?:ophalen|afhalen|haalt|langs))/,
    title: 'Iemand wil uw bankkaart ophalen',
    text: 'Dat doet geen enkele bank. Geef uw kaart nooit mee, ook niet als ze doorgeknipt is.',
  },
  {
    id: 'blackmail',
    re: /((?:video|filmpje|beelden|foto.?s|opname)[^.!?]{0,60}(?:naar|bij|aan) (?:al |alle |heel )?(?:uw|je|jouw) (?:contacten|vrienden|familie|collega)|(?:video|filmpje|beelden|foto.?s|opname)[^.!?]{0,30}verspreid|(?:webcam|camera)[^.!?]{0,40}(?:opgenomen|gefilmd)|(?:opgenomen|gefilmd)[^.!?]{0,40}(?:webcam|camera))/,
    title: 'Iemand dreigt beelden van u te verspreiden',
    text: 'Betaal niet en antwoord niet. Zulke berichten gaan naar duizenden mensen tegelijk. Vertel het aan iemand die u vertrouwt, of aan de politie.',
  },
  {
    id: 'app',
    re: /(anydesk|teamviewer|quicksupport|rustdesk|installeer|installeren|download (?:de|deze|onze) app|\.apk\b)/,
    title: 'U moet een app installeren',
    text: 'Doe dat niet. Met zo’n app kan een oplichter meekijken op uw gsm of computer.',
  },
  {
    id: 'code',
    re: /(pincode|kaartlezer|(?:beveiligings|verificatie|bevestigings|toegangs|sms-?|itsme-?)code|\bcodes?\b|wachtwoord|kaartnummer|kaartgegevens|bankkaart|inloggegevens|bankgegevens|rekeninggegevens|mot de passe|password)/,
    title: 'Het gaat over uw bankkaart, een code of een wachtwoord',
    text: 'Geef codes en kaartgegevens aan niemand door, en vul ze niet in via een link in een bericht.',
  },
  {
    id: 'confirm',
    re: /((?:bevestig|goedkeur|keur)[^.!?]{0,50}(?:itsme|bankapp)|(?:itsme|bankapp)[^!?]{0,60}(?:bevestig|goedkeur|keur))/,
    title: 'U moet iets bevestigen in itsme of uw bankapp',
    text: 'Bevestig alleen wat u zelf, op dat moment, gestart hebt.',
  },
  {
    id: 'qr',
    re: /qr-?\s?code/,
    title: 'U moet een QR-code scannen',
    text: 'Scan alleen een QR-code op een website die u zelf geopend hebt.',
  },
  {
    id: 'data',
    re: /(meisjesnaam|geboortedatum|rijksregisternummer|identiteitskaart|identiteit (?:te )?(?:bevestigen|controleren)|gegevens (?:bij te werken|bijwerken|te controleren|controleren|te bevestigen|bevestigen|aan te passen)|(?:bevestig|controleer|vul) uw gegevens)/,
    title: 'U moet persoonlijke gegevens geven',
    text: 'Geef ze niet via een bericht. Oplichters gebruiken ze om zich voor te doen als u.',
  },
  {
    id: 'haste',
    re: /(vandaag nog|dringend|binnen (?:de |het )?(?:\d+ |een )?(?:uur|uren|dagen|minuten)|onmiddellijk|zo snel mogelijk|laatste (?:herinnering|kans|waarschuwing|aanmaning|oproep)|vervalt|verloopt|verstrijkt|urgent|uiterlijk|immediatement|within \d+ hours)/,
    title: 'U moet snel iets doen',
    text: 'Haast is een alarmsignaal. U hebt altijd de tijd om eerst zelf na te kijken.',
  },
  {
    id: 'threat',
    re: /(geblokkeerd|blokkeren|afgesloten|afsluiten|opgeschort|geschorst|deurwaarder|gerechtelijk|beslag|vervolging|gedeactiveerd|bloque|suspended|blocked)/,
    title: 'Het bericht dreigt met iets',
    text: 'Oplichters maken u bang, zodat u niet rustig nadenkt.',
  },
  {
    id: 'money',
    re: /(\bbetaal\b|\bbetalen\b|betaling|betaallink|betaalverzoek|overschrijven|overmaken|\bstort\b|storten|openstaand|onbetaald|€\s?\d(?:[\d.,]{0,14}\d)?|\d[\d.,]{0,14}\s?(?:€|euro\b)|€|bitcoin|douanekosten|invoerkosten|verzendkosten|\bgeld\b|\bpayer\b|\bpayment\b)/,
    title: 'Het gaat over geld',
    text: 'Betaal nooit via een link in een bericht. Kijk zelf na of u echt iets moet betalen.',
  },
  {
    id: 'gain',
    re: /(gewonnen|terugbetaling|teruggave|terugkrijgen|tegoed|cadeaubon|\bprijs\b|\bpremie\b|\bkorting\b|remboursement|refund|\bwinner\b)/,
    title: 'U krijgt zogezegd geld, een prijs of korting',
    text: 'Zo proberen oplichters u te laten tikken. Kijk zelf na op de echte website of het klopt.',
  },
  {
    id: 'login',
    re: /(inloggen|\blog in\b|aanmelden|meld u aan|(?:klik|tik) (?:hier|op)|via deze link|cliquez|click here)/,
    title: 'U moet op iets tikken of u ergens aanmelden',
    text: 'Doe dat nooit via een bericht. Open de website of app zelf.',
  },
];

/** The words as written in the message, to show why. */
function matchedWords(text: string, re: RegExp): string | null {
  // Same length as the original for ordinary Dutch text, so the position can be reused.
  const p = plain(text);
  const m = re.exec(p);
  if (!m) return null;
  const word = p.length === text.length ? text.slice(m.index, m.index + m[0].length) : m[0];
  return word.replace(/\s+/g, ' ').trim();
}

/* ---------- Everything together ---------- */

export function analyse(input: string): Analysis {
  // Full-width letters look like ordinary ones; NFKC turns them into ordinary ones. Very long input is cut off to stay fast.
  const text = input.slice(0, 20000).normalize('NFKC').replace(/[\u200b-\u200d\ufeff\u00ad]/g, '').trim();
  if (!text) return { level: 'none', findings: [], family: false };

  const links = findLinks(text);
  const outside = links.reduce((t, l) => t.split(l.raw).join(' '), text);
  const named = namedSenders(outside);
  const signals = SIGNALS.map((s) => ({ s, word: matchedWords(outside, s.re) })).filter((x): x is { s: Signal; word: string } => x.word !== null);
  const has = (id: string) => signals.some((x) => x.s.id === id);
  const STRONG = new Set(['family', 'secret', 'move-money', 'pickup']);
  const pressure = has('haste') || has('threat') || has('code') || has('money') || has('gain') || has('app');

  // Money alone isn't enough: an ordinary order confirmation names bpost and a payment too.
  const pushy = has('haste') || has('threat') || has('code') || has('gain') || has('app');

  // The message presents itself as this sender: "KBC: …", "Van: bpost", "Uw itsme …". With an ordinary word only as a name in front: "Politie: …", not "De politie zoekt …".
  const begin = plain(outside).trim();
  const claims = `${begin.replace(/[^a-z0-9]+/g, ' ').trim()} `;
  const upFront = (s: Sender) =>
    s.words.some((w) =>
      EVERYDAY.has(w)
        ? new RegExp(`^(?:van:? |from:? |de )?${w}\\s*(?::|\\n|$)`).test(begin)
        : new RegExp(`^(?:van |from |de |uw |hier )?${w.replace(/-/g, ' ')} `).test(claims),
    );

  const findings: Finding[] = [];
  let sender: Sender | undefined;

  for (const l of links) {
    const what = l.mail ? 'e-mailadres' : 'link';
    const main = mainPart(l.host);
    if (l.disguised) {
      findings.push({ kind: 'hidden', level: 'bad', title: `De link verbergt waar hij naartoe gaat: ${main}`, text: 'Vooraan staat een bekend adres, maar alleen het stuk na het apenstaartje (@) telt.' });
      continue;
    }
    if (l.mail && FREEMAIL.has(l.host)) {
      const who = named[0] ?? senderInMailbox(l.raw);
      if (who) {
        sender ??= who;
        findings.push(
          SHARED_MAIL.has(l.host) && who.sites.includes(l.host)
            ? { kind: 'freemail', level: pushy ? 'bad' : 'careful', title: `Ook gewone mensen hebben een e-mailadres dat eindigt op ${l.host}`, text: `Zo’n adres bewijst dus niet dat het bericht van ${who.name} komt.` }
            : {
                kind: 'freemail',
                // Only the name in the address, no message: "wandelclub.vlaanderen@gmail.com" can be an ordinary club.
                level: named.length || pushy ? 'bad' : 'careful',
                title: `Het e-mailadres is geen bekend adres van ${who.name}`,
                text: `${l.raw} is een gewoon privéadres. Iedereen kan zo’n adres maken.`,
              },
        );
      }
      continue;
    }
    if (!l.mail && SHORTENERS.has(l.host)) {
      findings.push({ kind: 'short', level: 'careful', title: `De link is ingekort: ${l.host}`, text: 'U kunt niet zien naar welke website hij gaat. Tik er niet op.' });
      continue;
    }
    if (!l.mail && CHATS.has(l.host)) {
      findings.push({ kind: 'platform', level: 'careful', title: `De link opent een chat: ${l.host}`, text: 'U ziet niet met wie u dan praat. Een bank, de overheid of een pakjesdienst vraagt dat niet.' });
      continue;
    }
    if (!l.mail && PLATFORMS.some((p) => under(l.host, p))) {
      findings.push({ kind: 'platform', level: 'careful', title: `Iedereen kan een pagina maken op ${PLATFORMS.find((p) => under(l.host, p))}`, text: 'Het adres zegt dus niet wie erachter zit. Een bank, de overheid of een pakjesdienst gebruikt zo’n adres niet.' });
      continue;
    }
    const official = officialName(l.host);
    if (official) {
      sender ??= official.sender;
      findings.push({
        kind: 'official',
        level: 'careful',
        title: `${l.mail ? 'Het e-mailadres' : 'De link'} is een adres van ${official.name}: ${l.host}`,
        text: l.mail
          ? 'Dat bewijst nog niets: oplichters kunnen de afzender van een e-mail namaken.'
          : 'Tik er toch niet op. Open de website of app liever zelf: dan weet u zeker dat u op de juiste plek bent.',
      });
      continue;
    }
    const like = imitates(l.host, named);
    if (like) {
      sender = like.sender;
      const real = like.sender.show.join(' of ');
      const said = named.includes(like.sender);
      // "Politie" in both the message and the address says little: then the message must also present itself as the police, or push.
      const bad = { sure: true, maybe: said || pushy, word: upFront(like.sender) || pushy, typo: said }[like.how];
      findings.push({
        kind: 'lookalike',
        level: bad ? 'bad' : 'careful',
        title: `${l.mail ? 'Het e-mailadres' : 'De link'} is geen bekend adres van ${like.sender.name}`,
        text: `In het bericht staat ${l.host}. ${bad || like.how === 'typo' ? `Het lijkt erop, maar het echte adres is ${real}.` : `Het adres dat wij kennen, is ${real}.`}`,
      });
      continue;
    }
    if (/^[\d.]+$/.test(l.host) || /xn--/.test(l.host) || /[^\u0000-\u007f]/.test(l.host)) {
      findings.push({ kind: 'hidden', level: 'bad', title: `De link heeft een vreemd adres: ${l.host}`, text: 'Een echte organisatie gebruikt geen adres met alleen cijfers of met vreemde tekens.' });
      continue;
    }
    if (named.length) {
      const s = named[0];
      sender ??= s;
      findings.push({
        kind: 'mismatch',
        level: upFront(s) || pushy ? 'bad' : 'careful',
        title: `${l.mail ? 'Het e-mailadres' : 'De link'} is geen bekend adres van ${s.name}`,
        text: `Het bericht noemt ${s.name}, maar in het bericht staat het ${l.mail ? 'e-mailadres' : 'adres'} ${l.host}. Het echte adres is ${s.show.join(' of ')}.`,
      });
      continue;
    }
    findings.push({
      kind: 'unknown-link',
      level: 'careful',
      title: `We kennen ${l.mail ? 'dit e-mailadres' : 'deze link'} niet: ${l.host}`,
      text: `Dat zegt niet of ${what === 'link' ? 'de link' : 'het e-mailadres'} echt of vals is. Kent u de website zelf ook niet? Tik er dan niet op.`,
    });
  }

  for (const n of findNumbers(outside)) findings.push(numberFinding(n));

  for (const { s, word } of signals) {
    findings.push({ kind: 'signal', level: STRONG.has(s.id) ? 'bad' : 'careful', title: s.title, text: `In het bericht staat: ‘${word}’. ${s.text}` });
  }

  sender ??= named[0];

  // Nothing is certainly false, but the usual ingredients come together.
  const blindLink = findings.some((f) => ['unknown-link', 'short', 'platform', 'hidden'].includes(f.kind));
  const blindNumber = findings.some((f) => ['number-unknown', 'number-foreign', 'number-paid'].includes(f.kind));
  const namesBank = named.some((s) => s.bankId || s.id === 'cardstop' || s.id === 'itsme');
  const combined =
    (blindLink && (has('money') || has('code') || has('data') || has('gain') || named.length > 0) && (has('haste') || has('threat') || has('gain'))) ||
    (blindLink && has('haste') && has('threat')) ||
    (blindNumber && namesBank && (has('haste') || has('threat') || has('code'))) ||
    (has('blackmail') && (has('money') || has('haste') || has('threat')));
  const level: Level = findings.some((f) => f.level === 'bad') || combined || (has('app') && pressure && /anydesk|teamviewer|quicksupport|rustdesk/.test(plain(outside)))
    ? 'bad'
    : findings.length
      ? 'careful'
      : 'none';

  // Worst first; links and numbers before words.
  findings.sort((a, b) => Number(b.level === 'bad') - Number(a.level === 'bad'));
  return { level, findings, sender, family: has('family') };
}
