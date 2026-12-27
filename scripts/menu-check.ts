/** Run: npm run check:menus. The drawn menus: every drawing says exactly what the menu path in the text says. */
import { MISSIONS } from '../src/content/missions';
import { drawMenu, type DrawnMenu, type MenuLine, type MenuOptions } from '../src/menus';
import type { Block } from '../src/content/types';

let fail = 0;
let count = 0;
const check = (ok: boolean, what: string) => {
  count++;
  if (!ok) {
    fail++;
    console.log(`FAIL ${what}`);
  }
};
const one = (t: MenuLine) => `${t.gear ? '*' : ''}${t.label}${t.toggle ? `[${t.toggle}]` : ''}${t.look ? '[kijk]' : ''}${t.note ? `{${t.note}}` : ''}`;
const short = (d: DrawnMenu) => `${d.brand ?? ''}|${d.screens.map((s) => `${s.kind === 'list' || s.kind === 'home' ? '' : `${s.kind}:`}${s.heading ? `#${s.heading}# ` : ''}${s.tap.map(one).join(' / ')}`).join(' > ')}`;
const same = (items: string[], want: string[], options?: MenuOptions) => {
  const got = drawMenu(items, options).map(short);
  check(JSON.stringify(got) === JSON.stringify(want), `${items.join(' > ')}\n     got  ${got.join('\n          ')}\n     want ${want.join('\n          ')}`);
};

/* 1. How texts become drawings */
same(['Instellingen', 'Algemeen', 'Software-update'], ['|Instellingen > Algemeen > Software-update']);
same(['Instellingen', 'Vergrendelscherm (Samsung) of Beveiliging en privacy › Apparaatontgrendeling', 'Type schermvergrendeling of Schermvergrendeling', 'Pincode'], [
  'samsung|Instellingen > Vergrendelscherm > Type schermvergrendeling > Pincode',
  'other|Instellingen > Beveiliging en privacy > Apparaatontgrendeling > Schermvergrendeling > Pincode',
]);
same(['Instellingen', 'Vergrendelscherm en AOD (Samsung) of Beveiliging en privacy › Apparaatontgrendeling', 'Schermvergrendeling en biometrie (Samsung) of Schermvergrendeling', 'Pincode'], [
  'samsung|Instellingen > Vergrendelscherm en AOD > Schermvergrendeling en biometrie > Pincode',
  'other|Instellingen > Beveiliging en privacy > Apparaatontgrendeling > Schermvergrendeling > Pincode',
]);
same(['Instellingen', 'Display of Scherm', 'Time-out scherm (Samsung) of Time-out voor scherm'], ['samsung|Instellingen > Display > Time-out scherm', 'other|Instellingen > Scherm > Time-out voor scherm']);
same(['Instellingen', 'Face ID en toegangscode (of Touch ID en toegangscode)', 'Zet code aan'], ['|Instellingen > Face ID en toegangscode / Touch ID en toegangscode > Zet code aan']);
same(['Instellingen', 'Apparaatontgrendeling', 'Het tandwiel naast ‘Schermvergrendeling’', 'Vergrendelen na time-out: Onmiddellijk'], ['|Instellingen > Apparaatontgrendeling > *Schermvergrendeling > Vergrendelen na time-out > Onmiddellijk']);

same(['Instellingen', 'Software-update (Samsung) of Systeem › Software-updates (andere merken)', 'Downloaden en installeren, of Controleren op updates'], [
  'samsung|Instellingen > Software-update > Downloaden en installeren',
  'other|Instellingen > Systeem > Software-updates > Controleren op updates',
]);
same(['Instellingen', 'Mobiel netwerk', 'Simpincode', 'Simpincode: aan'], ['|Instellingen > Mobiel netwerk > Simpincode > Simpincode[aan]']);
same(['Instellingen', 'Apps', 'Alle apps (soms: ‘Alle apps bekijken’)'], ['|Instellingen > Apps > Alle apps{Soms: ‘Alle apps bekijken’}']);
same(['Instellingen', 'Algemeen', 'Over (oudere iOS: ‘Info’)', 'iOS-versie'], ['|Instellingen > Algemeen > Over{Oudere iOS: ‘Info’} > iOS-versie[kijk]'], { look: true });
same(['Instellingen', 'A (Samsung) of B', 'C of D', 'E of F'], ['samsung|Instellingen > A > C > E[kijk] / F[kijk]', 'other|Instellingen > B > D > E[kijk] / F[kijk]'], { look: true });
same(['Instellingen', 'Privacycontrole'], ['|Privacycontrole'], { app: 'Facebook' });
check(drawMenu(['Instellingen', 'Privacycontrole'], { app: 'Facebook' })[0].screens[0].title === 'Instellingen van Facebook', 'an app: starts in its own settings');
const code = drawMenu(['Instellingen', 'Face ID en toegangscode', 'Typ uw schermcode', 'Schuif naar ‘Bescherming’'])[0];
check(short(code) === '|Instellingen > Face ID en toegangscode > code:Typ uw schermcode > Bescherming' && code.screens[3].title === 'Face ID en toegangscode', 'after the code, the same screen goes on');
const google = drawMenu(['Instellingen', 'Google (soms: ‘Google services’)', 'Tik bovenaan op uw naam', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Je apparaten', 'Alle apparaten beheren'])[0];
check(short(google) === '|Instellingen > Google{Soms: ‘Google services’} > Uw naam > Je Google-account beheren{Soms: ‘Google-account’} > tabs:Beveiliging en inloggen{Soms: ‘Beveiliging’} > #Je apparaten# Alle apparaten beheren' && google.screens.map((s) => s.title).join() === 'Uw startscherm,Instellingen,Google,Google,Je Google-account beheren,Beveiliging en inloggen', `Google account: a tab and a heading (${short(google)})`);

same(['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging (oudere iOS: ‘Wachtwoord en beveiliging’)', 'Wijzig wachtwoord'], ['|Instellingen > Uw naam > Inloggen en beveiliging{Oudere iOS: ‘Wachtwoord en beveiliging’} > Wijzig wachtwoord']);
check(drawMenu(['Instellingen', 'Tik bovenaan op uw naam', 'iCloud'])[0].screens[1].tap[0].profile === true, 'the own name is drawn at the top');
same(['Instellingen', 'Tik bovenaan op uw naam', 'Schuif naar beneden: uw toestellen'], ['|Instellingen > Uw naam > Uw toestellen[kijk]']);
same(['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: Vind-plek', 'Tik op ‘Vind-plek’'], ['|Instellingen > search:Vind-plek > Vind-plek']);
same(['Instellingen', 'Meldingen', 'Tik op uw bankapp', 'Sta meldingen toe: aan'], ['|Instellingen > Meldingen > Uw bankapp > Sta meldingen toe[aan]']);
same(['Je Google-account beheren', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Inloggen bij Google', 'Hersteltelefoonnummer of Herstelmailadres'], ['|tabs:Beveiliging en inloggen{Soms: ‘Beveiliging’} > #Inloggen bij Google# Hersteltelefoonnummer / Herstelmailadres'], { inside: true });
const services = drawMenu(['Instellingen', 'Google (soms: ‘Google services’)', 'Alle services', 'Diefstalbeveiliging'])[0];
check(services.screens[2].kind === 'tabs' && !services.screens[2].swipe && google.screens[4].swipe === true, 'Alle services is a button at the top; only the account has a row to swipe');
const titles = (d: DrawnMenu) => d.screens.map((s) => s.title).join(' > ');
const app = (items: string[], want: string, names: string) => {
  same(items, [want]);
  check(titles(drawMenu(items)[0]) === names, `${items.join(' > ')}: screens ${titles(drawMenu(items)[0])}`);
};
app(['Open WhatsApp', 'Tik rechtsboven op de drie puntjes ⋮', 'Instellingen'], '|WhatsApp > corner:De drie puntjes > Instellingen', 'Uw startscherm > WhatsApp > Het menu van WhatsApp');
app(['Instellingen', 'Systeem en updates', 'Software bijwerken', 'Tik rechtsboven op de drie puntjes ⋮', 'Automatisch bijwerken'], '|Instellingen > Systeem en updates > Software bijwerken > corner:De drie puntjes > Automatisch bijwerken', 'Uw startscherm > Instellingen > Systeem en updates > Software bijwerken > Het kleine menu');
app(['Open WhatsApp', 'Tik rechtsonder op ‘Jij’ (oudere versie: ‘Instellingen’)', 'Staat er rechtsboven een tandwiel? Tik erop', 'Privacy'], '|WhatsApp > bottom:Jij{Oudere versie: ‘Instellingen’} > corner:Een tandwiel{Staat er geen tandwiel? Dan bent u er al.} > Privacy', 'Uw startscherm > WhatsApp > Jij > Instellingen van WhatsApp');
app(['Open de Gmail-app', 'Tik rechtsboven op uw foto of letter', 'Je Google-account beheren (soms: ‘Google-account’)', 'Beveiliging en inloggen', 'Wachtwoord'], '|Gmail > corner:Uw foto of letter > Je Google-account beheren{Soms: ‘Google-account’} > tabs:Beveiliging en inloggen > Wachtwoord', 'Uw startscherm > Gmail > Google > Je Google-account beheren > Beveiliging en inloggen');
app(['Instellingen van WhatsApp', 'Account', 'Verificatie in twee stappen', 'Inschakelen (iPhone: ‘Schakel in’)'], '|Account > Verificatie in twee stappen > Inschakelen{iPhone: ‘Schakel in’}', 'Instellingen van WhatsApp > Account > Verificatie in twee stappen');
same(['Instellingen', 'Toegankelijkheid (soms eerst: ‘Toegankelijkheid en gemak’)', 'Geïnstalleerde apps (Samsung) of Gedownloade apps (andere merken)'], [
  'samsung|Instellingen > Toegankelijkheid{Soms eerst: ‘Toegankelijkheid en gemak’} > Geïnstalleerde apps',
  'other|Instellingen > Toegankelijkheid{Soms eerst: ‘Toegankelijkheid en gemak’} > Gedownloade apps',
]);
same(['Instellingen', 'Over apparaat', 'Schuif naar ‘Versie’', 'Android-beveiligingsupdate'], ['|Instellingen > Over apparaat > Versie > Android-beveiligingsupdate']);
same(['Instellingen', 'Telefoon info (Samsung) of Over de telefoon (soms: ‘Over apparaat’)', 'Android-versie'], ['samsung|Instellingen > Telefoon info > Android-versie', 'other|Instellingen > Over de telefoon{Soms: ‘Over apparaat’} > Android-versie']);
app(['Open de Play Store', 'Tik rechtsboven op uw foto of letter', 'Play Protect', 'Tik rechtsboven op het tandwiel', 'Apps scannen met Play Protect: aan'], '|Play Store > corner:Uw foto of letter > Play Protect > corner:Het tandwiel > Apps scannen met Play Protect[aan]', 'Uw startscherm > Play Store > Google > Play Protect > Instellingen voor Play Protect');
app(['Open Google Foto’s', 'Tik onderaan op ‘Collecties’', 'Vergrendeld', 'Vergrendelde map instellen'], '|Google Foto’s > bottom:Collecties > Vergrendeld > Vergrendelde map instellen', 'Uw startscherm > Google Foto’s > Collecties > Vergrendeld');
app(['Open de app Wachtwoorden', 'Alle', 'Tik op een website', 'Tik op ‘Wachtwoord’'], '|Wachtwoorden > Alle > Een website > Wachtwoord', 'Uw startscherm > Wachtwoorden > Alle > Een website');
app(['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: wachtwoord', 'Tik op ‘Wachtwoordmanager’', 'Wachtwoord toevoegen'], '|Instellingen > search:wachtwoord > Wachtwoordmanager > Wachtwoord toevoegen', 'Uw startscherm > Instellingen > Wat uw gsm vindt > Wachtwoordmanager');
app(['Open de app Wachtwoorden', 'Tik onderaan op ‘Checken’'], '|Wachtwoorden > bottom:Checken', 'Uw startscherm > Wachtwoorden');
check(drawMenu(['Open A', 'Tik onderaan op ‘B’'])[0].screens[1].tap[0].bottom === 'row' && drawMenu(['Open A', 'Tik rechtsonder op ‘B’'])[0].screens[1].tap[0].bottom === 'right', 'onderaan and rechtsonder are two places');
app(['Open Google Maps', 'Tik rechtsboven op uw foto of letter', 'Locatie delen', 'Tik op een naam', 'Stoppen'], '|Google Maps > corner:Uw foto of letter > Locatie delen > Een naam > Stoppen', 'Uw startscherm > Google Maps > Google > Locatie delen > Een naam');

/* 2. Every path that is drawn in the app */
type Path = Extract<Block, { type: 'path' }>;
const all: { where: string; path: Path }[] = [];
for (const m of MISSIONS)
  for (const s of m.steps)
    for (const b of [...s.blocks, ...(s.ios ?? []), ...(s.android ?? []), ...Object.values(s.byChoice ?? {}).flat()] as Block[]) if (b.type === 'path') all.push({ where: `${m.id}, ${s.title}`, path: b });
const drawn = all.filter((p) => p.path.drawn);
for (const { where, path } of drawn) {
  const text = path.items.join(' ');
  const options = path.drawn === true ? {} : (path.drawn ?? {});
  for (const d of drawMenu(path.items, options)) {
    const who = `${where} ${d.brand ?? ''}`;
    const first = d.screens[0];
    const already = /^Instellingen van /.test(path.items[0]); // The app's settings are already open.
    const opens = /^Open /.test(path.items[0]);
    check(path.items[0] === 'Instellingen' || Boolean(options.inside) || already || opens, `${who}: the text starts at a screen people can find`);
    if (options.inside) check(path.items[0] === 'Je Google-account beheren' && first.kind === 'tabs' && first.title === path.items[0], `${who}: starts in the Google account`);
    if (options.app) check(first.kind !== 'home' && first.title === `Instellingen van ${options.app}`, `${who}: starts in the app ${options.app}`);
    else if (already) check(first.kind === 'list' && first.title === path.items[0], `${who}: starts in the settings of the app`);
    else if (opens) check(first.kind === 'home' && first.tap[0].app === true && path.items[0].includes(first.tap[0].label) && d.screens.length >= 2, `${who}: starts at that app on the phone`);
    else if (!options.inside) check(first.kind === 'home' && first.tap[0].label === 'Instellingen' && d.screens.length >= 2, `${who}: starts at the app Instellingen on the phone`);
    check(d.screens.filter((s) => s.kind === 'home').length === (options.app || options.inside || already ? 0 : 1), `${who}: one home screen at most`);
    for (const s of d.screens) {
      check(s.title.length > 0, `${who}: every screen has a name`);
      for (const t of s.tap) {
        check(text.toLowerCase().includes(t.label.toLowerCase()), `${who}: "${t.label}" is in the text`);
        check(!/[()›:,‘]|’(?!s\b)| of |Samsung|^(Tik|Typ|Schuif|Open|Zet|Vul)\b(?! uw schermcode)|^Zoek (?!mijn)|⋮|☰|bovenaan|onderaan|rechts|links/.test(t.label) || ['Zet code aan', 'Zet over of stel iPhone opnieuw in'].includes(t.label) || Boolean(t.icon), `${who}: "${t.label}" is one plain menu line`);
      }
    }
  }
}
check(drawn.length >= 78, `drawn paths: ${drawn.length}`);
// In these missions "Instellingen" is a screen of another app. Drawing the phone's own Instellingen there would be wrong.
for (const p of all) if (/^(facebook|sociale-media|ai-apps|whatsapp), /.test(p.where) && p.path.drawn) check((p.path.drawn !== true && Boolean(p.path.drawn.app)) || /^(Open|Instellingen van) /.test(p.path.items[0]), `${p.where}: says which app`);

console.log(`info: ${all.length} menu paths, ${drawn.length} drawn`);
console.log(`${count - fail}/${count} passed`);
if (fail) process.exit(1);
