import type { ComponentChildren } from 'preact';
import { FRAUD_FORM, NUMBERS } from '../content/numbers';
import type { Sender } from '../content/senders';
import { BackLink, BottomNav } from './BottomNav';
import { Icon } from './Icon';

/** Pieces shared by the screens of "Is dit oplichting?". */

export function Page({ back, backLabel, children }: { back: string; backLabel: string; children: ComponentChildren }) {
  return (
    <>
      <main class="screen with-nav">
        <BackLink href={back} label={backLabel} />
        {children}
      </main>
      <BottomNav />
    </>
  );
}

export function Choice({ href, label, hint, quiet }: { href: string; label: string; hint?: string; quiet?: boolean }) {
  return (
    <a class={`choice ${quiet ? 'quiet' : ''}`} href={href}>
      <span>
        {label}
        {hint && <span class="choice-hint">{hint}</span>}
      </span>
      <Icon name="arrowRight" size={22} />
    </a>
  );
}

export function AlreadyDone() {
  return (
    <section class="card">
      <h2 class="h3">Hebt u al iets gedaan?</h2>
      <p class="body">Geld overgeschreven, een code gegeven, een app geïnstalleerd of op een link getikt?</p>
      <a class="btn primary" href="#/hulp">Er ging iets mis</a>
    </section>
  );
}

/** Safeonweb's form: for the number of a caller, or of a "new number" in the family. Goes below AlreadyDone: urgent help first. */
export function ReportNumber() {
  return (
    <section class="card">
      <h2 class="h3">Was het oplichting? Meld het nummer</h2>
      <p class="body">Meld het telefoonnummer van de oplichter op fraud.safeonweb.be, een formulier van Safeonweb. {FRAUD_FORM.how}</p>
      <p class="body"><strong>{FRAUD_FORM.never}</strong></p>
      <a class="btn secondary" href={FRAUD_FORM.href} target="_blank" rel="noopener noreferrer">{FRAUD_FORM.button}</a>
      <p class="body">{FRAUD_FORM.police}</p>
    </section>
  );
}

/** An address with the part that counts in bold, breaking at dots and hyphens on narrow screens. */
export function Address({ before = '', main, after = '' }: { before?: string; main: string; after?: string }) {
  const soft = (t: string) => t.split(/(?=[.\-/])/).map((x, i) => (i === 0 ? x : [<wbr key={i} />, x]));
  return (
    <span class="address">
      {before && <span class="address-rest">{soft(before)}</span>}
      <strong>{soft(main)}</strong>
      {after && <span class="address-rest">{soft(after)}</span>}
    </span>
  );
}

/** What to do now. The same whatever the check says. */
export function CheckYourself({ sender, family }: { sender?: Sender; family?: boolean }) {
  return (
    <>
      <h2 class="h2">Wat doet u nu?</h2>
      <ol class="actions-list">
        <li class="card">
          <span class="num" aria-hidden="true">1</span>
          <div class="action-body">
            <strong class="action-title">Kijk het zelf na</strong>
            {family ? (
              <p class="body">Bel uw familielid op het nummer dat al in uw contacten staat. Niemand neemt op? Bel iemand anders van de familie.</p>
            ) : sender ? (
              <p class="body">Open {sender.open}. Is er echt iets, dan vindt u het daar.</p>
            ) : (
              <p class="body">Open zelf de app of website die u altijd gebruikt, of bel het nummer dat op een oude brief of factuur staat. Is er echt iets, dan hoort of ziet u het daar.</p>
            )}
          </div>
        </li>
        <li class="card">
          <span class="num" aria-hidden="true">2</span>
          <div class="action-body">
            <strong class="action-title">{family ? 'Is het bericht vals? Stuur het door' : 'Niets gevonden? Stuur het bericht door'} naar Safeonweb</strong>
            <p class="body">Stuur de e-mail, of een schermafbeelding van de sms, naar {NUMBERS.safeonweb.value}. Zo worden anderen gewaarschuwd.</p>
            <a class="btn secondary" href={`mailto:${NUMBERS.safeonweb.mail}`}>
              <Icon name="mail" size={22} />
              Mail naar Safeonweb
            </a>
          </div>
        </li>
        <li class="card">
          <span class="num" aria-hidden="true">3</span>
          <div class="action-body">
            <strong class="action-title">Verwijder het daarna</strong>
            <p class="body">Dan kan niemand later per ongeluk op de link in het bericht tikken.</p>
          </div>
        </li>
      </ol>
    </>
  );
}
