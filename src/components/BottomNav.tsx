import { Icon } from './Icon';

/** The three buttons that are always within reach. */
export function BottomNav() {
  return (
    <nav class="bottom-nav" aria-label="Altijd bij de hand">
      <a href="#/oplichting">
        <Icon name="shield" class="ic-blue" />
        Is dit oplichting?
      </a>
      <a href="#/hulp">
        <Icon name="alert" class="ic-orange" />
        Er ging iets mis
      </a>
      <a href="#/noodkaart">
        <Icon name="card" class="ic-blue" />
        Noodkaart
      </a>
    </nav>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <a class="back" href={href}>
      <Icon name="arrowLeft" size={22} strokeWidth={2.2} />
      {label}
    </a>
  );
}
