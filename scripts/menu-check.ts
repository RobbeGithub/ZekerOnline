/** Run: npm run check:menus. The drawn menus: every drawing says exactly what the menu path in the text says. */
import { MISSIONS } from '../src/content/missions';
import { drawMenu, type DrawnMenu } from '../src/menus';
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
const short = (d: DrawnMenu) => `${d.brand ?? ''}|${d.screens.map((s) => s.tap.map((t) => (t.gear ? `*${t.label}` : t.label)).join(' / ')).join(' > ')}`;
const same = (items: string[], want: string[]) => {
  const got = drawMenu(items).map(short);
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

/* 2. Every path that is drawn in the app */
const all: { where: string; items: string[]; drawn: boolean }[] = [];
for (const m of MISSIONS)
  for (const s of m.steps)
    for (const b of [...s.blocks, ...(s.ios ?? []), ...(s.android ?? []), ...Object.values(s.byChoice ?? {}).flat()] as Block[])
      if (b.type === 'path') all.push({ where: `${m.id}, ${s.title}`, items: b.items, drawn: Boolean(b.drawn) });
const drawn = all.filter((p) => p.drawn);
for (const p of drawn) {
  const text = p.items.join(' ');
  for (const d of drawMenu(p.items)) {
    const who = `${p.where} ${d.brand ?? ''}`;
    check(d.screens.length >= p.items.length, `${who}: at least one screen per line`);
    check(d.screens[0].title === '' && d.screens[0].tap[0].label === 'Instellingen', `${who}: starts at the app Instellingen`);
    d.screens.forEach((s, i) => {
      check(i === 0 || s.title === d.screens[i - 1].tap.map((t) => t.label).join(' of '), `${who}: screen ${i + 1} has the name of the line before it`);
      for (const t of s.tap) {
        check(text.includes(t.label), `${who}: "${t.label}" is in the text`);
        check(!/[()›:]| of |Samsung|^Tik|⋮|☰|bovenaan|onderaan|rechts|links/.test(t.label), `${who}: "${t.label}" is one plain menu line`);
      }
    });
  }
}
check(drawn.length > 0, 'some paths are drawn');

// For later: which other paths could be drawn from their text as they are?
const odd = /Tik|tik op|⋮|☰|bovenaan|onderaan|rechts|links|Open |Meld|Vul |Zoek|Sta |: (aan|uit)\b/;
const ready = all.filter((p) => !p.drawn && /^Instellingen$/.test(p.items[0]) && !p.items.some((i) => odd.test(i))).length;
console.log(`info: ${all.length} menu paths, ${drawn.length} drawn, ${ready} more could be drawn as they are, ${all.length - drawn.length - ready} need extra work first`);
console.log(`${count - fail}/${count} passed`);
if (fail) process.exit(1);
