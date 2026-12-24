/** Run: npm run check:search. Each query must find the expected item in the top 3 of its group. */
import { search } from '../src/search';

const CASES: [string, string][] = [
  ['mijn bank belt', 'mission:bank-nooit'],
  ['de bank belde mij', 'mission:bank-nooit'],
  ['gsm gestolen', 'situation:kwijt'],
  ['gsm gestolen', 'mission:toestel-kwijt'],
  ['sms over een pakje', 'mission:sms-oproepen'],
  ['bpost', 'mission:sms-oproepen'],
  ['wachtwoord vergeten', 'mission:email-wachtwoord'],
  ['wachtwoort', 'mission:email-wachtwoord'],
  ['whatsap', 'mission:whatsapp'],
  ['facebook gehackt', 'topic:familie'],
  ['nepaccount', 'topic:familie'],
  ['facebook gehackt', 'situation:account'],
  ['nieuwe gsm', 'mission:hoofdaccount'],
  ['nieuwe gsm', 'mission:back-up'],
  ['card stop', 'number:fraudstop'],
  ['identiteitskaart kwijt', 'number:docstop'],
  ['identiteitskaart kwijt', 'situation:kwijt'],
  ['virus op mijn computer', 'situation:besmet'],
  ['virus op mijn computer', 'mission:computer'],
  ['chatgpt', 'mission:ai-apps'],
  ['claude', 'mission:ai-apps'],
  ['itsme', 'mission:itsme'],
  ['2dehands', 'mission:tweedehands'],
  ['vinted', 'mission:tweedehands'],
  ['foto van mijn identiteitskaart', 'mission:foto-cloud'],
  ['bitcoin', 'topic:beleggen'],
  ['geldezel', 'topic:geldezel'],
  ['iemand dreigt met een foto', 'topic:chantage'],
  ['valse factuur', 'topic:bijlage'],
  ['datingsite', 'topic:liefde'],
  ['abonnement opzeggen', 'topic:webwinkel'],
  ['child focus', 'number:childfocus'],
  ['leren', 'screen:#/oefenen'],
  ['testament', 'mission:nalatenschap'],
  ['updates', 'mission:updates'],
  ['wifi wachtwoord', 'mission:wifi'],
  ['naam klopt niet bij overschrijving', 'mission:naamcheck'],
  ['geld overgeschreven', 'situation:geld'],
  ['wachtwoord ingevuld', 'situation:wachtwoord'],
  ['wachtwoord gegeven op valse website', 'situation:wachtwoord'],
  ['paswoord ingegeven', 'situation:wachtwoord'],
  ['tele-onthaal', 'number:teleonthaal'],
  ['vals nummer melden', 'mission:sms-oproepen'],
  ['kleinkind nieuw nummer', 'mission:oplichting'],
  ['phishing', 'mission:email-spam'],
  ['anydesk', 'mission:apps-opruimen'],
  ['anydesk', 'situation:overname'],
  ['simkaart', 'mission:gsm-nummer'],
  ['gegevens wissen', 'mission:gdpr'],
  ['airtag', 'mission:locatie'],
  ['1700', 'number:digibank'],
  ['vingerafdruk', 'mission:schermslot'],
  ['payconiq', 'mission:betaalapps'],
  ['is dit oplichting', 'screen:#/oplichting'],
  ['jaarlijkse controle', 'screen:#/controle'],
  ['herinnering', 'screen:#/controle'],
  ['letters groter', 'screen:#/tekst'],
  ['tekst te klein', 'screen:#/tekst'],
  ['belfius', 'screen:sender:belfius'],
  ['sms van bpost', 'screen:sender:bpost'],
  ['kbc belt mij', 'screen:sender:kbc'],
  ['netflix', 'screen:sender:netflix'],
  ['van wie is dit nummer', 'screen:#/oplichting/plakken'],
  ['link controleren', 'screen:#/oplichting/plakken'],
  ['verdacht bericht', 'screen:#/oplichting'],
  ['iemand volgt mij', 'screen:#/bekeken'],
  ['overzicht afdrukken', 'screen:#/overzicht'],
  ['op papier', 'screen:#/overzicht'],
  ['wat is al klaar', 'screen:#/overzicht'],
  ['ebox', 'mission:overheid'],
  ['mygov', 'mission:itsme'],
  ['wat is phishing', 'word:phishing'],
  ['wat betekent tweestapsverificatie', 'word:tweede-slot'],
  ['puk code', 'word:puk'],
  ['voortgang overzetten naar tablet', 'screen:#/overzetten'],
  ['digitale sleutel', 'mission:itsme'],
  ['qr code scannen', 'mission:itsme'],
  ['oefenen', 'screen:#/oefenen'],
  ['quiz', 'screen:#/oefenen'],
  ['hulp vragen', 'screen:#/vraaghulp'],
  ['ik zit vast', 'screen:#/vraaghulp'],
  ['mijn moeder helpen', 'screen:#/helpen'],
  ['hulp', 'screen:#/hulp'],
  ['Wachtwoord Vergéten', 'mission:email-wachtwoord'],
];

let fail = 0;
for (const [q, want] of CASES) {
  const r = search(q);
  const [kind, id] = want.split(/:(.*)/);
  const group = kind === 'situation' ? r.situations : kind === 'mission' ? r.missions : kind === 'topic' ? r.topics : kind === 'number' ? r.numbers : kind === 'word' ? r.words : r.screens;
  const pos = group.findIndex((h) => h.doc.id === id);
  const ok = pos >= 0 && pos < 3;
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${q.padEnd(36)} ${want.padEnd(28)} got: ${group.slice(0, 3).map((h) => h.doc.id).join(', ') || '(none)'}${r.urgent ? '  [urgent]' : ''}`);
}
for (const q of ['xyzzy', 'de het een', 'gegevens wissen']) {
  const r = search(q);
  console.log(`info ${q.padEnd(36)} total ${r.total} urgent ${r.urgent}`);
}
console.log(`${CASES.length - fail}/${CASES.length} passed`);
if (fail) process.exit(1);
