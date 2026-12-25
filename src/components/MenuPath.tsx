import { useEffect, useId, useState } from 'preact/hooks';
import { phoneBrand } from '../device';
import { drawMenu, type Brand, type MenuLine, type MenuOptions, type MenuScreen } from '../menus';
import { Icon } from './Icon';

/** The brand someone chose, for the next drawings. Not stored: it's only for this visit. */
let lastBrand: Brand | null = null;

const BRAND_NAMES: Record<Brand, string> = { samsung: 'Samsung', other: 'Ander merk' };

/**
 * "Toon het menu": the menu path above it, drawn as small phone screens.
 * `ownPhone` is false on a helper's phone: the brand of that phone says nothing about the other person's.
 */
export function MenuPath({ items, options = {}, ownPhone = true }: { items: string[]; options?: MenuOptions; ownPhone?: boolean }) {
  const [open, setOpen] = useState(false);
  const [brand, setBrand] = useState<Brand | null>(lastBrand);
  const id = useId();
  const menus = drawMenu(items, options);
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
          <div class="switch" role="group" aria-label="Welk merk van gsm is het?">
            <span class="muted small">Welk merk van gsm is het?</span>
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
  const { kind, title, heading, swipe, tap } = screen;
  const names = tap.map((t) => (t.gear ? `het tandwiel naast ‘${t.label}’` : `‘${t.label}’`)).join(' of ');

  if (kind === 'home') {
    return (
      <div class="menu-screen" role="img" aria-label={`${title}. Tik op de app ${names}.`}>
        <div class="menu-title">{title}</div>
        <div class="menu-apps">
          <span class="menu-app" />
          {/* The first letter, not the maker's logo. */}
          <span class="menu-app menu-tap">{tap[0].app ? <b>{tap[0].label[0]}</b> : <Icon name="gear" size={26} />}</span>
          <span class="menu-app" />
          <span class="menu-app" />
        </div>
        <div class="menu-app-name">{tap[0].label}</div>
      </div>
    );
  }
  if (kind === 'code') {
    return (
      <div class="menu-screen" role="img" aria-label={`Uw gsm vraagt een code. ${title}.`}>
        <div class="menu-title">Uw gsm vraagt een code</div>
        <div class="menu-code menu-tap">
          <span class="menu-dots">
            <i /> <i /> <i /> <i /> <i /> <i />
          </span>
          <span>{title}</span>
        </div>
      </div>
    );
  }
  if (kind === 'search') {
    return (
      <div class="menu-screen" role="img" aria-label={`Het scherm ‘${title}’. Tik bovenaan op het zoekvak of het vergrootglas, en typ ${names}.`}>
        <div class="menu-title">{title}</div>
        <div class="menu-row menu-tap menu-search">
          <Icon name="search" size={22} />
          <span>{tap[0].label}</span>
        </div>
        <div class="menu-small">Zoek bovenaan het zoekvak of een vergrootglas. Typ daar {tap[0].label.includes(' ') ? 'deze woorden' : 'dit woord'}.</div>
      </div>
    );
  }
  if (kind === 'corner') {
    const label = tap[0].label[0].toLowerCase() + tap[0].label.slice(1);
    return (
      <div class="menu-screen" role="img" aria-label={`Het scherm ‘${title}’. Tik rechtsboven op ${label}. ${tap[0].note ?? ''}`}>
        <div class="menu-top">
          <div class="menu-title">{title}</div>
          <span class="menu-tap menu-corner">{tap[0].icon === 'dots' ? <b>⋮</b> : <Icon name={tap[0].icon === 'gear' ? 'gear' : 'person'} size={26} />}</span>
        </div>
        <div class="menu-small">Rechtsboven: {label}.</div>
        <Note text={tap[0].note} />
        <span class="menu-bar" style={{ width: '72%' }} />
        <span class="menu-bar" style={{ width: '58%' }} />
      </div>
    );
  }
  if (kind === 'bottom') {
    const right = tap[0].bottom === 'right';
    return (
      <div class="menu-screen" role="img" aria-label={`Het scherm ‘${title}’. Tik helemaal onderaan${right ? ', rechts,' : ''} op ${names}.`}>
        <div class="menu-title">{title}</div>
        <span class="menu-bar" style={{ width: '58%' }} />
        <span class="menu-bar" style={{ width: '72%' }} />
        <div class="menu-bottom">
          <i /> {right && <i />} {right && <i />}
          <span class="menu-tab menu-tap">{tap[0].label}</span>
          {!right && <i />} {!right && <i />}
        </div>
        <Note text={tap[0].note} />
        <div class="menu-small">{right ? 'Deze knop staat helemaal onderaan, rechts.' : 'Deze knop staat in de rij helemaal onderaan.'}</div>
      </div>
    );
  }
  if (kind === 'tabs') {
    return (
      <div class="menu-screen" role="img" aria-label={`Het scherm ‘${title}’. Tik bovenaan op ${names}. ${swipe ? 'Ziet u dat niet? Veeg die rij opzij.' : ''}`}>
        <div class="menu-title">{title}</div>
        <div class="menu-tabs">
          <span class="menu-tab-bar" />
          <span class="menu-tab menu-tap">{tap[0].label}</span>
          {swipe && <span class="menu-tab-bar" />}
        </div>
        <Note text={tap[0].note} />
        <div class="menu-small">{swipe ? 'Deze rij staat bovenaan. Ziet u dit niet? Veeg de rij opzij.' : 'Deze knop staat bij de bovenste regels.'}</div>
        <span class="menu-bar" style={{ width: '64%' }} />
      </div>
    );
  }
  if (tap[0].profile) {
    return (
      <div class="menu-screen" role="img" aria-label={`Het scherm ‘${title}’. Tik bovenaan op uw naam.`}>
        <div class="menu-title">{title}</div>
        <div class="menu-row menu-tap menu-profile">
          <span class="menu-photo">
            <Icon name="person" size={24} />
          </span>
          <span>{tap[0].label}</span>
        </div>
        <span class="menu-bar" style={{ width: '58%' }} />
        <span class="menu-bar" style={{ width: '72%' }} />
      </div>
    );
  }
  const toggle = tap[0].toggle;
  const what = tap[0].look ? `Kijk bij ${names}.` : toggle ? `Zet ${names} ${toggle}.` : `Tik op ${names}.`;
  return (
    <div class="menu-screen" role="img" aria-label={`Het scherm ‘${title}’. ${heading ? `Zoek het kopje ‘${heading}’. ` : ''}${what}`}>
      <div class="menu-title">{title}</div>
      <span class="menu-bar" style={{ width: '58%' }} />
      <span class="menu-bar" style={{ width: '72%' }} />
      {heading && <div class="menu-heading">{heading}</div>}
      {tap.map((t, i) => (
        <div key={t.label}>
          {i > 0 && <div class="menu-or">of</div>}
          <Row line={t} />
        </div>
      ))}
      <span class="menu-bar" style={{ width: '64%' }} />
    </div>
  );
}

function Row({ line }: { line: MenuLine }) {
  if (line.gear) {
    return (
      <div class="menu-row">
        <span>{line.label}</span>
        <span class="menu-tap menu-gear">
          <Icon name="gear" size={24} />
        </span>
      </div>
    );
  }
  return (
    <>
      <div class={`menu-row menu-tap${line.look ? ' look' : ''}`}>
        <span>{line.label}</span>
        {line.look && <span class="menu-look">Kijk hier</span>}
        {line.toggle && (
          <span class="menu-toggle-word">
            <span class={`menu-switch ${line.toggle}`} />
            {line.toggle}
          </span>
        )}
      </div>
      <Note text={line.note} />
    </>
  );
}

function Note({ text }: { text?: string }) {
  return text ? <div class="menu-small">{text}</div> : null;
}
