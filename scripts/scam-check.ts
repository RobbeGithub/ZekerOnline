/**
 * Run: npm run check:scam. Guards "Is dit oplichting?":
 * 1. every sender is complete, its real addresses are recognised, and its fake example is not;
 * 2. real and false messages get the right answer;
 * 3. nothing the check can say calls a message safe or real.
 */
import { analyse, findLinks, findNumbers, imitates, isFreemail, mainPart, officialName, type FindingKind, type Level } from '../src/scam';
import { OTHER_OFFICIAL, SENDERS, SENDER_BY_ID, SENDER_GROUPS } from '../src/content/senders';
import { BANKS } from '../src/content/banks';
import { MISSIONS } from '../src/content/missions';
import { flat } from '../src/content/types';
import { PROVIDERS, providerTel } from '../src/content/providers';

let fail = 0;
let count = 0;
const texts: string[] = [];
const check = (ok: boolean, what: string) => {
  count++;
  if (!ok) {
    fail++;
    console.log(`FAIL ${what}`);
  }
};

/* 1. The list of senders */
check(new Set(SENDERS.map((s) => s.id)).size === SENDERS.length, 'sender ids are unique');
for (const s of SENDERS) {
  check(s.show.every((x) => s.sites.includes(x)), `${s.id}: shown addresses are in the official list`);
  for (const site of s.sites) {
    check(/^[a-z0-9.-]+$/.test(site) && !site.startsWith('www.'), `${s.id}: ${site} is written without www and capitals`);
    check(officialName(site)?.sender?.id === s.id, `${s.id}: ${site} is recognised`);
    check(officialName(`login.${site}`)?.sender?.id === s.id, `${s.id}: login.${site} is recognised`);
    // The classic trick: the real address in front, someone else's address behind it.
    const trick = `${site}.controle-online.com`;
    check(officialName(trick) === null, `${s.id}: ${trick} is not official`);
    check(!officialName(`x${site}`)?.sender, `${s.id}: x${site} is not theirs`);
  }
  check(officialName(s.fake) === null, `${s.id}: fake example ${s.fake} is not official`);
  check(imitates(s.fake, [s])?.sender.id === s.id, `${s.id}: fake example ${s.fake} is seen as an imitation (got ${imitates(s.fake, [s])?.sender.id})`);
  check(!s.bankId || BANKS.some((b) => b.id === s.bankId), `${s.id}: bank ${s.bankId} exists`);
  check(SENDER_GROUPS.some((g) => g.senders.includes(s.id)) || s.id === 'itsme', `${s.id}: can be chosen in a group`);
  texts.push(s.never ?? '', s.call ?? '', s.open);
}
for (const b of BANKS.filter((x) => x.callCheck)) {
  check(Boolean(b.app) && SENDERS.some((s) => s.bankId === b.id), `${b.id}: the check of a call needs an app and a call screen`);
  texts.push(b.callCheck!.ready, ...b.callCheck!.steps);
}
for (const g of SENDER_GROUPS) for (const id of g.senders) check(Boolean(SENDER_BY_ID[id]), `group ${g.id}: sender ${id} exists`);
// Banks whose web address we haven't seen at the source yet (TESTING.md). The others are in the tap list, or at least recognised.
const NO_ADDRESS = ['bankdekremer'];
for (const b of BANKS) check(SENDERS.some((s) => s.bankId === b.id) || OTHER_OFFICIAL.some((o) => o.name === b.name) !== NO_ADDRESS.includes(b.id), `bank ${b.id} has a known address`);

/* The mobile providers: numbers that can be dialled, and the same address as in the scam check. */
for (const p of PROVIDERS) {
  check(/^0[\d ]{8,13}$/.test(p.lost) && /^(0800\d{5}|\+32\d{8,9})$/.test(providerTel(p.lost)), `provider ${p.id}: number ${p.lost} -> ${providerTel(p.lost)}`);
  check(!p.lost.startsWith('0800') || Boolean(p.abroad) || p.id === 'hey', `provider ${p.id}: an 0800 number needs one for abroad`);
  check(!p.abroad || /^\+32 [\d ]+$/.test(p.abroad), `provider ${p.id}: number from abroad`);
  const s = SENDER_BY_ID[p.id];
  check(!s || s.sites.includes(p.site), `provider ${p.id}: same address as the sender`);
  check(analyse(p.site).level !== 'bad', `provider ${p.id}: its own address isn't called a scam`);
}
check(PROVIDERS.map((p) => p.name.toLowerCase()).join() === PROVIDERS.map((p) => p.name.toLowerCase()).sort().join(), 'providers in alphabetical order');

/* Ordinary addresses with a sender's name in them by accident, or as an ordinary word. Never "dit lijkt sterk op oplichting" (0.28.2). */
const ORDINARY = `restaurant-michelangelo.be pizzeriamichelangelo.be fortissimo.be tennisvlaanderen.be uitinvlaanderen.be wonenvlaanderen.be tv-vlaanderen.be
  artsen-vlaanderen.be sport.vlaanderen lokalepolitie.be politieacademie.nl politie.nl politiek.be interpolis.nl kwaliteitsmerk.be klokkengieter.be argentaan.be
  boetedoening.be bespaarbelastingen.be tweedehandsauto.be tweedehandskleding.be flevopost.nl webpost.be code-postal.be kettingmail.be introductie.be selfintroduction.com
  windowscentral.com raamdecoratie-windows.be produitsmenagers.be thelancet.com my.gov.au google.fr google.nl ing.nl paypal.nl dhl.be dhl.de triodos.nl cbc.ca
  cm-gemeente.be crn.com boost.be intro.be email.be positie.be lumineus.be enige.be vintedge.com`.split(/\s+/);
for (const h of ORDINARY) {
  check(analyse(h).level !== 'bad', `ordinary address ${h} is not called a scam`);
  check(analyse(`Kijk eens op https://www.${h}/nl, dat vind ik mooi.`).level !== 'bad', `ordinary address ${h} in an ordinary message`);
  texts.push(...analyse(h).findings.flatMap((f) => [f.title, f.text]));
}
// A club or a local service that names itself.
for (const t of ['Tennis Vlaanderen: schrijf u in op https://www.tennisvlaanderen.be', 'De politie zoekt vrijwilligers: https://www.politieacademie.nl', 'Politie: open dag op zaterdag, zie lokalepolitie.be'])
  check(analyse(t).level === 'bad' ? /^Politie:/.test(t) : true, `ordinary message: ${t}`);

/* The usual imitations of each name must still be seen, also when only the address is pasted. */
const PLAIN_WORDS = 'politie europol interpol vlaanderen boete verkeersboete verkeersboetes belastingen tweedehands windows messenger cm helan itsme engie luminus mygov minfin gmail fortis'.split(' ');
for (const s of SENDERS.filter((x) => !x.common))
  for (const w of s.words.map((x) => x.replace(/[ -]/g, ''))) {
    const plainWord = PLAIN_WORDS.includes(w);
    const alone = [`${w}-aanmelden.com`, `mijn-${w}.info`, `${w}.be.controle-online.com`, `veilig.${w}.controle-online.com`];
    const stuck = w.length >= 5 ? [`${w}aanmelden.com`, `mijn${w}.info`, `my${w}login.com`] : [];
    for (const h of alone) {
      const r = analyse(h);
      check(r.sender !== undefined && (r.level === 'bad' || plainWord), `imitation ${h} is seen, got ${r.level} ${r.sender?.id}`);
      check(analyse(`${s.name.replace(/^de /, '')}: uw account wordt geblokkeerd. Bevestig binnen 24 uur via ${h}`).level === 'bad', `imitation ${h} in a message`);
    }
    for (const h of stuck) {
      if (!plainWord) check(analyse(h).level === 'bad', `imitation ${h} is seen`);
      check(analyse(`Uw account wordt geblokkeerd. Bevestig binnen 24 uur via https://${h}`).level === 'bad', `imitation ${h} in a message`);
    }
  }
for (const h of ['pay.pal.com-help.info', 'pay-pal-login.com', 'be1fius.com', 'belfiuss.com', 'mybpostcolis.com', 'bnpfortisweb.com', 'netfIix.com', 'argentacontrole.com', 'app-ing-klant.com'])
  check(analyse(h).level !== 'none' && analyse(h).findings.some((f) => f.kind === 'lookalike'), `imitation ${h} is seen`);

/* 2. Messages */
type Case = [text: string, level: Level, kinds: FindingKind[], sender?: string];
const CASES: Case[] = [
  // False
  ['bpost: uw pakket wacht. Betaal vandaag nog € 1,99 via bpost-pakket-info.com', 'bad', ['lookalike', 'signal'], 'bpost'],
  ['Uw itsme-account verloopt vandaag. Activeer opnieuw: https://itsme-verlengen.be/login', 'bad', ['lookalike', 'signal'], 'itsme'],
  ['https://kbc.be.mijn-controle.com/aanmelden', 'bad', ['lookalike'], 'kbc'],
  ['https://www.kbc.be@evil-site.com/login', 'bad', ['hidden']],
  ['KBC: uw kaart is geblokkeerd. Ga naar https://kaart-activeren.info/be', 'bad', ['mismatch', 'signal'], 'kbc'],
  ['ING: bevestig uw gegevens op ing-bevestigen.com', 'bad', ['lookalike'], 'ing'],
  ['b3lfius.be', 'bad', ['lookalike'], 'belfius'],
  ['Belfus: log in op belfus.be', 'careful', ['lookalike'], 'belfius'],
  ['Belfius: log in op belfus.be', 'bad', ['lookalike'], 'belfius'],
  ['paypa1.com', 'bad', ['lookalike'], 'paypal'],
  ['rnypension.be', 'bad', ['lookalike'], 'pensioen'],
  ['Hallo mama, mijn gsm is kapot, dit is mijn nieuw nummer. Stuur je me een berichtje op +44 7911 123456?', 'bad', ['signal', 'number-foreign']],
  ['Dag papa, dit is mijn nieuwe nummer', 'bad', ['signal']],
  ['U hebt nog een openstaande boete. Betaal binnen 24 uur: https://bit.ly/3xYzAb', 'bad', ['short', 'signal'], 'boete'],
  ['U hebt een iPhone gewonnen! Klik hier: http://win-nu.xyz/be', 'bad', ['unknown-link', 'signal']],
  ['FOD Financiën: u hebt recht op een terugbetaling van 278,35 euro. Vraag ze aan via myminfin-terugbetaling.be', 'bad', ['lookalike', 'signal'], 'belastingen'],
  ['Van: info@minfin.fgov.be. Uw belastingen zijn onbetaald.', 'bad', ['lookalike'], 'belastingen'],
  ['Van: bpost.klantendienst@gmail.com. Uw pakje van bpost staat klaar.', 'bad', ['freemail'], 'bpost'],
  ['Van: noreply@bpost-info.com', 'bad', ['lookalike'], 'bpost'],
  ['Goedemiddag, Microsoft hier. Installeer AnyDesk, uw computer wordt geblokkeerd.', 'bad', ['signal'], 'microsoft'],
  ['Zeg dit tegen niemand, ook niet tegen uw bank.', 'bad', ['signal']],
  ['Netflix: your account is suspended. https://192.168.13.4/pay', 'bad', ['hidden', 'signal'], 'netflix'],
  ['https://xn--bpst-5qa.be/pakje', 'bad', ['hidden']],
  ['Orange: betaal uw factuur op orange-betaling.com', 'bad', ['lookalike'], 'orange'],
  ['KBC\nUw kaartlezer vervalt. Vernieuw hier: https://sites.google.com/view/kbc-kaartlezer', 'bad', ['platform', 'signal'], 'kbc'],

  ['Hier de fraudedienst. Zet uw geld nu over naar een veilige rekening.', 'bad', ['signal']],
  ['Uw kaart is gekopieerd. Een collega komt ze vanavond ophalen.', 'bad', ['signal']],
  ['Uw bankkaart vervalt vandaag. Verleng ze hier: kaart-verlengen.be', 'bad', ['unknown-link', 'signal']],

  ['itsme: uw account is geblokkeerd. Heractiveer via https://t.co/abc', 'bad', ['short', 'signal'], 'itsme'],
  ['[Belfius] Nieuwe aanmelding op uw account. Was u dit niet? Bel onmiddellijk 0800 12 345', 'bad', ['number-unknown', 'signal'], 'belfius'],
  ['Ik heb een video van u opgenomen met uw webcam. Betaal 500 euro in bitcoin of ik stuur de beelden naar al uw contacten.', 'bad', ['signal']],
  ['Votre colis bpost est en attente. Payez 2,99€ : bpost-colis.info/be', 'bad', ['lookalike', 'signal'], 'bpost'],
  ['ｋｂｃ-controle．com', 'bad', ['lookalike'], 'kbc'],
  ['https://кbc.be', 'bad', ['hidden']],

  // Real addresses: never "bad" for the address alone, but always careful
  ['Uw pakje is onderweg. Volg het op https://track.bpost.cloud/btr/web/#/search?itemCode=323212345678', 'careful', ['official'], 'bpost'],
  ['www.kbc.be', 'careful', ['official'], 'kbc'],
  ['KBCBRUSSELS.BE', 'careful', ['official'], 'kbc'],
  ['Er staat een nieuw document in uw eBox. Meld u aan op myebox.be.', 'careful', ['official'], 'ebox'],
  ['Meer info op https://financien.belgium.be/nl', 'careful', ['official'], 'belastingen'],
  ['https://www.sfpd.fgov.be/nl', 'careful', ['official']],
  ['Van: info@mail.telenet.be. Uw factuur van Telenet staat klaar.', 'careful', ['official'], 'telenet'],
  // Addresses that the organisations list themselves (0.28.1): kbc.be, cbc.be and facebook.com/help/1634546593478660
  ['Van: info@mail-kbc.be. KBC: er staat een document voor u klaar.', 'careful', ['official'], 'kbc'],
  ['Van: info@kbcmail.be. KBC: er staat een document voor u klaar.', 'careful', ['official'], 'kbc'],
  ['Van: info@cbcmail.be. CBC: er staat een document voor u klaar.', 'careful', ['official'], 'cbc'],
  ['Van: security@global.metamail.com. Facebook: nieuwe aanmelding.', 'careful', ['official'], 'meta'],
  ['Microsoft-account: nieuwe aanmelding. account-security-noreply@accountprotection.microsoft.com', 'careful', ['official'], 'microsoft'],
  ['https://www.europabank.be/nl', 'careful', ['official']],
  ['https://www.cph.be/', 'careful', ['official']],

  // Mailboxes that anyone, or any customer, can have (0.28.1): never "an address of" the company
  ['Van: microsoft.beveiliging@live.com. Uw Microsoft-account wordt geblokkeerd.', 'bad', ['freemail'], 'microsoft'],
  ['Van: microsoft.beveiliging@live.com. Beste klant van Microsoft', 'bad', ['freemail'], 'microsoft'],
  ['Van: apple.hulp@icloud.com. Uw Apple-account wordt geblokkeerd.', 'bad', ['freemail'], 'apple'],
  ['Van: klantendienst@telenet.be. Uw factuur van Telenet staat klaar.', 'careful', ['freemail'], 'telenet'],
  ['Van: klantendienst@telenet.be. Uw Telenet-abonnement wordt afgesloten. Betaal binnen 24 uur.', 'bad', ['freemail'], 'telenet'],
  ['Van: facturen@proximus.be. Uw factuur van Proximus staat klaar.', 'careful', ['freemail'], 'proximus'],
  // Only the address pasted
  ['belfius.klantendienst@gmail.com', 'careful', ['freemail'], 'belfius'],
  ['microsoftbeveiliging@live.com', 'careful', ['freemail'], 'microsoft'],
  ['apple.support@icloud.com', 'careful', ['freemail'], 'apple'],
  ['michelangelo@gmail.com', 'none', []],
  ['jan.peeters@live.com', 'none', []],
  ['jan.vdk@gmail.com', 'none', []],
  ['Mail me gerust op an.janssens@proximus.be', 'none', []],

  // Ordinary messages that name a sender, a price or a number: careful at most
  ['Beste klant, we hebben uw betaling van € 49,95 ontvangen. Uw bestelling wordt morgen geleverd door bpost. Volg ze op https://www.coolblue.be/bestelling/123', 'careful', ['mismatch', 'signal'], 'bpost'],
  ['Uw Proximus-factuur van € 65,20 staat klaar in MyProximus: https://www.proximus.be/myproximus', 'careful', ['official', 'signal'], 'proximus'],
  ['Herinnering: afspraak bij dr. Peeters op 23/12 om 14.30 u. Kunt u niet komen? Bel 016 12 34 56.', 'careful', ['number-unknown']],
  ['Kijk eens, de politie zoekt getuigen: https://www.vrt.be/vrtnws/nl/2026/12/20/getuigen/', 'careful', ['mismatch'], 'politie'],
  ['Jullie zijn welkom op zondag 27.12 vanaf 14.00 uur. Breng een taart mee!', 'none', []],
  ['Oma, ik kom morgen langs met de kinderen. Kusjes', 'none', []],
  ['De foto’s van het feest staan online voor de hele familie', 'none', []],
  ['Uw afspraak bij CM moet u uiterlijk maandag bevestigen op 016 12 34 56.', 'careful', ['number-unknown'], 'cm'],
  ['Ik ben mijn gsm vergeten, bel me op het werk', 'none', []],
  ['De nieuwe tv is 120 CM breed en kost 899 euro', 'careful', ['signal']],

  // Unknown: say so, no accusation
  ['Zaterdag feest bij ons! Schrijf je in op https://www.voetbalclub-wijgmaal.be/feest', 'careful', ['unknown-link']],
  ['orange-county.com', 'careful', ['unknown-link']],
  ['engine.com', 'careful', ['unknown-link']],
  ['De klok van de post.be', 'careful', ['unknown-link']],
  ['https://forms.gle/abcd1234', 'careful', ['platform']],
  ['https://wa.me/32470123456', 'careful', ['platform']],
  ['123456 is uw WhatsApp-code. Geef deze code aan niemand door.', 'careful', ['signal'], 'whatsapp'],

  // Numbers
  ['016 43 20 00', 'careful', ['number-known']],
  ['+32 16/43.20.00', 'careful', ['number-known']],
  ['0032 2 762 60 00', 'careful', ['number-known']],
  ['078 170 170', 'careful', ['number-known']],
  ['1700', 'careful', ['number-known']],
  ['0470 12 34 56', 'careful', ['number-unknown']],
  ['0903 12 345', 'careful', ['number-paid']],
  ['+234 803 123 4567', 'careful', ['number-foreign']],

  // Nothing to say
  ['Dag Jan, tot morgen om 10 uur aan het station. Groetjes, An', 'none', []],
  ['Bedankt voor het lekkere eten.De kinderen vonden het fijn.', 'none', []],
  ['We zien elkaar in de base camp, met een orange juice', 'none', []],
  ['', 'none', []],
];
for (const [text, level, kinds, sender] of CASES) {
  const r = analyse(text);
  const got = [...new Set(r.findings.map((f) => f.kind))];
  const ok = r.level === level && kinds.every((k) => got.includes(k)) && (kinds.length > 0 || got.length === 0) && (!sender || r.sender?.id === sender);
  // A mailbox that anyone can have is never called an address of the company.
  for (const l of findLinks(text)) if (l.mail && isFreemail(l.host)) check(!r.findings.some((f) => f.kind === 'official' && f.title.endsWith(l.host)), `${l.host} is a free mailbox, not an official sender`);
  check(ok, `${JSON.stringify(text.slice(0, 70))} want ${level} [${kinds}] ${sender ?? ''} got ${r.level} [${got}] ${r.sender?.id ?? ''}`);
  texts.push(...r.findings.flatMap((f) => [f.title, f.text]));
}

// The practice messages in the missions: what we teach as a scam must never look fine here.
for (const m of MISSIONS)
  for (const st of m.steps)
    for (const b of flat([...st.blocks, ...(st.ios ?? []), ...(st.android ?? []), ...Object.values(st.byChoice ?? {}).flat()]))
      if (b.type === 'example') {
        const r = analyse(`${b.from}\n${b.message}`);
        const links = findLinks(b.message);
        if (b.answer === 'scam' && links.some((l) => !officialName(l.host))) check(r.level === 'bad', `practice message in ${m.id} (scam, with a link): ${b.message.slice(0, 80)} -> ${r.level}`);
        if (b.answer === 'scam') check(r.level !== 'none' || m.id === 'delen', `practice message in ${m.id} (scam): nothing found in ${b.message.slice(0, 80)}`);
        if (b.answer === 'real') check(r.level !== 'bad', `practice message in ${m.id} (real): ${b.message.slice(0, 80)} -> ${r.level} ${r.findings.filter((f) => f.level === 'bad').map((f) => f.title)}`);
        console.log(`info ${m.id.padEnd(14)} ${b.answer.padEnd(5)} -> ${r.level.padEnd(8)} ${b.message.slice(0, 70).replace(/\n/g, ' ')}`);
      }

/* Small parts */
check(mainPart('kbc.be.mijn-controle.com') === 'mijn-controle.com', 'mainPart: the last two parts count');
check(mainPart('login.shop.co.uk') === 'shop.co.uk', 'mainPart: co.uk');
check(findNumbers('Rekening BE68 5390 0754 7034, bedrag 1.250,00 euro').length === 0, 'account number and amount are not phone numbers');
check(findNumbers('Uw pakje 323212345678901234567890 is er').length === 0, 'parcel number is not a phone number');
check(findNumbers('Bel 016 43 20 00 of 0470/12.34.56').length === 2, 'two phone numbers in one message');

/* 3. Never "safe" */
const FORBIDDEN = /\b(is|lijkt|zijn) (wel |zeker |waarschijnlijk |helemaal )?(veilig|betrouwbaar|echt|in orde|oké|ok)\b|geen gevaar|geen oplichting|gerust (tikken|openen|antwoorden)/i;
for (const t of new Set(texts)) check(!FORBIDDEN.test(t), `text sounds like "safe": ${t}`);

console.log(`${count - fail}/${count} passed, ${SENDERS.length} senders, ${SENDERS.reduce((n, s) => n + s.sites.length, 0)} addresses`);
if (fail) process.exit(1);
