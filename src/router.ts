import { useEffect, useState } from 'preact/hooks';
import { MOVED } from './content/moved';

export type Route =
  | { name: 'home' }
  | { name: 'mission'; id: string }
  | { name: 'room'; id: string }
  | { name: 'watched' }
  | { name: 'intro'; step?: string }
  | { name: 'howitworks' }
  | { name: 'scam'; how?: string; who?: string }
  | { name: 'help'; id?: string }
  | { name: 'search' }
  | { name: 'words'; id?: string }
  | { name: 'transfer'; goId?: string; goStep?: number }
  | { name: 'receive'; payload?: string }
  | { name: 'restore'; code?: string }
  | { name: 'card' }
  | { name: 'print'; id: string }
  | { name: 'printtopics'; topic?: string }
  | { name: 'overview' }
  | { name: 'checkup'; step?: string }
  | { name: 'textsize' }
  | { name: 'install' }
  | { name: 'practice'; step?: string; topic?: string }
  | { name: 'askhelp'; id?: string; step?: string }
  | { name: 'helping'; id?: string; step?: string; platform?: string; choice?: string }
  | { name: 'about' };

/** Hash routes keep the app a plain static site: no server rewrites needed. */
export function parseRoute(hash: string): Route {
  const [first, second, third, fourth, fifth] = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  switch (first) {
    case 'missie':
      if (second && Object.prototype.hasOwnProperty.call(MOVED, second)) return { name: 'practice', step: 'leren', topic: MOVED[second] };
      return second ? { name: 'mission', id: second } : { name: 'home' };
    case 'kamer':
      return second ? { name: 'room', id: second } : { name: 'home' };
    case 'welkom':
      // #/welkom, #/welkom/2 … #/welkom/6
      return { name: 'intro', step: second };
    case 'uitleg':
      return { name: 'howitworks' };
    case 'bekeken':
      return { name: 'watched' };
    case 'oplichting':
      // #/oplichting/bericht/kbc, #/oplichting/telefoon/banken, #/oplichting/plakken, #/oplichting/vragen
      return { name: 'scam', how: second, who: third };
    case 'hulp':
      return { name: 'help', id: second };
    case 'zoeken':
      return { name: 'search' };
    case 'woorden':
      return { name: 'words', id: second };
    case 'overzetten':
      return second === 'naar' && third ? { name: 'transfer', goId: third, goStep: Number(fourth) || 0 } : { name: 'transfer' };
    case 'ontvang':
      return { name: 'receive', payload: second };
    case 'terug':
      // #/terug, #/terug/<code>: the QR code on the printed overview (see backup.ts)
      return { name: 'restore', code: second };
    case 'afdrukken':
      // #/afdrukken/leren, #/afdrukken/leren/bijlage
      if (second === 'leren') return { name: 'printtopics', topic: third };
      if (second && Object.prototype.hasOwnProperty.call(MOVED, second)) return { name: 'practice', step: 'leren', topic: MOVED[second] };
      return second ? { name: 'print', id: second } : { name: 'overview' };
    case 'overzicht':
      return { name: 'overview' };
    case 'noodkaart':
      return { name: 'card' };
    case 'controle':
      return { name: 'checkup', step: second };
    case 'tekst':
      return { name: 'textsize' };
    case 'startscherm':
      return { name: 'install' };
    case 'oefenen':
      // #/oefenen, #/oefenen/leren, #/oefenen/leren/bijlage, #/oefenen/vraag
      return { name: 'practice', step: second, topic: second === 'leren' ? third : undefined };
    case 'vraaghulp':
      // #/vraaghulp, #/vraaghulp/email-slot/3
      return { name: 'askhelp', id: second, step: third };
    case 'helpen':
      // What the helper opens: #/helpen/email-slot/3/android/gmail (see helper.ts)
      return { name: 'helping', id: second, step: third, platform: fourth, choice: fifth };
    case 'over':
      return { name: 'about' };
    default:
      return { name: 'home' };
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseRoute(location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parseRoute(location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
