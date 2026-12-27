/**
 * Drawn menus: turns a menu path ("Instellingen", "Algemeen", "Software-update") into small drawn phone screens.
 * The drawing comes from the text, so a corrected path corrects the picture too. No real screenshots: those differ per
 * brand and version, go out of date, can't grow with the text size, and can show someone's own details.
 *
 * Only for paths with `drawn` set (types.ts). Before you set it: check every word against the maker's own Dutch help
 * page or a real phone. A wrong word does more harm in a picture than in a sentence.
 *
 * What it understands in the text of a path:
 * - "A (Samsung) of B": one drawing for Samsung and one for other brands. Every other "A of B" in that path is split the same way.
 * - "A (of B)" or "A of B" without a brand: both lines are marked, with "of" in between.
 * - "A › B" and "A: B": two screens.
 * - "A: aan" or "A: uit": line A with a switch.
 * - "A (soms: ‘B’)", "A (oudere iOS: ‘B’)" or "A (iPhone: ‘B’)": line A, with the other name in small print below it.
 * - "Schuif naar ‘A’" or "Tik op ‘A’": line A.
 * - "Tik bovenaan op uw naam": the person's own name, first line of the iPhone settings and of Google's settings.
 * - "Schuif naar beneden: a": something to look at, further down the screen.
 * - "Tik op het vergrootglas…" and then "Typ: A": the search field, with A in it.
 * - "Typ uw schermcode": the screen where the phone asks for a code.
 * - "Het tandwiel naast ‘A’": the gear next to that line.
 * In an app:
 * - "Open WhatsApp", "Open de Gmail-app" or "Open de app Wachtwoorden", as the first item: that app on the home screen.
 * - "Instellingen van WhatsApp", as the first item: the person already has that screen open.
 * - "Tik rechtsboven op uw foto of letter" and "Tik rechtsboven op de drie puntjes ⋮": a button at the top right.
 * - "Tik rechtsboven op het tandwiel", and "Staat er rechtsboven een tandwiel? Tik erop" for a gear that not everyone has.
 * - "Tik rechtsonder op ‘A’": the last button of the row at the bottom. "Tik onderaan op ‘A’": a button somewhere in that row.
 * And two things about the Google account, which has tabs at the top and headings that can't be tapped (TABS, HEADINGS).
 */
export type Brand = 'samsung' | 'other';

export interface MenuLine {
  label: string;
  /** Tap the gear next to this line, not the line itself. */
  gear?: boolean;
  /** A switch behind this line, and how it should be. */
  toggle?: 'aan' | 'uit';
  /** What it is called on some phones: "Soms: ‘Alle apps bekijken’". */
  note?: string;
  /** Something to look at, not to tap. */
  look?: boolean;
  /** The person's own name with a photo, at the top of the screen. */
  profile?: boolean;
  /** An app on the home screen, other than Instellingen. */
  app?: boolean;
  /** A button without a word, at the top right. */
  icon?: 'photo' | 'dots' | 'gear';
  /** A button in the row at the bottom of an app: the last one, or somewhere in that row. */
  bottom?: 'right' | 'row';
}

export interface MenuScreen {
  /**
   * 'home': the phone's home screen. 'code': the phone asks for a code. 'tabs': the line is a tab at the top. 'search': the search field.
   * 'corner': a button at the top right. 'bottom': a button in the row at the bottom.
   */
  kind: 'home' | 'list' | 'tabs' | 'code' | 'search' | 'corner' | 'bottom';
  /** What stands above this screen. */
  title: string;
  /** A heading above the line, which can't be tapped itself. */
  heading?: string;
  /** The row of tabs is longer than the screen: it can be swiped. */
  swipe?: boolean;
  /** The line to tap. More than one: either will do. */
  tap: MenuLine[];
}

export interface DrawnMenu {
  brand?: Brand;
  screens: MenuScreen[];
}

export interface MenuOptions {
  app?: string;
  inside?: true;
  look?: true;
}

const BRANDED = /^(.+?) \(Samsung\) of (.+)$/;
const SEARCH = /^Typ: (.+)$/;
const BELOW = /^Schuif naar beneden: (.+)$/;
const OPEN = /^Open (?:de )?(?:app )?(.+?)(?:-app)?$/;
const CORNER: [RegExp, MenuLine][] = [
  [/^Tik rechtsboven op uw foto of letter$/, { label: 'Uw foto of letter', icon: 'photo' }],
  [/^Tik rechtsboven op de drie puntjes ⋮$/, { label: 'De drie puntjes', icon: 'dots' }],
  [/^Tik rechtsboven op het tandwiel$/, { label: 'Het tandwiel', icon: 'gear' }],
  [/^Staat er rechtsboven een tandwiel\? Tik erop$/, { label: 'Een tandwiel', icon: 'gear', note: 'Staat er geen tandwiel? Dan bent u er al.' }],
];
const BOTTOM = /^Tik (rechtsonder|onderaan) op ‘(.+)’$/;
const capital = (t: string) => (t.startsWith('iPhone') ? t : t[0].toUpperCase() + t.slice(1));
const TWO = /^(.+?),? of (.+)$/;
/** One menu line with "of" in it. */
const WHOLE = ['Zet over of stel iPhone opnieuw in'];
/** Screens where these lines are tabs at the top. */
const TABS: Record<string, string[]> = { 'Je Google-account beheren': ['Beveiliging en inloggen'], Google: ['Alle services'] };
/** Of those screens: the ones with more tabs than fit. */
const SWIPE = ['Je Google-account beheren'];
/** Headings on a screen: the next line of the path is below it, on the same screen. */
const HEADINGS = ['Inloggen bij Google', 'Je apparaten', 'Je koppelingen met apps en services van derden'];

function forBrand(item: string, brand: Brand): string {
  const m = WHOLE.includes(item) ? null : (item.match(BRANDED) ?? item.match(TWO));
  return m ? m[brand === 'samsung' ? 1 : 2].replace(/ \(andere merken\)$/, '') : item;
}

function line(text: string): MenuLine {
  const gear = text.match(/tandwiel naast ‘(.+)’/i);
  if (gear) return { label: gear[1], gear: true };
  const toggle = text.match(/^(.+): (aan|uit)$/);
  if (toggle) return { label: toggle[1], toggle: toggle[2] as 'aan' | 'uit' };
  if (text === 'Tik bovenaan op uw naam') return { label: 'Uw naam', profile: true };
  const own = text.match(/^Tik op ((?:uw|een) .+)$/);
  return { label: own ? capital(own[1]) : (text.match(/^(?:Schuif naar|Tik op) ‘(.+)’$/)?.[1] ?? text) };
}

/** One item of the path: one or more taps. */
function taps(item: string): MenuLine[][] {
  if (/^Tik op het vergrootglas/.test(item)) return []; // The search field itself comes with "Typ: …"
  if (SEARCH.test(item)) return [[{ label: item }]];
  const below = item.match(BELOW);
  if (below) return [[{ label: capital(below[1]), look: true }]];
  const other = item.match(/^(.+?) \(((?:soms|oudere|iPhone)[^()]*: ‘[^()]+’)\)$/);
  if (other) {
    const [first, ...rest] = taps(other[1]);
    return [first.map((l) => ({ ...l, note: capital(other[2]) })), ...rest];
  }
  const corner = CORNER.find(([form]) => form.test(item));
  if (corner) return [[corner[1]]];
  const bottom = item.match(BOTTOM);
  if (bottom) return [[{ label: bottom[2], bottom: bottom[1] === 'rechtsonder' ? 'right' : 'row' }]];
  const open = item.match(OPEN);
  if (open) return [[{ label: open[1], app: true }]];
  return item
    .split(' › ')
    .flatMap((i) => (/: (aan|uit)$/.test(i) ? [i] : i.split(': ')))
    .map((i) => {
      const both = WHOLE.includes(i) ? null : (i.match(/^(.+?) \(of (.+)\)$/) ?? i.match(TWO));
      return both ? [line(both[1]), line(both[2])] : [line(i)];
    });
}

function screens(items: string[], { app, inside, look }: MenuOptions): MenuScreen[] {
  const out: MenuScreen[] = [];
  let title = '';
  let heading: string | undefined;
  let opened = ''; // The app this path is in, when it isn't the phone's own Instellingen.
  items.flatMap(taps).forEach((tap, n) => {
    const names = tap.map((t) => t.label).join(' of ');
    if (n === 0) {
      // In an app, the person already has its settings open.
      if (app) title = `${names} van ${app}`;
      else if (inside || /^Instellingen van /.test(names)) title = names;
      else {
        out.push({ kind: 'home', title: 'Uw startscherm', tap });
        title = names;
        if (tap[0].app) opened = names;
      }
      return;
    }
    if (tap[0].icon) {
      out.push({ kind: 'corner', title, tap });
      // What opens: the panel with the person's own name, a short menu, or the settings.
      const gear = tap[0].note ? `Instellingen van ${opened}` : `Instellingen voor ${title}`;
      // Without an app, the dots belong to the screen itself: "Software bijwerken" on a OnePlus.
      title = { photo: 'Google', dots: opened ? `Het menu van ${opened}` : 'Het kleine menu', gear }[tap[0].icon];
      return;
    }
    if (tap[0].bottom) {
      out.push({ kind: 'bottom', title, tap });
      title = names;
      return;
    }
    if (/^Typ uw /.test(names)) {
      out.push({ kind: 'code', title: names, tap });
      return; // The next screen still belongs to the line before the code.
    }
    const typed = names.match(SEARCH);
    if (typed) {
      out.push({ kind: 'search', title, tap: [{ label: typed[1] }] });
      title = 'Wat uw gsm vindt';
      return;
    }
    if (HEADINGS.includes(names)) {
      heading = names;
      return;
    }
    const tab = TABS[title]?.includes(names);
    out.push({ kind: tab ? 'tabs' : 'list', title, ...(tab && SWIPE.includes(title) && { swipe: true }), ...(heading && { heading }), tap });
    // Tapping your own name in Google's settings opens a panel that is also called Google.
    if (!(tap[0].profile && title === 'Google')) title = names;
    heading = undefined;
  });
  if (look) out[out.length - 1].tap = out[out.length - 1].tap.map((t) => ({ ...t, look: true }));
  return out;
}

/** One drawing, or two when Samsung and other brands have different menus. */
export function drawMenu(items: string[], options: MenuOptions = {}): DrawnMenu[] {
  if (!items.some((i) => BRANDED.test(i))) return [{ screens: screens(items, options) }];
  // What to look at can have either name on any phone, so that line isn't split per brand.
  const split = (item: string, i: number, brand: Brand) => (options.look && i === items.length - 1 ? item : forBrand(item, brand));
  return (['samsung', 'other'] as Brand[]).map((brand) => ({ brand, screens: screens(items.map((x, i) => split(x, i, brand)), options) }));
}
