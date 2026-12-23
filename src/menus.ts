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
 * - "A (soms: ‘B’)" or "A (oudere iOS: ‘B’)": line A, with the other name in small print below it.
 * - "Schuif naar ‘A’" or "Tik op ‘A’": line A.
 * - "Tik bovenaan op uw naam": the person's own name, first line of the iPhone settings.
 * - "Schuif naar beneden: a": something to look at, further down the screen.
 * - "Tik op het vergrootglas…" and then "Typ: A": the search field, with A in it.
 * - "Typ uw schermcode": the screen where the phone asks for a code.
 * - "Het tandwiel naast ‘A’": the gear next to that line.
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
  /** The person's own name with a photo, at the top of the iPhone settings. */
  profile?: boolean;
}

export interface MenuScreen {
  /** 'home': the phone's home screen. 'code': the phone asks for a code. 'tabs': the line is a tab at the top. 'search': the search field. */
  kind: 'home' | 'list' | 'tabs' | 'code' | 'search';
  /** What stands above this screen. */
  title: string;
  /** A heading above the line, which can't be tapped itself. */
  heading?: string;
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
const capital = (t: string) => t[0].toUpperCase() + t.slice(1);
const TWO = /^(.+?),? of (.+)$/;
/** Screens where these lines are tabs at the top. */
const TABS: Record<string, string[]> = { 'Je Google-account beheren': ['Beveiliging en inloggen'] };
/** Headings on a screen: the next line of the path is below it, on the same screen. */
const HEADINGS = ['Inloggen bij Google', 'Je apparaten', 'Je koppelingen met apps en services van derden'];

function forBrand(item: string, brand: Brand): string {
  const m = item.match(BRANDED) ?? item.match(TWO);
  return m ? m[brand === 'samsung' ? 1 : 2].replace(/ \(andere merken\)$/, '') : item;
}

function line(text: string): MenuLine {
  const gear = text.match(/tandwiel naast ‘(.+)’/i);
  if (gear) return { label: gear[1], gear: true };
  const toggle = text.match(/^(.+): (aan|uit)$/);
  if (toggle) return { label: toggle[1], toggle: toggle[2] as 'aan' | 'uit' };
  if (text === 'Tik bovenaan op uw naam') return { label: 'Uw naam', profile: true };
  const own = text.match(/^Tik op (uw .+)$/);
  return { label: own ? capital(own[1]) : (text.match(/^(?:Schuif naar|Tik op) ‘(.+)’$/)?.[1] ?? text) };
}

/** One item of the path: one or more taps. */
function taps(item: string): MenuLine[][] {
  if (/^Tik op het vergrootglas/.test(item)) return []; // The search field itself comes with "Typ: …"
  if (SEARCH.test(item)) return [[{ label: item }]];
  const below = item.match(BELOW);
  if (below) return [[{ label: capital(below[1]), look: true }]];
  const other = item.match(/^(.+?) \(((?:soms|oudere)[^()]*: ‘[^()]+’)\)$/);
  if (other) {
    const [first, ...rest] = taps(other[1]);
    return [first.map((l) => ({ ...l, note: capital(other[2]) })), ...rest];
  }
  return item
    .split(' › ')
    .flatMap((i) => (/: (aan|uit)$/.test(i) ? [i] : i.split(': ')))
    .map((i) => {
      const both = i.match(/^(.+?) \(of (.+)\)$/) ?? i.match(TWO);
      return both ? [line(both[1]), line(both[2])] : [line(i)];
    });
}

function screens(items: string[], { app, inside, look }: MenuOptions): MenuScreen[] {
  const out: MenuScreen[] = [];
  let title = '';
  let heading: string | undefined;
  items.flatMap(taps).forEach((tap, n) => {
    const names = tap.map((t) => t.label).join(' of ');
    if (n === 0) {
      // In an app, the person already has its settings open.
      if (app) title = `${names} van ${app}`;
      else if (inside) title = names;
      else {
        out.push({ kind: 'home', title: 'Uw startscherm', tap });
        title = names;
      }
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
    out.push({ kind: TABS[title]?.includes(names) ? 'tabs' : 'list', title, ...(heading && { heading }), tap });
    title = names;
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
