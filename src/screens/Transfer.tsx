import { useEffect, useState } from 'preact/hooks';
import { renderSVG } from 'uqr';
import { MISSIONS_BY_ID } from '../content/missions';
import { pack, TRANSFER_MINUTES } from '../transfer';
import { useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

/** Shows a QR code that copies progress and the emergency card to another device. */
export function Transfer({ goId, goStep }: { goId?: string; goStep?: number }) {
  const s = useAppState();
  const mission = goId ? MISSIONS_BY_ID[goId] : undefined;
  const go = mission && goStep !== undefined ? { id: mission.id, step: goStep } : undefined;
  const [shown, setShown] = useState(false);
  const [svg, setSvg] = useState('');

  useEffect(() => {
    if (!shown) return;
    let alive = true;
    pack(s, go).then((payload) => {
      if (!alive) return;
      const url = `${location.origin}${location.pathname}#/ontvang/${payload}`;
      setSvg(renderSVG(url, { ecc: url.length > 900 ? 'L' : 'M', border: 4, whiteColor: '#ffffff', blackColor: '#000000' }));
      // Keep the code clear of the buttons at the bottom of the screen.
      requestAnimationFrame(() => document.querySelector('.qr-card')?.scrollIntoView({ block: 'center' }));
    });
    // Hide the code again after the time it is valid.
    const timer = setTimeout(() => setShown(false), TRANSFER_MINUTES * 60000);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [shown]);

  const back = mission ? `#/missie/${mission.id}` : '#/over';

  return (
    <>
      <main class="screen with-nav">
        <BackLink href={back} label={mission ? 'Terug naar de opdracht' : 'Over De Huisbewaarder'} />
        <h1 class="h1">{mission ? 'Lees mee op een ander toestel' : 'Naar een ander toestel'}</h1>
        {mission ? (
          <p class="body">
            Uw tablet of tweede gsm opent ‘{mission.title}’, bij stap {(goStep ?? 0) + 1}. Zo houdt u de uitleg in beeld terwijl u op deze
            gsm de instellingen verandert. Uw voortgang en noodkaart gaan mee.
          </p>
        ) : (
          <p class="body">Zo krijgt uw tablet of nieuwe gsm uw voortgang en uw noodkaart.</p>
        )}
        <div class="note tip">
          <Icon name="info" size={22} />
          <span>Het is een kopie. Wat u daarna op het ene toestel doet, komt niet vanzelf op het andere.</span>
        </div>

        <h2 class="h3">Zo doet u het</h2>
        <ol class="bullets numbered">
          <li>Leg het andere toestel naast u.</li>
          <li>Tik hieronder op ‘Toon de code’.</li>
          <li>Open op het andere toestel de camera en richt hem op de code.</li>
          <li>Tik op de link die in beeld verschijnt.</li>
          <li>Kijk op het andere toestel na wat er wordt overgezet, en tik op ‘Overzetten’.</li>
        </ol>

        <div class="note warn">
          <Icon name="alert" size={22} />
          <span>
            In de code staat uw noodkaart. Toon ze alleen aan uw eigen toestel, dat naast u ligt. Niemand anders vraagt ooit naar deze code.
          </span>
        </div>

        {!shown ? (
          <button type="button" class="btn primary" onClick={() => setShown(true)}>
            Toon de code
          </button>
        ) : (
          <section class="qr-card" aria-label="Code om over te zetten">
            {svg ? <div class="qr" role="img" aria-label="QR-code" dangerouslySetInnerHTML={{ __html: svg }} /> : <p class="body">Even geduld…</p>}
            <p class="muted small">De code werkt {TRANSFER_MINUTES} minuten.</p>
            <button type="button" class="btn secondary" onClick={() => setShown(false)}>
              Verberg de code
            </button>
          </section>
        )}

        <h2 class="h3">Op een computer?</h2>
        <p class="body">
          Een computer kan de code meestal niet scannen. Open daar De Huisbewaarder in de browser, tik op ‘Waar zoekt u hulp bij?’ en zoek
          {mission ? ` ‘${mission.title}’` : ' de opdracht'}.
        </p>
      </main>
      <BottomNav />
    </>
  );
}
