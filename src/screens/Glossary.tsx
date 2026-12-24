import { useEffect } from 'preact/hooks';
import { GLOSSARY } from '../content/glossary';
import { MISSIONS_BY_ID } from '../content/missions';
import { TOPICS_BY_ID } from '../content/topics';
import { BackLink, BottomNav } from '../components/BottomNav';

const SORTED = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'nl', { sensitivity: 'base' }));

/** Woordenlijst: every explanation in one place. `focus` scrolls to and marks one word. */
export function Glossary({ focus }: { focus?: string }) {
  useEffect(() => {
    if (!focus) return;
    const el = document.getElementById(`woord-${focus}`);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'center' }));
  }, [focus]);

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <h1 class="h1">Moeilijke woorden, gewoon uitgelegd</h1>
        <p class="body">Ziet u in een opdracht een onderstreept woord? Tik erop, dan krijgt u deze uitleg meteen.</p>
        <dl class="glossary">
          {SORTED.map((g) => {
            const mission = g.mission ? MISSIONS_BY_ID[g.mission] : undefined;
            const topic = g.topic ? TOPICS_BY_ID[g.topic] : undefined;
            return (
              <div key={g.id} id={`woord-${g.id}`} class={`card glossary-item${focus === g.id ? ' focus' : ''}`}>
                <dt class="h3">{g.term}</dt>
                <dd class="body">{g.text}</dd>
                {topic && (
                  <dd>
                    <a href={`#/oefenen/leren/${topic.id}`}>Meer in de oefenhoek: ‘{topic.title}’</a>
                  </dd>
                )}
                {mission && (
                  <dd>
                    <a href={`#/missie/${mission.id}`}>Meer in de opdracht ‘{mission.title}’</a>
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </main>
      <BottomNav />
    </>
  );
}
