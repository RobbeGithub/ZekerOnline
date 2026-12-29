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
import { HowItWorks } from './screens/HowItWorks';
import { Search } from './screens/Search';
import { Transfer } from './screens/Transfer';
import { Receive } from './screens/Receive';
import { Install } from './screens/Install';
import { Milestone } from './screens/Milestone';
import { firstRunDone } from './content/missions';
import { Important } from './screens/Important';
import { useAppState } from './storage';
import { GlossaryProvider } from './components/Glossary';
import { Glossary } from './screens/Glossary';
import { PrintMission } from './screens/PrintMission';
import { PrintTopics } from './screens/PrintTopics';
import { Overview } from './screens/Overview';
import { Checkup } from './screens/Checkup';
import { TextSizeScreen } from './screens/TextSize';
import { Learn } from './screens/Learn';
import { Practice } from './screens/Practice';
import { AskHelp } from './screens/AskHelp';
import { Helping } from './screens/Helping';

export function App() {
  return (
    <GlossaryProvider>
      <Screen />
    </GlossaryProvider>
  );
}

function Screen() {
  const route = useRoute();
  const s = useAppState();
  switch (route.name) {
    case 'intro':
      return <Intro key={route.step ?? '1'} step={route.step} />;
    case 'howitworks':
      return <HowItWorks />;
    case 'mission':
      return <MissionScreen key={route.id} id={route.id} />;
    case 'room':
      return <RoomScreen key={route.id} id={route.id} />;
    case 'watched':
      return <Watched />;
    case 'scam':
      return <ScamCheck key={`${route.how}-${route.who}`} how={route.how} who={route.who} />;
    case 'help':
      return <Emergency key={route.id ?? ''} id={route.id} />;
    case 'search':
      return <Search />;
    case 'words':
      return <Glossary key={route.id ?? ''} focus={route.id} />;
    case 'transfer':
      return <Transfer key={`${route.goId}-${route.goStep}`} goId={route.goId} goStep={route.goStep} />;
    case 'receive':
      return <Receive key={route.payload ?? ''} payload={route.payload} />;
    case 'print':
      return <PrintMission key={route.id} id={route.id} />;
    case 'printtopics':
      return <PrintTopics key={route.topic ?? ''} id={route.topic} />;
    case 'overview':
      return <Overview />;
    case 'card':
      return <EmergencyCard />;
    case 'checkup':
      return <Checkup key={route.step ?? ''} step={route.step} />;
    case 'textsize':
      return <TextSizeScreen />;
    case 'milestone':
      return firstRunDone(s) ? <Milestone /> : <Important />;
    case 'install':
      return <Install />;
    case 'practice':
      return route.step === 'leren' ? <Learn key={route.topic ?? ''} id={route.topic} /> : <Practice key={route.step ?? ''} step={route.step} />;
    case 'askhelp':
      return <AskHelp key={`${route.id}-${route.step}`} id={route.id} step={route.step} />;
    case 'helping':
      return <Helping key={`${route.id}-${route.step}-${route.platform}-${route.choice}`} id={route.id} step={route.step} platform={route.platform} choice={route.choice} />;
    case 'about':
      return <About />;
    default:
      return s.seenIntro ? <Home /> : <Intro key="1" />;
  }
}
