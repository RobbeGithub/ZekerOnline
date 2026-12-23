/**
 * Drawn menus: turns a menu path ("Instellingen", "Algemeen", "Software-update") into small drawn phone screens.
 * The drawing comes from the text, so a corrected path corrects the picture too. No real screenshots: those differ per
 * brand and version, go out of date, can't grow with the text size, and can show someone's own details.
 *
 * A trial since 0.16, only for paths with `drawn: true` (mission "schermslot"). What it understands:
 * - "A (Samsung) of B": one drawing for Samsung and one for other brands. Every other "A of B" in that path is split the same way.
 * - "A (of B)" or "A of B" without a brand: both lines are marked, with "of" in between.
 * - "A › B" and "A: B": two screens.
 * - "Het tandwiel naast ‘A’": the gear next to that line.
 */
export type Brand = 'samsung' | 'other';

export interface MenuLine {
  label: string;
  /** Tap the gear next to this line, not the line itself. */
  gear?: boolean;
}

export interface MenuScreen {
  /** What stands above this screen. '' for the home screen, where the app Instellingen is. */
  title: string;
  /** The line to tap. More than one: either will do. */
  tap: MenuLine[];
}

export interface DrawnMenu {
  brand?: Brand;
  screens: MenuScreen[];
}

const BRANDED = /^(.+?) \(Samsung\) of (.+)$/;

function forBrand(item: string, brand: Brand): string {
  const m = item.match(BRANDED) ?? item.match(/^(.+?) of (.+)$/);
  return m ? m[brand === 'samsung' ? 1 : 2] : item;
}

function line(text: string): MenuLine {
  const gear = text.match(/tandwiel naast ‘(.+)’/i);
  return gear ? { label: gear[1], gear: true } : { label: text };
}

function screens(items: string[]): MenuScreen[] {
  const taps = items
    .flatMap((i) => i.split(' › '))
    .flatMap((i) => i.split(': '))
    .map((i) => {
      const both = i.match(/^(.+?) \(of (.+)\)$/) ?? i.match(/^(.+?) of (.+)$/);
      return both ? [line(both[1]), line(both[2])] : [line(i)];
    });
  return taps.map((tap, n) => ({ title: n === 0 ? '' : taps[n - 1].map((t) => t.label).join(' of '), tap }));
}

/** One drawing, or two when Samsung and other brands have different menus. */
export function drawMenu(items: string[]): DrawnMenu[] {
  if (!items.some((i) => BRANDED.test(i))) return [{ screens: screens(items) }];
  return (['samsung', 'other'] as Brand[]).map((brand) => ({ brand, screens: screens(items.map((i) => forBrand(i, brand))) }));
}
