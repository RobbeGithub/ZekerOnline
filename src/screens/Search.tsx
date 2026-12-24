import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { search, type Hit } from '../search';
import { SUGGESTIONS } from '../content/keywords';
import { NUMBERS } from '../content/numbers';
import { useAppState } from '../storage';
import { BackLink, BottomNav } from '../components/BottomNav';
import { Icon } from '../components/Icon';

/**
 * Kept in memory only, so "back" from a result returns to the same search.
 * Never written to storage or to the address bar: there is no search history.
 */
let lastQuery = '';

export function Search() {
  const s = useAppState();
  const [query, setQuery] = useState(lastQuery);
  const input = useRef<HTMLInputElement>(null);
  const result = useMemo(() => search(query), [query]);
  const typed = query.trim().length > 0;

  useEffect(() => {
    input.current?.focus();
  }, []);

  const set = (q: string) => {
    lastQuery = q;
    setQuery(q);
  };

  const missionStatus = (h: Hit) => {
    if (s.done[h.doc.id]) return 'Klaar';
    if (s.notNeeded[h.doc.id]) return 'Niet nodig voor u';
    if (s.progress[h.doc.id] !== undefined) return 'Bezig';
    return null;
  };

  const situations = result.situations.length > 0 && (
    <section class="result-group" aria-label="Nu hulp nodig">
      <h2 class="h3">Nu hulp nodig?</h2>
      {result.situations.map((h) => (
        <a key={h.doc.id} class="choice urgent" href={h.doc.href}>
          <span>{h.doc.label}</span>
          <Icon name="alert" size={22} />
        </a>
      ))}
    </section>
  );

  const words = result.words.length > 0 && (
    <section class="result-group" aria-label="Wat betekent het?">
      <h2 class="h3">Wat betekent het?</h2>
      {result.words.map((h) => (
        <a key={h.doc.id} class="choice quiet" href={h.doc.href}>
          <span>
            {h.doc.label}
            <span class="result-sub">{h.doc.detail}</span>
          </span>
          <Icon name="arrowRight" size={22} strokeWidth={2.2} />
        </a>
      ))}
    </section>
  );

  return (
    <>
      <main class="screen with-nav">
        <BackLink href="#/" label="Uw huis" />
        <label class="search-label" for="zoek">
          Waar zoekt u hulp bij?
        </label>
        <div class="search-box">
          <Icon name="search" size={24} strokeWidth={2.2} />
          <input
            id="zoek"
            ref={input}
            class="search-input"
            type="search"
            enterkeyhint="search"
            autocomplete="off"
            placeholder="Typ in uw eigen woorden"
            value={query}
            onInput={(e) => set((e.target as HTMLInputElement).value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
            }}
          />
          {typed && (
            <button type="button" class="search-clear" onClick={() => { set(''); input.current?.focus(); }}>
              Wissen
            </button>
          )}
        </div>

        <p class="sr-only" aria-live="polite">
          {typed ? (result.total === 0 ? 'Niets gevonden' : `${result.total} resultaten`) : ''}
        </p>

        {!typed && (
          <>
            <div class="note tip">
              <Icon name="info" size={22} />
              <span>Liever spreken? Tik op de microfoon van uw toetsenbord. Wat u zoekt, blijft op uw gsm.</span>
            </div>
            <h2 class="h3">Bijvoorbeeld:</h2>
            <div class="chips-row">
              {SUGGESTIONS.map((x) => (
                <button type="button" key={x} class="suggestion" onClick={() => set(x)}>
                  {x}
                </button>
              ))}
            </div>
          </>
        )}

        {typed && result.total === 0 && (
          <>
            <h2 class="h2">Niets gevonden voor ‘{query.trim()}’</h2>
            <p class="body">Probeer een ander woord, of een van deze:</p>
            <div class="chips-row">
              {SUGGESTIONS.slice(0, 5).map((x) => (
                <button type="button" key={x} class="suggestion" onClick={() => set(x)}>
                  {x}
                </button>
              ))}
            </div>
            <div class="choice-list">
              <a class="choice" href="#/oplichting">
                <span>Twijfelt u over een bericht of telefoontje? Doe de check ‘Is dit oplichting?’</span>
                <Icon name="arrowRight" size={22} />
              </a>
              <a class="choice" href={`tel:${NUMBERS.digibank.tel}`}>
                <span>
                  Hulp van een mens: bel {NUMBERS.digibank.value}
                  <span class="result-sub">De Vlaamse Infolijn zegt u waar een digibank in de buurt is. Gratis.</span>
                </span>
                <Icon name="phone" size={22} />
              </a>
            </div>
          </>
        )}

        {typed && result.total > 0 && (
          <>
            {result.urgent && situations}
            {result.asksMeaning && words}

            {result.missions.length > 0 && (
              <section class="result-group" aria-label="Opdrachten">
                <h2 class="h3">Opdrachten</h2>
                {result.missions.map((h) => {
                  const status = missionStatus(h);
                  return (
                    <a key={h.doc.id} class="choice mission-row" href={h.doc.href}>
                      <span>
                        {h.doc.label}
                        <span class="result-sub">
                          {h.doc.detail}
                          {status ? ` · ${status}` : ''}
                        </span>
                      </span>
                      <Icon name="arrowRight" size={22} strokeWidth={2.2} />
                    </a>
                  );
                })}
              </section>
            )}

            {result.topics.length > 0 && (
              <section class="result-group" aria-label="Leer het herkennen">
                <h2 class="h3">Leer het herkennen</h2>
                {result.topics.map((h) => (
                  <a key={h.doc.id} class="choice mission-row" href={h.doc.href}>
                    <span>
                      {h.doc.label}
                      <span class="result-sub">
                        {h.doc.detail}
                        {s.practice.learned[h.doc.id] ? ' · Geleerd' : ''}
                      </span>
                    </span>
                    <Icon name="arrowRight" size={22} strokeWidth={2.2} />
                  </a>
                ))}
              </section>
            )}

            {result.numbers.length > 0 && (
              <section class="result-group" aria-label="Nummers">
                <h2 class="h3">Nummers</h2>
                {result.numbers.map((h) => (
                  <a key={h.doc.id} class="choice" href={h.doc.href}>
                    <span>
                      {h.doc.label}
                      <span class="result-sub">{h.doc.detail}</span>
                    </span>
                    <Icon name={h.doc.tel ? 'phone' : 'mail'} size={22} />
                  </a>
                ))}
              </section>
            )}

            {!result.urgent && situations}
            {!result.asksMeaning && words}

            {result.screens.length > 0 && (
              <section class="result-group" aria-label="Elders in de app">
                <h2 class="h3">Elders in de app</h2>
                {result.screens.map((h) => (
                  <a key={h.doc.id} class="choice quiet" href={h.doc.href}>
                    <span>{h.doc.label}</span>
                    <Icon name="arrowRight" size={22} strokeWidth={2.2} />
                  </a>
                ))}
              </section>
            )}
          </>
        )}
      </main>
      <BottomNav />
    </>
  );
}
