import type { Room } from './types';

export const ROOMS: Room[] = [
  { id: 'voordeur', name: 'Voordeur', about: 'E-mail en gsm-nummer', icon: 'door' },
  { id: 'ramen', name: 'Ramen', about: 'Gsm, tablet, computer', icon: 'window' },
  { id: 'kluis', name: 'Kluis', about: 'Bank en betalen', icon: 'safe' },
  { id: 'brievenbus', name: 'Brievenbus en telefoon', about: 'Berichten en oproepen', icon: 'mailbox' },
  { id: 'woonkamer', name: 'Woonkamer', about: 'Facebook en co', icon: 'sofa' },
  { id: 'bureau', name: 'Bureau', about: 'AI-apps en foto’s', icon: 'laptop' },
  { id: 'gemeentehuis', name: 'Gemeente­huis', about: 'itsme, eID, overheid', icon: 'townhall' },
  { id: 'zolder', name: 'Zolder', about: 'Oude accounts', icon: 'attic' },
  { id: 'noodkit', name: 'Noodkit', about: 'Als er iets misgaat', icon: 'kit' },
];
