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
same(['Instellingen', 'Display of Scherm', 'Time-out scherm (Samsung) of Time-out voor scherm'], ['samsung|Instellingen > Display > Time-out scherm', 'other|Instellingen > Scherm > Time-out voor scherm']);
same(['Instellingen', 'Face ID en toegangscode (of Touch ID en toegangscode)', 'Zet toegangscode aan'], ['|Instellingen > Face ID en toegangscode / Touch ID en toegangscode > Zet toegangscode aan']);
same(['Instellingen', 'Apparaatontgrendeling', 'Het tandwiel naast ‘Schermvergrendeling’', 'Vergrendelen na time-out: Onmiddellijk'], ['|Instellingen > Apparaatontgrendeling > *Schermvergrendeling > Vergrendelen na time-out > Onmiddellijk']);

same(['Instellingen', 'Software-update (Samsung) of Systeem › Systeemupdate (andere merken)', 'Downloaden en installeren, of Controleren op updates'], [
  'samsung|Instellingen > Software-update > Downloaden en installeren',
  'other|Instellingen > Systeem > Systeemupdate > Controleren op updates',
]);
same(['Instellingen', 'Mobiel netwerk', 'Simpincode', 'Simpincode: aan'], ['|Instellingen > Mobiel netwerk > Simpincode > Simpincode[aan]']);
same(['Instellingen', 'Apps', 'Alle apps (soms: ‘Alle apps bekijken’)'], ['|Instellingen > Apps > Alle apps{Soms: ‘Alle apps bekijken’}']);
same(['Instellingen', 'Algemeen', 'Info', 'iOS-versie'], ['|Instellingen > Algemeen > Info > iOS-versie[kijk]'], { look: true });
same(['Instellingen', 'A (Samsung) of B', 'C of D', 'E of F'], ['samsung|Instellingen > A > C > E[kijk] / F[kijk]', 'other|Instellingen > B > D > E[kijk] / F[kijk]'], { look: true });
same(['Instellingen', 'Privacycontrole'], ['|Privacycontrole'], { app: 'Facebook' });
check(drawMenu(['Instellingen', 'Privacycontrole'], { app: 'Facebook' })[0].screens[0].title === 'Instellingen van Facebook', 'an app: starts in its own settings');
const code = drawMenu(['Instellingen', 'Face ID en toegangscode', 'Typ uw schermcode', 'Schuif naar ‘Bescherming’'])[0];
check(short(code) === '|Instellingen > Face ID en toegangscode > code:Typ uw schermcode > Bescherming' && code.screens[3].title === 'Face ID en toegangscode', 'after the code, the same screen goes on');
const google = drawMenu(['Instellingen', 'Google', 'Je Google-account beheren', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Je apparaten', 'Alle apparaten beheren'])[0];
check(short(google) === '|Instellingen > Google > Je Google-account beheren > tabs:Beveiliging en inloggen{Soms: ‘Beveiliging’} > #Je apparaten# Alle apparaten beheren' && google.screens[4].title === 'Beveiliging en inloggen', `Google account: a tab and a heading (${short(google)})`);

same(['Instellingen', 'Tik bovenaan op uw naam', 'Inloggen en beveiliging (oudere iOS: ‘Wachtwoord en beveiliging’)', 'Wijzig wachtwoord'], ['|Instellingen > Uw naam > Inloggen en beveiliging{Oudere iOS: ‘Wachtwoord en beveiliging’} > Wijzig wachtwoord']);
check(drawMenu(['Instellingen', 'Tik bovenaan op uw naam', 'iCloud'])[0].screens[1].tap[0].profile === true, 'the own name is drawn at the top');
same(['Instellingen', 'Tik bovenaan op uw naam', 'Schuif naar beneden: uw toestellen'], ['|Instellingen > Uw naam > Uw toestellen[kijk]']);
same(['Instellingen', 'Tik op het vergrootglas of het zoekvak bovenaan', 'Typ: Vind-plek', 'Tik op ‘Vind-plek’'], ['|Instellingen > search:Vind-plek > Vind-plek']);
same(['Instellingen', 'Meldingen', 'Tik op uw bankapp', 'Sta meldingen toe: aan'], ['|Instellingen > Meldingen > Uw bankapp > Sta meldingen toe[aan]']);
same(['Je Google-account beheren', 'Beveiliging en inloggen (soms: ‘Beveiliging’)', 'Inloggen bij Google', 'Hersteltelefoonnummer of Herstelmailadres'], ['|tabs:Beveiliging en inloggen{Soms: ‘Beveiliging’} > #Inloggen bij Google# Hersteltelefoonnummer / Herstelmailadres'], { inside: true });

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
    check(path.items[0] === 'Instellingen' || Boolean(options.inside), `${who}: the text starts at Instellingen`);
    if (options.inside) check(path.items[0] === 'Je Google-account beheren' && first.kind === 'tabs' && first.title === path.items[0], `${who}: starts in the Google account`);
    if (options.app) check(first.kind !== 'home' && first.title === `Instellingen van ${options.app}`, `${who}: starts in the app ${options.app}`);
    else if (!options.inside) check(first.kind === 'home' && first.tap[0].label === 'Instellingen' && d.screens.length >= 2, `${who}: starts at the app Instellingen on the phone`);
    check(d.screens.filter((s) => s.kind === 'home').length === (options.app || options.inside ? 0 : 1), `${who}: one home screen at most`);
    for (const s of d.screens) {
      check(s.title.length > 0, `${who}: every screen has a name`);
      for (const t of s.tap) {
        check(text.toLowerCase().includes(t.label.toLowerCase()), `${who}: "${t.label}" is in the text`);
        check(!/[()›:,‘]|’(?!s\b)| of |Samsung|^(Tik|Typ|Schuif|Open|Zet|Vul)\b(?! uw schermcode)|^Zoek (?!mijn)|⋮|☰|bovenaan|onderaan|rechts|links/.test(t.label) || t.label === 'Zet toegangscode aan', `${who}: "${t.label}" is one plain menu line`);
      }
    }
  }
}
check(drawn.length >= 55, `drawn paths: ${drawn.length}`);
// In these missions "Instellingen" is a screen of another app. Drawing the phone's own Instellingen there would be wrong.
for (const p of all) if (/^(facebook|sociale-media|ai-apps|whatsapp), /.test(p.where) && p.path.drawn) check(p.path.drawn !== true && Boolean(p.path.drawn.app), `${p.where}: says which app`);

console.log(`info: ${all.length} menu paths, ${drawn.length} drawn`);
console.log(`${count - fail}/${count} passed`);
if (fail) process.exit(1);
