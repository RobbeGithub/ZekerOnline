import { BackLink, BottomNav } from '../components/BottomNav';
import { ReadAloud } from '../components/ReadAloud';
import { openedAsApp } from '../install';
import { usePlatform } from '../platform';

/** The longer explanation (#/uitleg): everything the six screens of the introduction leave out. In the menu, in search, and for a helper. */
export function HowItWorks() {
  const ios = usePlatform() === 'ios';
  const screenName = ios ? 'beginscherm' : 'startscherm';
  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Hoe werkt <span class="keep">De Huis­bewaarder?</span></h1>
        <ReadAloud />
        <p class="body">
          Een huisbewaarder zorgt voor een huis. Hij houdt dieven buiten, en helpt als er iets misgaat. De Huisbewaarder doet dat samen met u, voor
          alles wat u online hebt: van uw foto’s tot uw geld. Zonder moeilijke woorden, in kleine stappen. U hoeft niets van computers te kennen.
        </p>

        <section class="card">
          <h2 class="h3">Uw huis</h2>
          <ul class="bullets">
            <li>Alles wat u online hebt, is samen een huis met negen kamers. De voordeur is uw e-mail, in de kluis zit uw geld, en de noodkit helpt als er iets misgaat.</li>
            <li>In elke kamer staan korte opdrachten. De meeste duren 10 tot 15 minuten. Elke opdracht legt eerst uit waarom, en wat er voor u verandert.</li>
            <li>Op het eerste scherm staat altijd uw volgende opdracht. Begin gewoon daar. U begint met een noodkaart, en doet daarna eerst de veertien belangrijkste opdrachten.</li>
            <li>U mag altijd stoppen. De Huisbewaarder onthoudt waar u was.</li>
          </ul>
        </section>

        <section class="card">
          <h2 class="h3">Zoekt u iets, of lukt iets niet?</h2>
          <ul class="bullets">
            <li>Tik bovenaan het eerste scherm op ‘Waar zoekt u hulp bij?’ en typ in uw eigen woorden, bijvoorbeeld ‘mijn bank belt’.</li>
            <li>Moet u even naar een andere app, zoals Instellingen? De Huisbewaarder blijft openstaan. Hoe u terugkomt, oefent u in de opdracht ‘Zet een slot op uw gsm’.</li>
            <li>Lukt een stap niet? Tik op ‘Ik zit vast’. Dan kunt u iemand die u vertrouwt een bericht sturen, hulp in uw buurt zoeken, of die stap overslaan. Een stap die u oversloeg, vindt u op het einde van de opdracht terug.</li>
            <li>Liever op papier? Elke opdracht kunt u afdrukken.</li>
          </ul>
        </section>

        <section class="card">
          <h2 class="h3">Onderaan uw scherm</h2>
          <ul class="bullets">
            <li><strong>Is dit oplichting?</strong> Kreeg u een verdacht bericht of telefoontje? U ziet het echte adres of nummer, en wat u best doet.</li>
            <li><strong>Er ging iets mis:</strong> wat u meteen doet als u toch op iets tikte, iets betaalde of een code gaf.</li>
            <li><strong>Noodkaart:</strong> de belangrijkste nummers, om af te drukken.</li>
          </ul>
        </section>

        {!openedAsApp() && (
          <section class="card">
            <h2 class="h3">Openen als een app</h2>
            <p class="body">
              U kunt De Huisbewaarder op het {screenName} van uw gsm zetten. Dan staat er een icoon, zoals bij een gewone app, en opent u De Huisbewaarder met één tik.
            </p>
            {ios && (
              <p class="body">
                Doe het best voor uw eerste opdracht: op een iPhone begint het icoon met een leeg huis. Daarna blijft uw voortgang er beter bewaard:
                Safari kan alles wissen als u een week niet langskomt.
              </p>
            )}
            <a class="btn secondary" href="#/startscherm">Toon hoe</a>
          </section>
        )}

        <section class="card">
          <h2 class="h3">Oefenen en nakijken</h2>
          <ul class="bullets">
            <li>In de oefenhoek leert u oplichting herkennen, met voorbeelden en uitleg.</li>
            <li>Eén keer per jaar kijkt u met acht korte vragen na of alles nog klopt.</li>
          </ul>
        </section>

        <section class="card">
          <h2 class="h3">Uw gegevens</h2>
          <p class="body">
            Wat u invult, blijft op deze gsm. Alleen wat u zelf verstuurt, gaat weg: een melding aan de makers, of een vraag om hulp aan iemand die u
            kiest.
          </p>
          <a class="btn secondary" href="#/over">Meer over uw gegevens</a>
        </section>

        <a class="btn secondary" href="#/welkom">Bekijk de kennismaking opnieuw</a>
      </main>
      <BottomNav />
    </>
  );
}
