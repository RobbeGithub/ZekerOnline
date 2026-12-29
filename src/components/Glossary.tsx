import { createContext, type ComponentChildren } from 'preact';
import { useContext, useEffect, useRef, useState } from 'preact/hooks';
import { GLOSSARY_BY_ID, splitText } from '../glossary';
import { MISSIONS_BY_ID } from '../content/missions';
import { TOPICS_BY_ID } from '../content/topics';
import { Icon } from './Icon';

/** Opens the explanation sheet. One per app. */
const OpenTerm = createContext<(id: string) => void>(() => undefined);
/** Which words are already underlined on this screen: word id -> the text that underlined it. */
const ScreenTerms = createContext<Map<string, object> | null>(null);

export function GlossaryProvider({ children }: { children: ComponentChildren }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const entry = openId ? GLOSSARY_BY_ID[openId] : undefined;
  /**
   * The sheet is an entry in the browser's history too, so that the phone's back button closes it instead of leaving the page.
   * It keeps the state of the page below, because a mission reads its step from it (MissionScreen.tsx).
   */
  const inHistory = useRef(false);
  const openTerm = (id: string) => {
    try {
      history.pushState({ ...(history.state as object | null), sheet: true }, '');
      inHistory.current = true;
    } catch {
      // Not allowed here (some previews). The buttons still work.
    }
    setOpenId(id);
  };
  const close = () => {
    setOpenId(null);
    if (!inHistory.current) return;
    inHistory.current = false;
    history.back();
  };
  /** A link in the sheet takes its place in the history: going back from there shows the page, not the sheet. */
  const follow = (e: MouseEvent) => {
    if (!inHistory.current) return;
    e.preventDefault();
    inHistory.current = false;
    location.replace((e.currentTarget as HTMLAnchorElement).href);
  };

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (entry && !d.open) {
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    }
    if (!entry && d.open) d.close();
  }, [entry]);

  useEffect(() => {
    const gone = () => {
      inHistory.current = false;
      setOpenId(null);
    };
    window.addEventListener('hashchange', gone);
    window.addEventListener('popstate', gone);
    return () => {
      window.removeEventListener('hashchange', gone);
      window.removeEventListener('popstate', gone);
    };
  }, []);

  const mission = entry?.mission ? MISSIONS_BY_ID[entry.mission] : undefined;
  const topic = entry?.topic ? TOPICS_BY_ID[entry.topic] : undefined;
  const onThisTopic = topic && (location.hash === `#/oefenen/leren/${topic.id}` || location.hash.startsWith('#/helpen/'));
  const onThisMission = mission && (location.hash.startsWith(`#/missie/${mission.id}`) || location.hash.startsWith('#/helpen/'));

  return (
    <OpenTerm.Provider value={openTerm}>
      {children}
      <dialog
        ref={dialog}
        class="term-sheet"
        aria-labelledby="term-title"
        onClose={close}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        {entry && (
          <div class="term-sheet-inner">
            <div class="eyebrow">Wat betekent dit?</div>
            <h2 class="h2" id="term-title">
              {entry.term}
            </h2>
            <p class="body">{entry.text}</p>
            {mission && !onThisMission && (
              <a class="btn secondary" href={`#/missie/${mission.id}`} onClick={follow}>
                Meer in de opdracht ‘{mission.title}’
              </a>
            )}
            {topic && !onThisTopic && (
              <a class="btn secondary" href={`#/oefenen/leren/${topic.id}`} onClick={follow}>
                Meer in de oefenhoek: ‘{topic.title}’
              </a>
            )}
            <a class="feedback-toggle" href={`#/woorden/${entry.id}`} onClick={follow}>
              Alle moeilijke woorden
            </a>
            <button type="button" class="btn primary" onClick={close}>
              <Icon name="check" size={22} strokeWidth={2.4} />
              Begrepen
            </button>
          </div>
        )}
      </dialog>
    </OpenTerm.Provider>
  );
}

/** Wrap one screen: each difficult word is underlined only the first time it appears there. */
export function GlossaryScope({ children }: { children: ComponentChildren }) {
  return <ScreenTerms.Provider value={new Map()}>{children}</ScreenTerms.Provider>;
}

/** A text in which difficult words can be tapped. */
export function GText({ text }: { text: string }) {
  const open = useContext(OpenTerm);
  const screen = useContext(ScreenTerms);
  const me = useRef({}).current;
  const mine = new Set<string>();
  const claim = (id: string) => {
    if (!screen) return false;
    if (mine.has(id)) return false;
    const owner = screen.get(id);
    if (owner && owner !== me) return false;
    screen.set(id, me);
    mine.add(id);
    return true;
  };
  const parts = splitText(text, claim);
  if (parts.length === 1 && typeof parts[0] === 'string') return <>{text}</>;
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          p
        ) : (
          <button type="button" key={i} class="term" onClick={() => open(p.id)} aria-haspopup="dialog">
            {p.text}
          </button>
        ),
      )}
    </>
  );
}
