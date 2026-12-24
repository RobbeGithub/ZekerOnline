import { TextSizeChoice } from '../components/TextSize';
import { BackLink, BottomNav } from '../components/BottomNav';

export function TextSizeScreen() {
  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Hoe groot wilt u de tekst?</h1>
        <TextSizeChoice />
        <section class="card">
          <p class="body">Leest u deze zin gemakkelijk, zonder uw gsm dichterbij te houden? Dan is de grootte goed voor u.</p>
        </section>
        <a class="btn primary" href="#/">Klaar</a>
        <h2 class="h3">Ook in uw andere apps grotere tekst?</h2>
        <p class="body">
          Uw keuze hierboven geldt alleen in De Huisbewaarder. Open de instellingen van uw gsm en zoek naar ‘tekstgrootte’ of ‘lettergrootte’. Daar maakt u
          de tekst in al uw apps groter.
        </p>
      </main>
      <BottomNav />
    </>
  );
}
