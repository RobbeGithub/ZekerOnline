import { useRoute } from './router';
import { Home } from './screens/Home';
import { MissionScreen } from './screens/MissionScreen';
import { ScamCheck } from './screens/ScamCheck';
import { Emergency } from './screens/Emergency';
import { EmergencyCard } from './screens/EmergencyCard';
import { About } from './screens/About';
import { RoomScreen } from './screens/RoomScreen';
import { Watched } from './screens/Watched';

export function App() {
  const route = useRoute();
  switch (route.name) {
    case 'mission':
      return <MissionScreen key={route.id} id={route.id} />;
    case 'room':
      return <RoomScreen key={route.id} id={route.id} />;
    case 'watched':
      return <Watched />;
    case 'scam':
      return <ScamCheck />;
    case 'help':
      return <Emergency />;
    case 'card':
      return <EmergencyCard />;
    case 'about':
      return <About />;
    default:
      return <Home />;
  }
}
