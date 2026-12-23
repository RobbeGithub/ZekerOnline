import { useEffect, useState } from 'preact/hooks';

export type Route =
  | { name: 'home' }
  | { name: 'mission'; id: string }
  | { name: 'room'; id: string }
  | { name: 'watched' }
  | { name: 'intro' }
  | { name: 'scam'; how?: string; who?: string }
  | { name: 'help'; id?: string }
  | { name: 'search' }
  | { name: 'words'; id?: string }
  | { name: 'transfer'; goId?: string; goStep?: number }
  | { name: 'receive'; payload?: string }
  | { name: 'card' }
  | { name: 'print'; id: string }
  | { name: 'overview' }
  | { name: 'checkup'; step?: string }
  | { name: 'textsize' }
  | { name: 'about' };

/** Hash routes keep the app a plain static site: no server rewrites needed. */
export function parseRoute(hash: string): Route {
  const [first, second, third, fourth] = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  switch (first) {
    case 'missie':
      return second ? { name: 'mission', id: second } : { name: 'home' };
    case 'kamer':
      return second ? { name: 'room', id: second } : { name: 'home' };
    case 'welkom':
      return { name: 'intro' };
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
    case 'afdrukken':
      return second ? { name: 'print', id: second } : { name: 'overview' };
    case 'overzicht':
      return { name: 'overview' };
    case 'noodkaart':
      return { name: 'card' };
    case 'controle':
      return { name: 'checkup', step: second };
    case 'tekst':
      return { name: 'textsize' };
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
