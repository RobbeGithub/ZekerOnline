import { update } from '../storage';
import { PLATFORM_NAMES, usePlatform } from '../platform';
import type { Platform } from '../content/types';
import { Icon } from '../components/Icon';
import { TextSizeChoice } from '../components/TextSize';

/** First-visit introduction: what De Huisbewaarder is, how it works, and what it never does. Also reachable later via #/welkom. */
export function Intro() {
  const platform = usePlatform();
  const start = () => {
    update((st) => ({ ...st, seenIntro: true }));
    location.hash = '#/';
    window.scrollTo(0, 0);
  };
  const options: Platform[] = ['ios', 'android'];

  return (
    <main class="screen">
      <div class="eyebrow">Welkom</div>
      <h1 class="h1 large">De Huis­bewaarder</h1>
      <p class="body strong">Uw hulp om alles online op slot te doen.</p>
      <p class="body">Stap voor stap. Gratis, zonder reclame, en alles blijft op uw eigen gsm.</p>

      <section class="card intro-section">
        <h2 class="h3">Hoe groot wilt u de tekst?</h2>
        <TextSizeChoice />
        <p class="muted small">Later veranderen? Tik bovenaan het startscherm op ‘Tekst’.</p>
      </section>

      <section class="card intro-section">
        <h2 class="h3">Wat is De Huisbewaarder?</h2>
        <p class="body">
          Een huisbewaarder kijkt of alle deuren en ramen dicht zijn. De Huisbewaarder doet dat samen met u, voor uw gsm, uw e-mail, uw bank
          en uw andere accounts. Zonder moeilijke woorden, in kleine stappen. U hoeft niets van computers te kennen.
        </p>
      </section>

      <section class="card intro-section">
        <h2 class="h3">Hoe werkt het?</h2>
        <ul class="bullets">
          <li>Uw digitale leven is een huis met negen kamers. De voordeur is uw e-mail, de kluis is uw bank, de noodkit helpt als er iets misgaat.</li>
          <li>In elke kamer staan korte opdrachten van 5 tot 15 minuten. Elke opdracht legt eerst uit waarom, en wat er voor u verandert.</li>
          <li>Op het startscherm staat altijd één volgende stap. Begin gewoon daar.</li>
          <li>Zoekt u iets? Tik bovenaan het startscherm op ‘Waar zoekt u hulp bij?’ en typ in uw eigen woorden, bijvoorbeeld ‘mijn bank belt’.</li>
          <li>U mag altijd stoppen. De Huisbewaarder onthoudt waar u was.</li>
          <li>In de oefenhoek leert u oplichting herkennen, met voorbeelden en uitleg.</li>
          <li>Eén keer per jaar kijkt u met acht korte vragen na of alles nog klopt.</li>
          <li>Lukt iets niet? Tik op ‘Ik zit vast’. Dan kunt u iemand die u vertrouwt een bericht sturen, hulp in uw buurt zoeken, of die stap overslaan.</li>
        </ul>
      </section>

      <section class="card intro-section">
        <h2 class="h3">Altijd onderaan uw scherm</h2>
        <ul class="bullets">
          <li><strong>Is dit oplichting?</strong> Kreeg u een verdacht bericht of telefoontje? U ziet het echte adres of nummer, en wat u best doet.</li>
          <li><strong>Er ging iets mis:</strong> wat u meteen doet als u toch op iets tikte, iets betaalde of een code gaf.</li>
          <li><strong>Noodkaart:</strong> de belangrijkste nummers, om af te drukken.</li>
        </ul>
      </section>

      <section class="card intro-section">
        <h2 class="h3">Wat De Huisbewaarder nooit doet</h2>
        <ul class="bullets">
          <li>Nooit vragen naar uw wachtwoorden, codes of bankgegevens.</li>
          <li>Nooit naar u bellen of u een bericht sturen.</li>
          <li>Niets doorsturen: wat u invult, blijft op deze gsm. Alleen wat u zelf verstuurt, vertrekt: een melding aan de makers, of een vraag om hulp aan iemand die u kiest.</li>
        </ul>
        <p class="body">Vraagt iemand ‘namens De Huisbewaarder’ toch om een code? Dan is het oplichting.</p>
      </section>

      <section class="intro-section">
        <h2 class="h3">Welke gsm hebt u?</h2>
        <p class="body">We denken: {platform === 'other' ? 'dat weten we niet zeker' : PLATFORM_NAMES[platform]}. Klopt dat niet? Kies hieronder.</p>
        <div class="switch" role="group" aria-label="Welke gsm hebt u?">
          {options.map((p) => (
            <button type="button" key={p} class={platform === p ? 'on' : ''} aria-pressed={platform === p} onClick={() => update((st) => ({ ...st, platform: p }))}>
              {PLATFORM_NAMES[p]}
            </button>
          ))}
        </div>
      </section>

      <div class="note tip">
        <Icon name="person" size={22} />
        <span>Tip: doe het samen met iemand die u vertrouwt. Dat is gezelliger, en twee weten meer dan één.</span>
      </div>

      <div class="actions">
        <button type="button" class="btn primary" onClick={start}>
          Begin
          <Icon name="arrowRight" size={22} strokeWidth={2.2} />
        </button>
      </div>
    </main>
  );
}
