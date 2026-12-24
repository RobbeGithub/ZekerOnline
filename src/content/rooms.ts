import type { Room } from './types';

export const ROOMS: Room[] = [
  { id: 'voordeur', name: 'Voordeur', about: 'E-mail, gsm-nummer en uw hoofdaccount', icon: 'door' },
  { id: 'ramen', name: 'Ramen', about: 'Gsm, tablet, computer', icon: 'window' },
  { id: 'kluis', name: 'Kluis', about: 'Bank en betalen', icon: 'safe' },
  { id: 'brievenbus', name: 'Brievenbus en telefoon', about: 'Berichten en oproepen', icon: 'mailbox' },
  { id: 'woonkamer', name: 'Woon­kamer', about: 'Facebook, Instagram en tweedehands', icon: 'sofa' },
  { id: 'bureau', name: 'Bureau', about: 'AI-apps, foto’s en locatie', icon: 'laptop', extras: [{ label: 'Voelt u zich bekeken door iemand?', href: '#/bekeken' }] },
  { id: 'gemeentehuis', name: 'Kast met papieren', about: 'itsme, eID, overheid', icon: 'cabinet' },
  { id: 'zolder', name: 'Zolder', about: 'Oude accounts en uw gegevens', icon: 'attic' },
  { id: 'noodkit', name: 'Noodkit', about: 'Als er iets misgaat', icon: 'kit', extras: [{ label: 'Bekijk uw noodkaart', href: '#/noodkaart' }, { label: 'Er ging iets mis: wat nu?', href: '#/hulp' }] },
];
