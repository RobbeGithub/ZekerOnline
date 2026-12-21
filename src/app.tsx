import { useRoute } from './router';
import { Home } from './screens/Home';
import { MissionScreen } from './screens/MissionScreen';
import { ScamCheck } from './screens/ScamCheck';
import { Emergency } from './screens/Emergency';
import { EmergencyCard } from './screens/EmergencyCard';
import { About } from './screens/About';

export function App() {
  const route = useRoute();
  switch (route.name) {
    case 'mission':
      return <MissionScreen key={route.id} id={route.id} />;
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
