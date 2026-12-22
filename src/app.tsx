import { useRoute } from './router';
import { Home } from './screens/Home';
import { MissionScreen } from './screens/MissionScreen';
import { ScamCheck } from './screens/ScamCheck';
import { Emergency } from './screens/Emergency';
import { EmergencyCard } from './screens/EmergencyCard';
import { About } from './screens/About';
import { RoomScreen } from './screens/RoomScreen';
import { Watched } from './screens/Watched';
import { Intro } from './screens/Intro';
import { Search } from './screens/Search';
import { useAppState } from './storage';

export function App() {
  const route = useRoute();
  const s = useAppState();
  switch (route.name) {
    case 'intro':
      return <Intro />;
    case 'mission':
      return <MissionScreen key={route.id} id={route.id} />;
    case 'room':
      return <RoomScreen key={route.id} id={route.id} />;
    case 'watched':
      return <Watched />;
    case 'scam':
      return <ScamCheck />;
    case 'help':
      return <Emergency key={route.id ?? ''} initial={route.id} />;
    case 'search':
      return <Search />;
    case 'card':
      return <EmergencyCard />;
    case 'about':
      return <About />;
    default:
      return s.seenIntro ? <Home /> : <Intro />;
  }
}
