import { useEffect, useId, useState } from 'preact/hooks';
import { phoneBrand } from '../device';
import { drawMenu, type Brand, type MenuScreen } from '../menus';
import { Icon } from './Icon';

/** The brand someone chose, for the next drawings. Not stored: it's only for this visit. */
let lastBrand: Brand | null = null;

const BRAND_NAMES: Record<Brand, string> = { samsung: 'Samsung', other: 'Ander merk' };

/**
 * "Toon het menu": the menu path above it, drawn as small phone screens.
 * `ownPhone` is false on a helper's phone: the brand of that phone says nothing about the other person's.
 */
export function MenuPath({ items, ownPhone = true }: { items: string[]; ownPhone?: boolean }) {
  const [open, setOpen] = useState(false);
  const [brand, setBrand] = useState<Brand | null>(lastBrand);
  const id = useId();
  const menus = drawMenu(items);
  const branded = menus.length > 1;

  useEffect(() => {
    if (!open || !branded || brand || !ownPhone) return;
    let alive = true;
    phoneBrand().then((b) => alive && b && setBrand((now) => now ?? b));
    return () => {
      alive = false;
    };
  }, [open]);

  const choose = (b: Brand) => {
    lastBrand = b;
    setBrand(b);
  };
  const shown = branded ? menus.find((m) => m.brand === brand) : menus[0];

  return (
    <div class="menu-path">
      <button type="button" class="btn secondary menu-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Icon name="mobile" size={22} />
        {open ? 'Verberg het menu' : 'Toon het menu'}
      </button>
      {/* Read aloud already reads the path itself. */}
      <div id={id} class="menu-drawing" data-noread hidden={!open}>
        {branded && (
          <div class="switch" role="group" aria-label="Welk merk van gsm?">
            <span class="muted small">Welk merk van gsm?</span>
            {(['samsung', 'other'] as Brand[]).map((b) => (
              <button type="button" key={b} class={brand === b ? 'on' : ''} aria-pressed={brand === b} onClick={() => choose(b)}>
                {BRAND_NAMES[b]}
              </button>
            ))}
          </div>
        )}
        {shown && (
          <>
            <p class="menu-legend">Tik telkens op het blauwe vak. De grijze strepen zijn andere regels. Ziet u uw regel niet? Veeg dan omhoog om verder te kijken.</p>
            <ol class="menu-steps">
              {shown.screens.map((s, i) => (
                <li key={i}>
                  <span class="menu-number" aria-hidden="true">
                    {i + 1}
                  </span>
                  <DrawnScreen screen={s} />
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}

function DrawnScreen({ screen }: { screen: MenuScreen }) {
  const { title, tap } = screen;
  const names = tap.map((t) => (t.gear ? `het tandwiel naast ‘${t.label}’` : `‘${t.label}’`)).join(' of ');
  if (!title) {
    return (
      <div class="menu-screen" role="img" aria-label={`Uw startscherm. Tik op de app ${names}.`}>
        <div class="menu-title">Uw startscherm</div>
        <div class="menu-apps">
          <span class="menu-app" />
          <span class="menu-app menu-tap">
            <Icon name="gear" size={26} />
          </span>
          <span class="menu-app" />
          <span class="menu-app" />
        </div>
        <div class="menu-app-name">{tap[0].label}</div>
      </div>
    );
  }
  return (
    <div class="menu-screen" role="img" aria-label={`Het scherm ‘${title}’. Tik op ${names}.`}>
      <div class="menu-title">{title}</div>
      <span class="menu-bar" style={{ width: '58%' }} />
      <span class="menu-bar" style={{ width: '72%' }} />
      {tap.map((t, i) => (
        <div key={t.label}>
          {i > 0 && <div class="menu-or">of</div>}
          {t.gear ? (
            <div class="menu-row">
              <span>{t.label}</span>
              <span class="menu-tap menu-gear">
                <Icon name="gear" size={24} />
              </span>
            </div>
          ) : (
            <div class="menu-row menu-tap">
              <span>{t.label}</span>
            </div>
          )}
        </div>
      ))}
      <span class="menu-bar" style={{ width: '64%' }} />
    </div>
  );
}
